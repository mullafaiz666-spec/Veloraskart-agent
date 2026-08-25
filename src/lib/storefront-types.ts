export type StoreProduct = {
  id: string;
  name: string;
  slug: string;
  category: string;
  country?: string;
  image: string;
  sellPrice: number;
  supplierPrice: number;
  description: string;
  rating: number;
  sales: number;
  source: string;
  status: string;
  featured: boolean;
  shopifyId: string | null;
};

export type ProductRow = {
  id: string;
  name: string;
  slug: string;
  category: string;
  image: string;
  sellPrice: number;
  supplierPrice: number;
  description: string;
  rating: number;
  sales: number;
  source: string;
  status: string;
  featured: boolean;
  shopifyId: string | null;
};

export function toStoreProduct(row: ProductRow): StoreProduct {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    category: row.category,
    image: row.image,
    sellPrice: row.sellPrice,
    supplierPrice: row.supplierPrice,
    description: row.description,
    rating: row.rating,
    sales: row.sales,
    source: row.source,
    status: row.status,
    featured: row.featured,
    shopifyId: row.shopifyId,
  };
}

export function inr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function mrpFor(price: number) {
  return Math.max(Math.round((price * 1.85) / 10) * 10, price + 50);
}

export function discountFor(price: number) {
  const mrp = mrpFor(price);
  return Math.round((1 - price / mrp) * 100);
}
