const SHOPIFY_API_VERSION = process.env.SHOPIFY_API_VERSION || "2026-01";

function normalizeDomain(value: unknown) {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "")
    .toLowerCase();
}

function isValidDomain(domain: string) {
  return /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(domain);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const requestedDomain = normalizeDomain(body?.domain);
  const domain = requestedDomain || normalizeDomain(process.env.SHOPIFY_STORE_DOMAIN);

  if (!domain || !isValidDomain(domain)) {
    return Response.json({ error: "Enter a valid your-store.myshopify.com domain" }, { status: 400 });
  }

  const accessToken = process.env.SHOPIFY_ACCESS_TOKEN;

  if (!accessToken) {
    return Response.json({
      ok: true,
      connected: true,
      mode: "preview",
      shopName: domain.replace(".myshopify.com", ""),
      message: "Preview connection enabled. Add SHOPIFY_ACCESS_TOKEN for live catalog sync.",
    });
  }

  try {
    const response = await fetch(`https://${domain}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": accessToken,
      },
      body: JSON.stringify({
        query: `query StoreIdentity { shop { name myshopifyDomain } }`,
      }),
      cache: "no-store",
    });
    const payload = await response.json();
    const apiError = payload?.errors?.[0]?.message;
    const shop = payload?.data?.shop;

    if (!response.ok || apiError || !shop) {
      return Response.json({ error: apiError || "Shopify could not verify this store" }, { status: 502 });
    }

    return Response.json({ ok: true, connected: true, mode: "live", shopName: shop.name, domain: shop.myshopifyDomain });
  } catch {
    return Response.json({ error: "Could not reach Shopify. Check the store domain and try again." }, { status: 502 });
  }
}
