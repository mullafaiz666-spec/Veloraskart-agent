import { getStoreStatus } from "@/lib/sync";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const status = await getStoreStatus();
    return Response.json(status);
  } catch {
    return Response.json({ ok: false, error: "Could not read store status" }, { status: 500 });
  }
}
