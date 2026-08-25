import Storefront from "@/components/storefront";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { orders, products, syncRuns } from "@/db/schema";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { toStoreProduct } from "@/lib/storefront-types";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const [row, others, runRows, orderCountRow] = await Promise.all([
    db.select().from(products).where(and(eq(products.slug, slug), inArray(products.status, ["live", "updated"]))),
    db
      .select()
      .from(products)
      .where(inArray(products.status, ["live", "updated"]))
      .orderBy(desc(products.trendScore)),
    db.select().from(syncRuns).orderBy(desc(syncRuns.startedAt)).limit(1),
    db.select({ count: sql<number>`count(*)` }).from(orders),
  ]);

  if (row.length === 0) notFound();

  const product = toStoreProduct(row[0]);
  const related = others
    .filter((p) => p.id !== product.id)
    .slice(0, 4)
    .map(toStoreProduct);
  const lastSyncAt = runRows[0] ? runRows[0].finishedAt.toISOString() : null;

  return (
    <Storefront products={related} product={product} lastSyncAt={lastSyncAt} orderCount={orderCountRow[0]?.count ?? 0} />
  );
}
