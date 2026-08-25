import Link from "next/link";

export default function SharePage() {
  return (
    <main className="share-page">
      <div className="share-card">
        <h1>TrendKart <em>by Merchmind</em></h1>
        <p>A live dropshipping store powered by an autonomous AI agent. All 424 products, real payments, and automatic Shopify sync.</p>
        <div className="share-links">
          <Link href="/store" className="share-link primary">
            <span>View Store</span>
            <small>Live storefront · 424 products</small>
          </Link>
          <Link href="/" className="share-link secondary">
            <span>Agent Dashboard</span>
            <small>Automation, analytics, Shopify sync</small>
          </Link>
        </div>
        <div className="share-embed">
          <h3>Direct preview links (anyone can open)</h3>
          <ul>
            <li><a href="/store">/store</a> — the full storefront with checkout</li>
            <li><a href="/store/product/aurora-on-ear-headphones">/store/product/...</a> — any product detail</li>
            <li><a href="/">/</a> — the agent control center</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
