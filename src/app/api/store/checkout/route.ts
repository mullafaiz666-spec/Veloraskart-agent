import { db } from "@/db";
import { orders, products } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { razorpayKeys } from "@/lib/credentials";

export const dynamic = "force-dynamic";

type OrderItem = { id: string; qty: number };

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const customerName = typeof body?.customerName === "string" ? body.customerName.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.replace(/\D/g, "") : "";
  const address = typeof body?.address === "string" ? body.address.trim() : "";
  const city = typeof body?.city === "string" ? body.city.trim() : "";
  const state = typeof body?.state === "string" ? body.state.trim() : "";
  const pincode = typeof body?.pincode === "string" ? body.pincode.replace(/\D/g, "") : "";
  const paymentMethod = body?.paymentMethod === "cod" ? "cod" : "razorpay";
  const items: OrderItem[] = Array.isArray(body?.items) ? body.items.slice(0, 20) : [];

  if (customerName.length < 2 || !email.includes("@") || phone.length !== 10 || address.length < 6 || !city || !state || pincode.length !== 6) {
    return Response.json({ ok: false, error: "Please fill in your full delivery details" }, { status: 400 });
  }
  if (items.length === 0) {
    return Response.json({ ok: false, error: "Your cart is empty" }, { status: 400 });
  }

  try {
    const allRows = await db.select().from(products);
    const byId = new Map(allRows.map((row) => [row.id, row]));

    let total = 0;
    const orderItems: { id: string; name: string; qty: number; price: number }[] = [];
    for (const item of items) {
      const row = byId.get(item.id);
      if (!row) continue;
      const qty = Math.max(1, Math.min(10, Math.round(Number(item.qty) || 1)));
      total += row.sellPrice * qty;
      orderItems.push({ id: row.id, name: row.name, qty, price: row.sellPrice });
    }
    if (orderItems.length === 0) {
      return Response.json({ ok: false, error: "Items in your cart are no longer available" }, { status: 400 });
    }

    total += total > 999 ? 0 : 49; // free shipping over ₹999

    const id = crypto.randomUUID();
    const orderCode = `TK-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const paymentStatus = paymentMethod === "cod" ? "placed" : "pending_payment";

    await db.insert(orders).values({
      id,
      orderCode,
      customerName,
      email,
      phone,
      address,
      city,
      state,
      pincode,
      payment: paymentMethod,
      paymentStatus,
      total,
      items: orderItems,
    });

    // COD is confirmed at placement — count sales immediately.
    if (paymentMethod === "cod") {
      for (const item of orderItems) {
        await db.update(products).set({ sales: sql`${products.sales} + ${item.qty}`, updatedAt: new Date() }).where(eq(products.id, item.id));
      }
    }

    let razorpay: { id: string; amount: number; currency: string; keyId: string } | null = null;
    let testMode = false;

    if (paymentMethod === "razorpay") {
      const keys = await razorpayKeys();
      const keyId = keys?.keyId;
      const keySecret = keys?.keySecret;
      if (keyId && keySecret) {
        const res = await fetch("https://api.razorpay.com/v1/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
          },
          body: JSON.stringify({ amount: total * 100, currency: "INR", receipt: orderCode, notes: { orderCode } }),
        });
        const payload = await res.json();
        if (!res.ok || !payload?.id) {
          return Response.json({ ok: false, error: "Payment gateway is unavailable — please retry or use COD" }, { status: 502 });
        }
        await db.update(orders).set({ razorpayOrderId: payload.id }).where(eq(orders.id, id));
        razorpay = { id: payload.id, amount: payload.amount, currency: payload.currency || "INR", keyId };
      } else {
        testMode = true;
      }
    }

    return Response.json({
      ok: true,
      orderCode,
      total,
      paymentMethod,
      testMode,
      razorpay,
      gateway: testMode ? "test" : "razorpay-live",
    });
  } catch {
    return Response.json({ ok: false, error: "Could not start checkout — please try again" }, { status: 500 });
  }
}
