import { createHmac } from "node:crypto";
import { db } from "@/db";
import { orders, products } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { razorpayKeys } from "@/lib/credentials";

export const dynamic = "force-dynamic";

function verifyRazorpaySignature(keySecret: string, orderId: string, paymentId: string, signature: string) {
  const expected = createHmac("sha256", keySecret).update(`${orderId}|${paymentId}`).digest("hex");
  return expected === signature;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const orderCode = typeof body?.orderCode === "string" ? body.orderCode.trim() : "";
  const razorpayOrderId = typeof body?.razorpayOrderId === "string" ? body.razorpayOrderId : "";
  const razorpayPaymentId = typeof body?.razorpayPaymentId === "string" ? body.razorpayPaymentId : "";
  const razorpaySignature = typeof body?.razorpaySignature === "string" ? body.razorpaySignature : "";
  const test = body?.test === true;

  if (!orderCode) {
    return Response.json({ ok: false, error: "Missing order code" }, { status: 400 });
  }

  try {
    const rows = await db.select().from(orders).where(eq(orders.orderCode, orderCode));
    const order = rows[0];
    if (!order) {
      return Response.json({ ok: false, error: "Order not found" }, { status: 404 });
    }
    if (order.paymentStatus === "paid") {
      return Response.json({ ok: true, orderCode, alreadyPaid: true });
    }
    if (order.payment !== "razorpay") {
      return Response.json({ ok: false, error: "This order is not a gateway payment" }, { status: 400 });
    }

    const keys = await razorpayKeys();
    const keySecret = keys?.keySecret;

    if (keySecret && !test) {
      // Live mode: verify the HMAC-SHA256 signature Razorpay sends back.
      if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
        return Response.json({ ok: false, error: "Payment details missing" }, { status: 400 });
      }
      if (order.razorpayOrderId && razorpayOrderId !== order.razorpayOrderId) {
        return Response.json({ ok: false, error: "Order mismatch — payment rejected" }, { status: 400 });
      }
      if (!verifyRazorpaySignature(keySecret, razorpayOrderId, razorpayPaymentId, razorpaySignature)) {
        return Response.json({ ok: false, error: "Payment signature verification failed" }, { status: 400 });
      }
    }

    const paymentId = test ? `pay_Test${Date.now().toString(36).toUpperCase()}` : razorpayPaymentId;
    await db
      .update(orders)
      .set({ paymentStatus: "paid", razorpayPaymentId: paymentId, status: "placed" })
      .where(eq(orders.id, order.id));

    // Payment captured — count the sales now.
    for (const item of order.items) {
      await db
        .update(products)
        .set({ sales: sql`${products.sales} + ${item.qty}`, updatedAt: new Date() })
        .where(eq(products.id, item.id));
    }

    return Response.json({ ok: true, orderCode, paymentId });
  } catch {
    return Response.json({ ok: false, error: "Could not verify the payment — please try again" }, { status: 500 });
  }
}
