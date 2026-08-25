import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export type ProductStatus =
  | "discovered"
  | "enriching"
  | "uploading"
  | "live"
  | "updated"
  | "failed";

export const products = pgTable(
  "products",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    source: text("source").notNull(),
    sourceUrl: text("source_url"),
    category: text("category").notNull().default("Lifestyle"),
    description: text("description").notNull().default(""),
    image: text("image").notNull(),
    supplierPrice: integer("supplier_price").notNull(),
    sellPrice: integer("sell_price").notNull(),
    marginPct: real("margin_pct").notNull().default(0),
    trendScore: integer("trend_score").notNull().default(70),
    rating: real("rating").notNull().default(4.2),
    sales: integer("sales").notNull().default(0),
    status: text("status").notNull().default("discovered"),
    shopifyId: text("shopify_id"),
    shopifySyncedAt: timestamp("shopify_synced_at"),
    featured: boolean("featured").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    slugUnique: uniqueIndex("products_slug_unique").on(table.slug),
    statusIndex: index("products_status_index").on(table.status),
  })
);

export const syncRuns = pgTable(
  "sync_runs",
  {
    id: text("id").primaryKey(),
    mode: text("mode").notNull().default("auto"),
    discovered: integer("discovered").notNull().default(0),
    uploaded: integer("uploaded").notNull().default(0),
    updated: integer("updated").notNull().default(0),
    shopifyPushed: integer("shopify_pushed").notNull().default(0),
    status: text("status").notNull().default("completed"),
    message: text("message").notNull().default(""),
    startedAt: timestamp("started_at").notNull().defaultNow(),
    finishedAt: timestamp("finished_at").notNull().defaultNow(),
  },
  (table) => ({
    startedIndex: index("sync_runs_started_index").on(table.startedAt),
  })
);

export const pipelineEvents = pgTable(
  "pipeline_events",
  {
    id: text("id").primaryKey(),
    runId: text("run_id"),
    productId: text("product_id"),
    productName: text("product_name"),
    stage: text("stage").notNull(),
    message: text("message").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    createdIndex: index("pipeline_events_created_index").on(table.createdAt),
    runIndex: index("pipeline_events_run_index").on(table.runId),
  })
);

export const orders = pgTable(
  "orders",
  {
    id: text("id").primaryKey(),
    orderCode: text("order_code").notNull().unique(),
    customerName: text("customer_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    address: text("address").notNull(),
    city: text("city").notNull(),
    state: text("state").notNull(),
    pincode: text("pincode").notNull(),
    payment: text("payment").notNull().default("cod"),
    paymentStatus: text("payment_status").notNull().default("placed"),
    razorpayOrderId: text("razorpay_order_id"),
    razorpayPaymentId: text("razorpay_payment_id"),
    total: integer("total").notNull(),
    items: jsonb("items").$type<{ id: string; name: string; qty: number; price: number }[]>().notNull(),
    status: text("status").notNull().default("placed"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    createdIndex: index("orders_created_index").on(table.createdAt),
  })
);

export const settings = pgTable(
  "settings",
  {
    key: text("key").primaryKey(),
    value: text("value").notNull(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  }
);
