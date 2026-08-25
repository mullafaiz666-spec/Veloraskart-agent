import Storefront from "@/components/storefront";
import { db } from "@/db";
import { orders, products, syncRuns } from "@/db/schema";
import { desc, inArray, sql } from "drizzle-orm";
import { toStoreProduct } from "@/lib/storefront-types";

export const dynamic = "force-dynamic";

export default async function StorePage() {
  const [rows, runRows, orderCountRow] = await Promise.all([
    db
      .select()
      .from(products)
      .where(inArray(products.status, ["live", "updated"]))
      .orderBy(desc(products.trendScore)),
    db.select().from(syncRuns).orderBy(desc(syncRuns.startedAt)).limit(1),
    db.select({ count: sql<number>`count(*)` }).from(orders),
  ]);

  const lastSyncAt = runRows[0] ? runRows[0].finishedAt.toISOString() : null;

  return (
    <Storefront products={rows.map(toStoreProduct)} lastSyncAt={lastSyncAt} orderCount={orderCountRow[0]?.count ?? 0} />
  );
}
