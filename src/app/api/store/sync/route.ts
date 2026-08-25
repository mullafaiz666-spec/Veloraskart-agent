import { runSync } from "@/lib/sync";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const rawMode = body?.mode;
  const mode: "auto" | "manual" | "bulk" = rawMode === "bulk" ? "bulk" : rawMode === "manual" ? "manual" : "auto";

  try {
    const result = await runSync(mode);
    return Response.json(result);
  } catch {
    return Response.json({ ok: false, skipped: false, error: "Cycle failed" }, { status: 500 });
  }
}
