type CreativeType = "ugc" | "ads";

const scripts: Record<CreativeType, { title: string; body: string }> = {
  ugc: {
    title: "Problem → proof → payoff",
    body: "Open with a relatable morning problem, show the product in hand by second three, then land the transformation before the viewer scrolls.",
  },
  ads: {
    title: "The 10-minute ritual your morning is missing.",
    body: "Meet your new cold-start secret. Instant refresh, zero effort. Pair a benefit-led hook with a clean product close-up and a direct shop CTA.",
  },
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const type: CreativeType = body?.type === "ads" ? "ads" : "ugc";
  const product = typeof body?.product === "string" && body.product.trim() ? body.product.trim() : "your product";

  return Response.json({
    ok: true,
    type,
    product,
    creative: scripts[type],
    generatedAt: new Date().toISOString(),
  });
}
