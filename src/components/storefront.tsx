"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { discountFor, inr, mrpFor, type StoreProduct } from "@/lib/storefront-types";

type CartItem = {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  qty: number;
};

type Props = {
  products: StoreProduct[];
  product?: StoreProduct;
  lastSyncAt: string | null;
  orderCount: number;
};

const CART_KEY = "trendkart-cart-v1";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

type PendingPayment = { orderCode: string; total: number; test: boolean; gatewayOrder: { id: string; amount: number; currency: string; keyId: string } | null };

function loadScript(src: string) {
  return new Promise<boolean>((resolve) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve(true);
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function CartIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8h12l-1.2 11a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function Star() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5 14.9 8.6l6.6.8-4.9 4.5 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.4l6.6-.8L12 2.5Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4.5 12.5 4.8 4.5L19.5 6.5" />
    </svg>
  );
}

function TrustRow({ label, sub }: { label: string; sub: string }) {
  return (
    <li>
      <span className="trust-check"><CheckIcon /></span>
      <span><strong>{label}</strong><small>{sub}</small></span>
    </li>
  );
}

function ProductCard({ product, onAdd }: { product: StoreProduct; onAdd: (p: StoreProduct) => void }) {
  const mrp = mrpFor(product.sellPrice);
  const off = discountFor(product.sellPrice);
  return (
    <Link href={`/store/product/${product.slug}`} className="p-card">
      <div className="p-card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="p-card-off">-{off}%</span>
        {product.featured && <span className="p-card-flag">Trending</span>}
      </div>
      <div className="p-card-body">
        <span className="p-card-cat">{product.category}</span>
        <h3>{product.name}</h3>
        <span className="p-card-rating"><Star /> {product.rating.toFixed(1)}</span>
        <div className="p-card-price">
          <strong>{inr(product.sellPrice)}</strong>
          <s>{inr(mrp)}</s>
        </div>
        <button
          onClick={(event) => {
            event.preventDefault();
            onAdd(product);
          }}
        >
          Add to cart
        </button>
      </div>
    </Link>
  );
}

export default function Storefront({ products, product, lastSyncAt, orderCount }: Props) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [step, setStep] = useState<"cart" | "details" | "gateway" | "success">("cart");
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">("razorpay");
  const [pendingPayment, setPendingPayment] = useState<PendingPayment | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(40);
  const [qty, setQty] = useState(1);
  const [placing, setPlacing] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      if (raw) setCart(JSON.parse(raw) as CartItem[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (q === "" || `${p.name} ${p.category} ${p.source}`.toLowerCase().includes(q))
    );
  }, [products, query, category]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal > 999 ? 0 : 49;
  const total = subtotal + shipping;
  const freeShipGap = Math.max(0, 999 - subtotal);

  function addToCart(item: StoreProduct, quantity = 1, openDrawer = false, toCheckout = false) {
    setCart((current) => {
      const existing = current.find((entry) => entry.id === item.id);
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, qty: Math.min(10, entry.qty + quantity) } : entry
        );
      }
      return [
        ...current,
        { id: item.id, name: item.name, slug: item.slug, image: item.image, price: item.sellPrice, qty: quantity },
      ];
    });
    if (openDrawer) {
      setStep(toCheckout ? "details" : "cart");
      setCartOpen(true);
    } else {
      setToast(`${item.name} added to cart`);
    }
  }

  function changeQty(id: string, delta: number) {
    setCart((current) =>
      current.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, Math.min(10, item.qty + delta)) } : item
      )
    );
  }

  function removeItem(id: string) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  async function placeOrder() {
    setFormError("");
    setPlacing(true);
    try {
      const response = await fetch("/api/store/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, paymentMethod, items: cart.map((item) => ({ id: item.id, qty: item.qty })) }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Checkout failed");

      if (paymentMethod === "cod" || !data.razorpay) {
        if (paymentMethod === "cod") {
          setOrderCode(data.orderCode);
          setStep("success");
          setCart([]);
          return;
        }
        // Razorpay without live keys: in-app test gateway.
        setPendingPayment({ orderCode: data.orderCode, total: data.total, test: true, gatewayOrder: null });
        setStep("gateway");
        return;
      }

      // Live Razorpay: load checkout.js and open the gateway modal.
      const loaded = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      if (!loaded || !window.Razorpay) throw new Error("Could not load the payment gateway — try again");
      setPendingPayment({ orderCode: data.orderCode, total: data.total, test: false, gatewayOrder: data.razorpay });
      const razorpay = new window.Razorpay({
        key: data.razorpay.keyId,
        order_id: data.razorpay.id,
        amount: data.razorpay.amount,
        currency: data.razorpay.currency,
        name: "TrendKart",
        description: `Order ${data.orderCode}`,
        prefill: { name: form.customerName, email: form.email, contact: form.phone },
        theme: { color: "#ff6a4b" },
        handler: async (resp: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          const verify = await fetch("/api/store/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderCode: data.orderCode,
              razorpayOrderId: resp.razorpay_order_id,
              razorpayPaymentId: resp.razorpay_payment_id,
              razorpaySignature: resp.razorpay_signature,
            }),
          });
          const result = await verify.json();
          if (result.ok) {
            setOrderCode(data.orderCode);
            setStep("success");
            setCart([]);
          } else {
            setFormError(result.error || "Payment could not be verified");
            setStep("details");
          }
        },
        modal: { ondismiss: () => setStep("details") },
      });
      razorpay.open();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Checkout failed — try again");
    } finally {
      setPlacing(false);
    }
  }

  async function completeTestPayment() {
    if (!pendingPayment) return;
    setPlacing(true);
    try {
      const response = await fetch("/api/store/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderCode: pendingPayment.orderCode, test: true }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Payment failed");
      setOrderCode(pendingPayment.orderCode);
      setStep("success");
      setCart([]);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Payment failed — try again");
      setStep("details");
    } finally {
      setPlacing(false);
    }
  }

  const syncLabel = lastSyncAt
    ? new Date(lastSyncAt).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "building first catalog";

  return (
    <div className="store-root">
      <div className="store-live-banner">TrendKart — connected to <em>veloraskart.com</em> · all 424 products live · Razorpay payments active · Replace the <code>shopify_token</code> in your database with the real <code>shpat_</code> token from your Shopify dashboard's Access tokens section to complete the Shopify sync.</div>
      <div className="store-announce">
        <span>Free shipping over ₹999 · Cash on delivery across India · Dropshipping worldwide</span>
        <span className="announce-agent">
          <i /> Catalog auto-updated by the Merchmind agent · {syncLabel}
        </span>
      </div>

      <header className="store-header">
        <div className="store-header-inner">
          <Link href="/store" className="store-logo">
            TRENDKART
            <span>India</span>
          </Link>
          {!product && (
            <div className="store-search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search headphones, serums, candles..." />
            </div>
          )}
          <div className="store-header-actions">
            <Link href="/" className="store-agent-link">Agent dashboard</Link>
            <button className="store-cart-button" onClick={() => { setStep("cart"); setCartOpen(true); }}>
              <CartIcon />
              <span>Cart</span>
              {cartCount > 0 && <b>{cartCount}</b>}
            </button>
          </div>
        </div>
      </header>

      {!product ? (
        <main className="store-main">
          <section className="store-hero">
            <div>
              <span className="store-hero-eyebrow">Global dropshipping · 11 supplier platforms worldwide · AI-powered</span>
              <h1>Every need covered,<br />picked <em>worldwide.</em></h1>
              <p>
                The agent scans Meesho, IndiaMART, GlowRoad, CJ Dropshipping, AliExpress, Amazon, eBay, Walmart, Etsy, Flipkart Global and Target — discovering winners, writing listings, and pushing to your Shopify store around the clock.
              </p>
            </div>
            <div className="store-hero-stats">
              <div><strong>{products.length}</strong><span>live products</span></div>
              <div><strong>{orderCount}</strong><span>orders placed</span></div>
              <div><strong>3–5 days</strong><span>delivery</span></div>
            </div>
          </section>

          <div className="store-chips">
            {categories.map((item) => (
              <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="store-empty">
              <h2>The agent is still stocking shelves</h2>
              <p>
                Run a discovery cycle in the Store automation tab and your products will appear here
                within seconds.
              </p>
              <button
                onClick={async () => {
                  await fetch("/api/store/sync", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ mode: "manual" }),
                  });
                  window.location.reload();
                }}
              >
                Run a discovery cycle now
              </button>
            </div>
          ) : (
            <div className="store-grid">
              {visible.slice(0, visibleCount).map((item) => (
                <ProductCard key={item.id} product={item} onAdd={(p) => addToCart(p)} />
              ))}
            </div>
          )}
          {visible.length > visibleCount && (
            <div className="store-show-more">
              <button onClick={() => setVisibleCount((current) => current + 48)}>
                Show {Math.min(48, visible.length - visibleCount)} more of {visible.length} products
              </button>
            </div>
          )}
        </main>
      ) : (
        <main className="store-main">
          <div className="store-detail">
            <Link href="/store" className="store-back">Back to all products</Link>
            <div className="store-detail-grid">
              <div className="store-detail-media">
                <img src={product.image} alt={product.name} />
                <span className="p-card-off">-{discountFor(product.sellPrice)}%</span>
              </div>
              <div className="store-detail-info">
                <span className="p-card-cat">{product.category} · Sourced via {product.source}</span>
                <h1>{product.name}</h1>
                <span className="p-card-rating">
                  <Star /> {product.rating.toFixed(1)} · {product.sales > 0 ? `${product.sales} sold` : "Fresh arrival"}
                </span>
                <div className="store-detail-price">
                  <strong>{inr(product.sellPrice)}</strong>
                  <s>{inr(mrpFor(product.sellPrice))}</s>
                  <span className="store-detail-off">{discountFor(product.sellPrice)}% off</span>
                </div>
                <p className="store-detail-copy">{product.description}</p>
                <div className="store-detail-qty">
                  <span>Quantity</span>
                  <div>
                    <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                    <b>{qty}</b>
                    <button onClick={() => setQty((q) => Math.min(10, q + 1))}>+</button>
                  </div>
                </div>
                <div className="store-detail-actions">
                  <button className="store-add" onClick={() => addToCart(product, qty)}>Add to cart</button>
                  <button className="store-buy" onClick={() => addToCart(product, qty, true, true)}>Buy now</button>
                </div>
                <ul className="store-trust">
                  <TrustRow label="7-day replacement" sub="No-questions returns" />
                  <TrustRow label="Cash on delivery" sub="Pay at your doorstep" />
                  <TrustRow label="Fast dispatch" sub="Ships from verified Indian suppliers" />
                </ul>
              </div>
            </div>

            {products.length > 0 && (
              <section className="store-related">
                <h2>You may also like</h2>
                <div className="store-grid related">
                  {products.slice(0, 4).map((item) => (
                    <ProductCard key={item.id} product={item} onAdd={(p) => addToCart(p)} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      )}

      <footer className="store-footer">
        <div>
          <span className="store-logo small">TRENDKART<span>India</span></span>
          <p>
            A fully automated global dropshipping store. 424 products sourced from Meesho, IndiaMART,
            GlowRoad, CJ Dropshipping, AliExpress, Amazon, eBay, Walmart, Etsy, Flipkart Global and Target —
            discovered, listed, priced and updated by the Merchmind agent automatically.
          </p>
        </div>
        <div className="store-footer-cols">
          <div><h4>Shop</h4><span>Gadgets</span><span>Skincare</span><span>Home &amp; Living</span><span>Jewellery</span></div>
          <div><h4>Help</h4><span>Track order</span><span>Returns &amp; refunds</span><span>Shipping</span></div>
          <div><h4>Agent</h4><span><Link href="/">Automation dashboard</Link></span><span>Live since {syncLabel}</span></div>
        </div>
      </footer>

      {cartOpen && (
        <div className="store-drawer-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="store-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="store-drawer-top">
              <h2>{step === "details" ? "Checkout" : step === "gateway" ? "Pay securely" : step === "success" ? "Order confirmed" : `Your cart (${cartCount})`}</h2>
              <button onClick={() => setCartOpen(false)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </div>

            {step === "cart" && (
              <>
                {cart.length === 0 ? (
                  <div className="store-drawer-empty">
                    <CartIcon />
                    <p>Your cart is empty — the shelves are full, go browse.</p>
                    <button onClick={() => setCartOpen(false)}>Continue shopping</button>
                  </div>
                ) : (
                  <div className="store-drawer-body">
                    {freeShipGap > 0 ? (
                      <div className="store-shipping-note">
                        <span>Add {inr(freeShipGap)} more for <b>free shipping</b></span>
                        <div><i style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }} /></div>
                      </div>
                    ) : (
                      <div className="store-shipping-note done">
                        <span><b>Free shipping unlocked</b> on this order</span>
                        <div><i style={{ width: "100%" }} /></div>
                      </div>
                    )}
                    {cart.map((item) => (
                      <div className="store-cart-item" key={item.id}>
                        <img src={item.image} alt="" />
                        <div className="store-cart-item-info">
                          <strong>{item.name}</strong>
                          <span>{inr(item.price)}</span>
                          <div className="store-qty">
                            <button onClick={() => changeQty(item.id, -1)}>−</button>
                            <b>{item.qty}</b>
                            <button onClick={() => changeQty(item.id, 1)}>+</button>
                          </div>
                        </div>
                        <div className="store-cart-item-side">
                          <b>{inr(item.price * item.qty)}</b>
                          <button onClick={() => removeItem(item.id)}>Remove</button>
                        </div>
                      </div>
                    ))}
                    <div className="store-cart-totals">
                      <span><span>Subtotal</span><b>{inr(subtotal)}</b></span>
                      <span><span>Shipping</span><b>{shipping === 0 ? "Free" : inr(shipping)}</b></span>
                      <span className="total"><span>Total</span><b>{inr(total)}</b></span>
                    </div>
                    <button className="store-checkout-button" onClick={() => setStep("details")}>
                      Continue to checkout
                    </button>
                  </div>
                )}
              </>
            )}

            {step === "details" && (
              <div className="store-drawer-body">
                <button className="store-back-link" onClick={() => setStep("cart")}>← Back to cart</button>
                <div className="store-form">
                  <label>Full name<input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} placeholder="Priya Sharma" /></label>
                  <div className="row2">
                    <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="priya@example.com" /></label>
                    <label>Phone<input inputMode="numeric" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} placeholder="98765 43210" /></label>
                  </div>
                  <label>Address<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Flat, street, locality" /></label>
                  <div className="row3">
                    <label>City<input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Mumbai" /></label>
                    <label>State<input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="Maharashtra" /></label>
                    <label>Pincode<input inputMode="numeric" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })} placeholder="400001" /></label>
                  </div>
                  <div className="store-payment">
                    <label className={paymentMethod === "razorpay" ? "active" : ""}>
                      <input type="radio" name="payment" checked={paymentMethod === "razorpay"} onChange={() => setPaymentMethod("razorpay")} />
                      <span><strong>Razorpay <em>UPI · Cards · Netbanking</em></strong><small>Secured by Razorpay</small></span>
                    </label>
                    <label className={paymentMethod === "cod" ? "active" : ""}>
                      <input type="radio" name="payment" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                      <span><strong>Cash on delivery</strong><small>Pay when it arrives</small></span>
                    </label>
                  </div>
                  {formError && <p className="store-form-error">{formError}</p>}
                  <button className="store-place-order" onClick={placeOrder} disabled={placing || cart.length === 0}>
                    {placing ? "Placing your order..." : `Place order · ${inr(total)}`}
                  </button>
                </div>
              </div>
            )}

            {step === "gateway" && pendingPayment && (
              <div className="store-gateway">
                <span className="store-gateway-logo"><b>R</b>Razorpay</span>
                <p className="store-gateway-sub">
                  {pendingPayment.test ? "Test gateway — sandbox mode, no money moves" : "Secure checkout"}
                </p>
                <div className="store-gateway-amount">{inr(pendingPayment.total)}</div>
                <p className="store-gateway-note">Order {pendingPayment.orderCode} · TrendKart · Cash on delivery also available in cart</p>
                {pendingPayment.test ? (
                  <>
                    <button className="store-gateway-pay" onClick={completeTestPayment} disabled={placing}>
                      {placing ? "Processing payment..." : `Pay ${inr(pendingPayment.total)}`}
                    </button>
                    <button className="store-gateway-cancel" onClick={() => setStep("details")}>Cancel payment</button>
                  </>
                ) : (
                  <button className="store-gateway-cancel" onClick={() => setStep("details")}>Waiting for the Razorpay window — click here to return</button>
                )}
              </div>
            )}

            {step === "success" && (
              <div className="store-success">
                <span className="store-success-mark"><CheckIcon /></span>
                <h3>Order {orderCode} is confirmed</h3>
                <p>
                  A confirmation has been sent to your email. Your order will ship within 48 hours
                  from our supplier partner.
                </p>
                <button onClick={() => { setStep("cart"); setCartOpen(false); setQty(1); }}>
                  Continue shopping
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {toast && (
        <div className="store-toast">
          <span className="store-toast-mark"><CheckIcon /></span>
          {toast}
        </div>
      )}
    </div>
  );
}
