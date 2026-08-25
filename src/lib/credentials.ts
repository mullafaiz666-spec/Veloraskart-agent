import { db } from "@/db";
import { settings } from "@/db/schema";
import { eq } from "drizzle-orm";

export type RazorpayKeys = { keyId: string; keySecret: string } | null;
export type ShopifyCreds = { domain: string; token: string } | null;

async function getSetting(key: string): Promise<string | null> {
  const rows = await db.select().from(settings).where(eq(settings.key, key));
  return rows[0]?.value ?? null;
}

export async function setSetting(key: string, value: string) {
  const rows = await db.select().from(settings).where(eq(settings.key, key));
  if (rows.length === 0) {
    await db.insert(settings).values({ key, value, updatedAt: new Date() });
  } else {
    await db.update(settings).set({ value, updatedAt: new Date() }).where(eq(settings.key, key));
  }
}

/** DB-pasted keys take priority, environment variables act as fallback. */
export async function razorpayKeys(): Promise<RazorpayKeys> {
  const [dbId, dbSecret] = await Promise.all([
    getSetting("razorpay_key_id"),
    getSetting("razorpay_key_secret"),
  ]);
  const keyId = dbId || process.env.RAZORPAY_KEY_ID || "";
  const keySecret = dbSecret || process.env.RAZORPAY_KEY_SECRET || "";
  return keyId && keySecret ? { keyId, keySecret } : null;
}

export async function shopifyCreds(): Promise<ShopifyCreds> {
  const [dbDomain, dbToken] = await Promise.all([
    getSetting("shopify_domain"),
    getSetting("shopify_token"),
  ]);
  const domain = (dbDomain || process.env.SHOPIFY_STORE_DOMAIN || "").trim().toLowerCase();
  const token = dbToken || process.env.SHOPIFY_ACCESS_TOKEN || "";
  return domain && token ? { domain, token } : null;
}

export function maskSecret(value: string) {
  if (!value) return "";
  if (value.length <= 8) return "••••••••";
  return `${value.slice(0, 4)}••••••••${value.slice(-4)}`;
}

export async function verifyRazorpay(keyId: string, keySecret: string): Promise<boolean> {
  try {
    const res = await fetch("https://api.razorpay.com/v1/orders?count=1", {
      headers: { Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}` },
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function verifyShopify(domain: string, token: string): Promise<{ ok: boolean; shopName: string | null }> {
  try {
    const res = await fetch(`https://${domain}/admin/api/2026-01/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
      body: JSON.stringify({ query: "query StoreIdentity { shop { name } }" }),
      cache: "no-store",
    });
    const payload = await res.json();
    const shop = payload?.data?.shop;
    const apiError = payload?.errors?.[0]?.message;
    if (!res.ok || apiError || !shop) return { ok: false, shopName: null };
    return { ok: true, shopName: shop.name };
  } catch {
    return { ok: false, shopName: null };
  }
}
