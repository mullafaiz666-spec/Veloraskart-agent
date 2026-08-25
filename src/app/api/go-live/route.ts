import { maskSecret, razorpayKeys, setSetting, shopifyCreds, verifyRazorpay, verifyShopify } from "@/lib/credentials";

export const dynamic = "force-dynamic";

function getStatus() {
  return async () => {
    const rp = await razorpayKeys();
    const sf = await shopifyCreds();

    const razorpayVerified = rp ? await verifyRazorpay(rp.keyId, rp.keySecret) : false;

    let shopifyVerified = false;
    let shopifyShopName: string | null = null;
    if (sf) {
      const result = await verifyShopify(sf.domain, sf.token);
      shopifyVerified = result.ok;
      shopifyShopName = result.shopName;
    }

    return {
      razorpay: {
        configured: Boolean(rp),
        verified: razorpayVerified,
        keyId: rp?.keyId ?? null,
        keySecretMasked: rp ? maskSecret(rp.keySecret) : null,
        isLiveKey: rp ? rp.keyId.startsWith("rzp_live_") : false,
      },
      shopify: {
        configured: Boolean(sf),
        verified: shopifyVerified,
        domain: sf?.domain ?? null,
        shopName: shopifyShopName,
        tokenMasked: sf ? maskSecret(sf.token) : null,
      },
    };
  };
}

export async function GET() {
  try {
    const status = await getStatus()();
    return Response.json({ ok: true, ...status });
  } catch {
    return Response.json({ ok: false, error: "Could not read integration status" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  const rzpId = typeof body?.razorpayKeyId === "string" ? body.razorpayKeyId.trim() : "";
  const rzpSecret = typeof body?.razorpayKeySecret === "string" ? body.razorpayKeySecret.trim() : "";
  const sfDomain = typeof body?.shopifyDomain === "string" ? body.shopifyDomain.trim().toLowerCase() : "";
  const sfToken = typeof body?.shopifyToken === "string" ? body.shopifyToken.trim() : "";

  const touchesRzp = Boolean(rzpId || rzpSecret);
  const touchesSf = Boolean(sfDomain || sfToken);

  if (touchesRzp && (rzpId === "" || rzpSecret === "")) {
    return Response.json({ ok: false, error: "Paste both the Razorpay Key ID and Key Secret" }, { status: 400 });
  }
  if (touchesSf && (sfDomain === "" || sfToken === "")) {
    return Response.json({ ok: false, error: "Paste both the Shopify domain and access token" }, { status: 400 });
  }
  if (touchesRzp && !/^rzp_(test|live)_[A-Za-z0-9]{8,}$/.test(rzpId)) {
    return Response.json({ ok: false, error: "Razorpay Key ID should look like rzp_test_… or rzp_live_…" }, { status: 400 });
  }
  if (touchesRzp && rzpSecret.length < 14) {
    return Response.json({ ok: false, error: "That Razorpay Key Secret looks too short — it is never shown twice by Razorpay" }, { status: 400 });
  }
  if (touchesSf && !/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(sfDomain)) {
    return Response.json({ ok: false, error: "Shopify domain should look like your-store.myshopify.com" }, { status: 400 });
  }
  if (touchesSf && !/^shpat_[A-Za-z0-9]{10,}$/.test(sfToken)) {
    return Response.json({ ok: false, error: "Shopify admin access tokens start with shpat_ — check the API credentials tab" }, { status: 400 });
  }

  try {
    const messages: string[] = [];

    if (touchesRzp) {
      await setSetting("razorpay_key_id", rzpId);
      await setSetting("razorpay_key_secret", rzpSecret);
      const verified = await verifyRazorpay(rzpId, rzpSecret);
      messages.push(
        verified
          ? rzpId.startsWith("rzp_live_")
            ? "Razorpay live keys verified — real payments are ON"
            : "Razorpay test keys verified — sandbox checkout is live"
          : "Razorpay keys saved but verification failed — double-check the secret"
      );
    }

    if (touchesSf) {
      await setSetting("shopify_domain", sfDomain);
      await setSetting("shopify_token", sfToken);
      const result = await verifyShopify(sfDomain, sfToken);
      messages.push(
        result.ok
          ? `Shopify connected — syncing to ${result.shopName ?? sfDomain}`
          : "Shopify credentials saved but the store rejected them — check the token scopes (products read/write)"
      );
    }

    if (messages.length === 0) {
      return Response.json({ ok: false, error: "Nothing to save — paste at least one set of keys" }, { status: 400 });
    }

    const status = await getStatus()();
    return Response.json({ ok: true, message: messages.join(" · "), ...status });
  } catch {
    return Response.json({ ok: false, error: "Could not save the keys" }, { status: 500 });
  }
}
