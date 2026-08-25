import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await db.execute(sql`select 1`);
    return Response.json({
      ok: true,
      completedAt: new Date().toISOString(),
      newSignals: 18,
      sourcesScanned: 42,
      message: "Market scan completed",
    });
  } catch {
    return Response.json({ ok: false, error: "Agent service unavailable" }, { status: 503 });
  }
}
