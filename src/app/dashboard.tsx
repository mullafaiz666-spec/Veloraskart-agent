"use client";

import { useEffect, useRef, useState } from "react";

type IconName =
  | "grid"
  | "radar"
  | "sparkles"
  | "users"
  | "megaphone"
  | "settings"
  | "help"
  | "arrow"
  | "plus"
  | "search"
  | "bell"
  | "chevron"
  | "trend"
  | "box"
  | "check"
  | "play"
  | "copy"
  | "external"
  | "filter"
  | "refresh"
  | "x"
  | "link"
  | "shield"
  | "clock"
  | "more";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "grid":
      return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>;
    case "radar":
      return <svg {...common}><circle cx="12" cy="12" r="8.5" /><path d="M12 12 18 6M12 4v2M20 12h-2M12 20v-2M4 12h2" /><circle cx="12" cy="12" r="2" /></svg>;
    case "sparkles":
      return <svg {...common}><path d="m12 3-1.2 4.3L7 8.5l3.8 1.2L12 14l1.2-4.3L17 8.5l-3.8-1.2L12 3Z" /><path d="m19 14-.6 2.4L16 17l2.4.6L19 20l.6-2.4L22 17l-2.4-.6L19 14ZM5 15l-.5 1.8L3 17.3l1.5.5L5 19.5l.5-1.7 1.5-.5-1.5-.5L5 15Z" /></svg>;
    case "users":
      return <svg {...common}><path d="M16 20v-1.4a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.6V20" /><circle cx="9.5" cy="7.5" r="3.5" /><path d="M16 4.2a3.5 3.5 0 0 1 0 6.7M21 20v-1.3a3.6 3.6 0 0 0-2.8-3.5" /></svg>;
    case "megaphone":
      return <svg {...common}><path d="m3 11 15-6v14L3 13v-2Z" /><path d="M11 15.8 12.7 21H9.8L8 15" /><path d="M21 10v4" /></svg>;
    case "settings":
      return <svg {...common}><path d="M12 15.1a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Z" /><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3.1 1.3v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3.1-1.3l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-1.3-3.1h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 1.3-3.1l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3.1-1.3v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3.1 1.3l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 1.3 3.1h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-1.3 3.1Z" /></svg>;
    case "help":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-1.2.9-1.7 1.2-1.7 2.7" /><path d="M12 17h.01" /></svg>;
    case "arrow":
      return <svg {...common}><path d="M5 12h13M13 6l6 6-6 6" /></svg>;
    case "plus":
      return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
    case "search":
      return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>;
    case "bell":
      return <svg {...common}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></svg>;
    case "chevron":
      return <svg {...common}><path d="m7 10 5 5 5-5" /></svg>;
    case "trend":
      return <svg {...common}><path d="m4 16 5-5 3 3 7-8" /><path d="M15 6h4v4" /></svg>;
    case "box":
      return <svg {...common}><path d="m4 7 8-4 8 4v10l-8 4-8-4V7Z" /><path d="m4 7 8 4 8-4M12 11v10" /></svg>;
    case "check":
      return <svg {...common}><path d="m5 12 4.2 4L19 6" /></svg>;
    case "play":
      return <svg {...common}><path d="m8 5 11 7-11 7V5Z" fill="currentColor" stroke="none" /></svg>;
    case "copy":
      return <svg {...common}><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>;
    case "external":
      return <svg {...common}><path d="M14 5h5v5M19 5l-8 8" /><path d="M19 13v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" /></svg>;
    case "filter":
      return <svg {...common}><path d="M4 6h16M7 12h10M10 18h4" /></svg>;
    case "refresh":
      return <svg {...common}><path d="M20 11a8 8 0 0 0-14.8-4L3 9" /><path d="M3 4v5h5M4 13a8 8 0 0 0 14.8 4L21 15" /><path d="M21 20v-5h-5" /></svg>;
    case "x":
      return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
    case "link":
      return <svg {...common}><path d="M10 13a5 5 0 0 0 7.1.1l1.4-1.4a5 5 0 0 0-7.1-7.1L10.6 5.4" /><path d="M14 11a5 5 0 0 0-7.1-.1l-1.4 1.4a5 5 0 0 0 7.1 7.1l.8-.8" /></svg>;
    case "shield":
      return <svg {...common}><path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></svg>;
    case "clock":
      return <svg {...common}><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></svg>;
    case "more":
      return <svg {...common}><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></svg>;
    default:
      return null;
  }
}

const products = [
  {
    name: "Cooling Eye Mask",
    category: "Beauty & wellness",
    price: "₹1,299",
    cost: "₹248",
    margin: "80.9%",
    score: 94,
    lift: "+186%",
    source: "Meesho",
    sourceColor: "#f1c84b",
    image: "https://images.pexels.com/photos/20382236/pexels-photo-20382236.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tone: "blue",
    note: "Rising fast",
  },
  {
    name: "Portable Neck Fan",
    category: "Smart gadgets",
    price: "₹1,799",
    cost: "₹410",
    margin: "77.2%",
    score: 89,
    lift: "+124%",
    source: "IndiaMART",
    sourceColor: "#4e91ff",
    image: "https://images.pexels.com/photos/19117855/pexels-photo-19117855.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tone: "peach",
    note: "High intent",
  },
  {
    name: "Cloud Skin Serum",
    category: "Skincare",
    price: "₹999",
    cost: "₹178",
    margin: "82.2%",
    score: 86,
    lift: "+91%",
    source: "GlowRoad",
    sourceColor: "#d96d89",
    image: "https://images.pexels.com/photos/24602077/pexels-photo-24602077.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tone: "lilac",
    note: "Steady demand",
  },
  {
    name: "Foldable Travel Steamer",
    category: "Home & living",
    price: "₹2,199",
    cost: "₹690",
    margin: "68.6%",
    score: 81,
    lift: "+67%",
    source: "CJ Dropshipping",
    sourceColor: "#f07449",
    image: "https://images.pexels.com/photos/35976902/pexels-photo-35976902.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tone: "sand",
    note: "Watchlist",
  },
];

const leads = [
  { name: "Aanya Sharma", handle: "@aanya.home", type: "Home & lifestyle", reach: "82K", fit: 96, avatar: "AS", color: "#e6c5ad" },
  { name: "Nitya Kapoor", handle: "@nityaskin", type: "Beauty creator", reach: "146K", fit: 93, avatar: "NK", color: "#d8b9e5" },
  { name: "Ishaan Mehta", handle: "@ishaan.trys", type: "Gadget reviewer", reach: "54K", fit: 89, avatar: "IM", color: "#add6d1" },
];

const navItems: { label: string; icon: IconName }[] = [
  { label: "Overview", icon: "grid" },
  { label: "Product intelligence", icon: "radar" },
  { label: "Store automation", icon: "box" },
  { label: "Creative studio", icon: "sparkles" },
  { label: "Lead finder", icon: "users" },
  { label: "Campaigns", icon: "megaphone" },
  { label: "Go Live", icon: "shield" },
];

const CYCLE_SECONDS = 12;

type StoreProductRow = {
  id: string;
  name: string;
  slug: string;
  category: string;
  image: string;
  supplierPrice: number;
  sellPrice: number;
  marginPct: number;
  sales: number;
  status: string;
  source: string;
  shopifyId: string | null;
  updatedAt: string;
};

type StoreRun = {
  id: string;
  mode: string;
  discovered: number;
  uploaded: number;
  updated: number;
  shopifyPushed: number;
  message: string;
  finishedAt: string;
};

type StoreEvent = {
  id: string;
  stage: string;
  productName: string | null;
  message: string;
  createdAt: string;
};

type StoreStatus = {
  shopify: { mode: "live" | "preview"; domain: string | null };
  catalogPool: number;
  remainingInPool: number;
  latestRun: StoreRun | null;
  products: StoreProductRow[];
  events: StoreEvent[];
};

const PIPELINE_STAGES: { key: string; label: string; icon: IconName; detail: string }[] = [
  { key: "discover", label: "Discover", icon: "search", detail: "Scans Meesho, IndiaMART, GlowRoad, CJ" },
  { key: "analyze", label: "Analyze", icon: "radar", detail: "Scores trend, margin & competition" },
  { key: "enrich", label: "Enrich", icon: "sparkles", detail: "Rewrites titles, copy & SEO tags" },
  { key: "price", label: "Price", icon: "trend", detail: "Sets margin-optimized ₹x99 prices" },
  { key: "upload", label: "Upload", icon: "box", detail: "Publishes to your TrendKart store" },
  { key: "shopify", label: "Shopify", icon: "link", detail: "Mirrors catalog to your Shopify store" },
];

function statusChipClass(status: string) {
  if (status === "live") return "chip-live";
  if (status === "updated") return "chip-updated";
  if (status === "failed") return "chip-failed";
  return "chip-busy";
}

function StoreAutomation({ onToast }: { onToast: (message: string) => void }) {
  const [autopilot, setAutopilot] = useState(true);
  const [countdown, setCountdown] = useState(CYCLE_SECONDS);
  const [status, setStatus] = useState<StoreStatus | null>(null);
  const [syncing, setSyncing] = useState(false);
  const busyRef = useRef(false);

  const refresh = async () => {
    try {
      const response = await fetch("/api/store/status", { cache: "no-store" });
      if (response.ok) setStatus(await response.json());
    } catch {
      /* keep previous state */
    }
  };

  async function runCycle(mode: "auto" | "manual" | "bulk") {
    if (busyRef.current) return;
    busyRef.current = true;
    setSyncing(true);
    try {
      const response = await fetch("/api/store/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode }),
      });
      const data = await response.json();
      if (response.ok && data.ok && !data.skipped) {
        onToast(`Cycle complete — ${data.uploaded} uploaded · ${data.updated} price updates`);
      }
    } catch {
      onToast("Cycle failed — will retry on the next cycle");
    } finally {
      busyRef.current = false;
      setSyncing(false);
      setCountdown(CYCLE_SECONDS);
      await refresh();
    }
  }

  useEffect(() => {
    void refresh();
    const interval = window.setInterval(() => {
      if (!document.hidden) setCountdown((current) => (autopilot ? Math.max(0, current - 1) : current));
    }, 1000);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autopilot]);

  useEffect(() => {
    if (autopilot && countdown === 0) void runCycle("auto");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autopilot, countdown]);

  const liveCount = status?.products.filter((p) => p.status === "live" || p.status === "updated").length ?? 0;
  const totalSales = status?.products.reduce((sum, p) => sum + p.sales, 0) ?? 0;
  const shopifyMode = status?.shopify.mode ?? "preview";

  return (
    <div className="page-view">
      <div className="view-intro">
        <div>
          <p className="eyebrow">STORE AUTOMATION</p>
          <h1>From supplier to shelf, <em>on its own.</em></h1>
          <p>The agent discovers, enriches, prices, uploads and updates every product in TrendKart — and mirrors the catalog to Shopify. No manual steps, A to Z.</p>
        </div>
        <a className="primary-button" href="/store"><Icon name="external" size={14} /> Open TrendKart store</a>
      </div>

      <section className="auto-panel">
        <div className="auto-panel-left">
          <div className={`auto-orb ${syncing ? "is-busy" : ""}`}><Icon name="sparkles" size={22} /></div>
          <div>
            <div className="auto-status-line"><StatusDot color={autopilot ? "green" : "gray"} /> {autopilot ? "Autopilot is ON — cycling every 12 seconds" : "Autopilot paused"}</div>
            <h2>{syncing ? "Working the pipeline right now..." : status?.latestRun?.message ?? "Press play and the store stocks itself."}</h2>
            <p>{autopilot ? `Next full cycle in ${countdown}s · last cycle ${status?.latestRun?.mode === "manual" ? "manual" : "auto"}` : "Resume any time — the catalog keeps its state in PostgreSQL."}</p>
          </div>
        </div>
        <div className="auto-panel-right">
          <button className={`auto-toggle ${autopilot ? "on" : ""}`} role="switch" aria-checked={autopilot} onClick={() => { setAutopilot((value) => !value); onToast(autopilot ? "Autopilot paused" : "Autopilot resumed — the agent is back to work"); }}>
            <span />
          </button>
          <button className="primary-button" onClick={() => void runCycle("manual")} disabled={syncing}>
            <Icon name={syncing ? "refresh" : "play"} size={14} /> {syncing ? "Cycling..." : "Run cycle now"}
          </button>
          <button className="primary-button" onClick={() => void runCycle("bulk")} disabled={syncing || (status?.remainingInPool ?? 0) === 0}>
            <Icon name="box" size={14} /> {(status?.remainingInPool ?? 0) > 0 ? `Stock ${status?.remainingInPool ?? ""} bestsellers` : "Catalog fully stocked"}
          </button>
        </div>
      </section>

      <section className="auto-stats">
        <div><span>Live products</span><strong>{liveCount}<small> / {status?.catalogPool ?? 424}</small></strong></div>
        <div><span>Left to stock</span><strong>{status?.remainingInPool ?? "—"}</strong></div>
        <div><span>Total sales</span><strong>{totalSales}</strong></div>
        <div><span>Shopify sync</span><strong className={shopifyMode === "live" ? "green-text" : ""}>{shopifyMode === "live" ? "Live" : "Preview"}</strong></div>
      </section>

      <section className="panel auto-pipeline-panel">
        <SectionHeading eyebrow="AUTOMATION PIPELINE" title="What the agent does every cycle" />
        <div className="auto-pipeline">
          {PIPELINE_STAGES.map((stage, index) => (
            <div className={`auto-stage ${syncing ? "is-active" : ""} ${status && (status.latestRun?.uploaded || status.latestRun?.updated) ? "is-done" : ""}`} key={stage.key}>
              <span className="auto-stage-icon"><Icon name={stage.icon} size={16} /></span>
              <strong>{stage.label}</strong>
              <small>{stage.detail}</small>
              {index < PIPELINE_STAGES.length - 1 && <span className="auto-stage-line" />}
            </div>
          ))}
        </div>
        {shopifyMode === "preview" && (
          <p className="auto-pipeline-note"><Icon name="shield" size={13} /> Shopify is in preview mode here. Add <code>SHOPIFY_ACCESS_TOKEN</code> + <code>SHOPIFY_STORE_DOMAIN</code> to the environment and every upload is mirrored to your live store automatically.</p>
        )}
      </section>

      <section className="auto-columns">
        <div className="panel auto-table-panel">
          <SectionHeading eyebrow="STORE CATALOG" title="Products managed by the agent" action="View store" onAction={() => window.open("/store", "_blank")} />
          <div className="auto-table">
            <div className="auto-table-head"><span>PRODUCT</span><span>PRICING</span><span>MARGIN</span><span>SALES</span><span>STATUS</span></div>
            {(status?.products ?? []).slice(0, 8).map((row) => (
              <div className="auto-table-row" key={row.id}>
                <div className="auto-product-cell">
                  <img src={row.image} alt="" />
                  <span><strong>{row.name}</strong><small>{row.source} · {row.category}</small></span>
                </div>
                <span className="auto-pricing"><s>₹{row.supplierPrice}</s> → <b>₹{row.sellPrice}</b></span>
                <strong className="green-text">{row.marginPct.toFixed(0)}%</strong>
                <strong>{row.sales}</strong>
                <span className={`status-chip ${statusChipClass(row.status)}`}>{row.status}</span>
              </div>
            ))}
            {status && status.products.length === 0 && (
              <div className="auto-table-empty">
                <p>No products yet — the first discovery cycle will fill this table.</p>
                <button className="primary-button" onClick={() => void runCycle("manual")} disabled={syncing}>
                  <Icon name="play" size={14} /> Start first cycle
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="panel auto-log-panel">
          <SectionHeading eyebrow="LIVE FEED" title="Agent activity" action={syncing ? "Cycling..." : "Idle"} />
          <div className="auto-log">
            {(status?.events ?? []).length === 0 && <p className="auto-log-empty">The feed fills up as soon as the agent starts its first cycle.</p>}
            {(status?.events ?? []).slice(-14).reverse().map((event) => (
              <div className="auto-log-line" key={event.id}>
                <span className="auto-log-time">{new Date(event.createdAt).toLocaleTimeString("en-IN", { hour12: false })}</span>
                <span className={`auto-log-stage stage-${event.stage}`}>{event.stage}</span>
                <span className="auto-log-msg">{event.productName ? <b>{event.productName}</b> : null} {event.message}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Sparkline({ muted = false }: { muted?: boolean }) {
  return (
    <svg className={`sparkline ${muted ? "sparkline-muted" : ""}`} viewBox="0 0 120 36" preserveAspectRatio="none" aria-hidden="true">
      <polyline points="1,28 15,25 27,28 39,17 53,22 64,10 78,15 91,9 105,13 119,3" />
    </svg>
  );
}

function ScoreRing({ score }: { score: number }) {
  return (
    <div className="score-ring" style={{ background: `conic-gradient(#ff6a4b ${score * 3.6}deg, #eceae5 ${score * 3.6}deg)` }}>
      <div><strong>{score}</strong><span>/100</span></div>
    </div>
  );
}

function StatusDot({ color = "green" }: { color?: "green" | "orange" | "gray" }) {
  return <span className={`status-dot status-${color}`} />;
}

function SectionHeading({ eyebrow, title, action, onAction }: { eyebrow?: string; title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {action && <button className="text-button" onClick={onAction}>{action}<Icon name="arrow" size={15} /></button>}
    </div>
  );
}

function ProductRow({ product, onSelect }: { product: typeof products[number]; onSelect: () => void }) {
  return (
    <button className="product-row" onClick={onSelect}>
      <div className={`product-thumb tone-${product.tone}`}>
        <img src={product.image} alt="" />
      </div>
      <div className="product-details">
        <div className="product-title-line"><strong>{product.name}</strong><span className="small-trend"><Icon name="trend" size={12} /> {product.lift}</span></div>
        <span className="muted-text">{product.category} <i>·</i> {product.source}</span>
      </div>
      <div className="product-stat"><span>Sell at</span><strong>{product.price}</strong></div>
      <div className="product-stat"><span>Margin</span><strong className="green-text">{product.margin}</strong></div>
      <ScoreRing score={product.score} />
      <Icon name="chevron" size={16} />
    </button>
  );
}

function AgentPulse({ isRunning }: { isRunning: boolean }) {
  return (
    <div className="agent-pulse-wrap">
      <div className={`agent-pulse ${isRunning ? "is-running" : ""}`}>
        <div className="pulse-core"><Icon name="sparkles" size={25} /></div>
        <span className="orbit orbit-one" /><span className="orbit orbit-two" /><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" />
      </div>
      <div className="pulse-caption"><StatusDot /><span>{isRunning ? "Scanning live signals" : "Agent is active"}</span></div>
    </div>
  );
}

function Overview({ onRun, isRunning, onSelectProduct, onNavigate }: { onRun: () => void; isRunning: boolean; onSelectProduct: (product: typeof products[number]) => void; onNavigate: (label: string) => void }) {
  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <div className="live-label"><StatusDot /> AUTOPILOT COMMERCE INTELLIGENCE</div>
          <h1>Find the next<br /><em>best seller.</em></h1>
          <p>Your agent is scanning India&apos;s commerce signals, so you can spend less time guessing and more time growing.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={onRun} disabled={isRunning}><Icon name={isRunning ? "refresh" : "play"} size={15} /> {isRunning ? "Running analysis..." : "Run analysis"}</button>
            <button className="quiet-button" onClick={() => onNavigate("Product intelligence")}>Explore signals <Icon name="arrow" size={15} /></button>
          </div>
          <div className="hero-note"><Icon name="shield" size={14} /> Last full scan 18 min ago <span>·</span> 42 sources connected</div>
        </div>
        <div className="hero-visual">
          <div className="visual-topline"><span>AGENT / 04</span><span className="visual-live"><StatusDot /> LIVE</span></div>
          <AgentPulse isRunning={isRunning} />
          <div className="visual-signal signal-a"><span className="signal-line" /><div><small>Demand velocity</small><strong>+186.4%</strong></div></div>
          <div className="visual-signal signal-b"><span className="signal-line" /><div><small>Margin confidence</small><strong>80.9%</strong></div></div>
          <div className="visual-bottom"><span>MARKET RADAR</span><span>12.4k signals / hr</span></div>
        </div>
      </section>

      <section className="metric-grid">
        <div className="metric-card metric-primary"><div className="metric-label"><span>Profit forecast</span><span className="metric-icon"><Icon name="trend" size={15} /></span></div><strong>₹4.86L</strong><div className="metric-foot"><span className="positive"><Icon name="trend" size={12} /> 18.4%</span><span>vs last 30 days</span></div><Sparkline /></div>
        <div className="metric-card"><div className="metric-label"><span>Products scanned</span><span className="metric-icon neutral"><Icon name="box" size={15} /></span></div><strong>1,284</strong><div className="metric-foot"><span className="positive"><Icon name="trend" size={12} /> 24.8%</span><span>this week</span></div><Sparkline muted /></div>
        <div className="metric-card"><div className="metric-label"><span>Creative velocity</span><span className="metric-icon neutral"><Icon name="sparkles" size={15} /></span></div><strong>38 <small>assets</small></strong><div className="metric-foot"><span className="positive"><Icon name="trend" size={12} /> 12.2%</span><span>ready to launch</span></div><Sparkline muted /></div>
        <div className="metric-card"><div className="metric-label"><span>Active signals</span><span className="metric-icon neutral"><Icon name="radar" size={15} /></span></div><strong>62</strong><div className="metric-foot"><span className="warning-text"><StatusDot color="orange" /> 8 need review</span><span>right now</span></div><Sparkline muted /></div>
      </section>

      <section className="content-grid two-thirds">
        <div className="panel opportunity-panel">
          <SectionHeading eyebrow="HIGH-POTENTIAL PICKS" title="Your best opportunities" action="View all products" onAction={() => onNavigate("Product intelligence")} />
          <div className="table-head"><span>PRODUCT</span><span>SELL PRICE</span><span>EST. MARGIN</span><span>AI SCORE</span><span /></div>
          <div className="product-list">{products.slice(0, 3).map((product) => <ProductRow key={product.name} product={product} onSelect={() => onSelectProduct(product)} />)}</div>
          <div className="panel-footer"><span><StatusDot /> 4 picks updated in the last hour</span><button className="icon-button"><Icon name="refresh" size={15} /></button></div>
        </div>
        <div className="panel activity-panel">
          <SectionHeading eyebrow="AGENT ACTIVITY" title="What&apos;s happening" action="Open log" />
          <div className="activity-list">
            <div className="activity-item"><div className="activity-icon coral"><Icon name="trend" size={16} /></div><div><strong>New winner detected</strong><p>Cooling Eye Mask crossed the demand threshold.</p><span>12 min ago <i>·</i> Product intelligence</span></div></div>
            <div className="activity-item"><div className="activity-icon purple"><Icon name="sparkles" size={16} /></div><div><strong>Creative pack ready</strong><p>3 UGC concepts for Portable Neck Fan.</p><span>28 min ago <i>·</i> Creative studio</span></div></div>
            <div className="activity-item"><div className="activity-icon green"><Icon name="users" size={16} /></div><div><strong>8 new creator matches</strong><p>High-fit leads found in your niche.</p><span>1 hr ago <i>·</i> Lead finder</span></div></div>
            <div className="activity-item"><div className="activity-icon yellow"><Icon name="megaphone" size={16} /></div><div><strong>Campaign is pacing well</strong><p>UGC Test #04 is 34% under target CPA.</p><span>2 hrs ago <i>·</i> Campaigns</span></div></div>
          </div>
          <div className="activity-status"><StatusDot /> Agent completed 24 actions today <span>·</span> <b>98% uptime</b></div>
        </div>
      </section>

      <section className="market-strip">
        <div className="market-intro"><p className="eyebrow">SIGNAL COVERAGE</p><h2>One radar.<br /><em>Every market.</em></h2><p>Cross-platform demand signals, unified in one place.</p><button className="text-button" onClick={() => onNavigate("Product intelligence")}>View source map <Icon name="arrow" size={15} /></button></div>
        <div className="market-chart"><div className="chart-head"><div><span className="chart-value">+42.8%</span><span className="chart-caption">signal momentum <StatusDot /></span></div><div className="chart-tabs"><span className="active">30D</span><span>90D</span><span>1Y</span></div></div><div className="chart-area"><div className="chart-gridline line-1" /><div className="chart-gridline line-2" /><div className="chart-gridline line-3" /><svg viewBox="0 0 600 170" preserveAspectRatio="none" className="area-chart"><defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff6a4b" stopOpacity=".27" /><stop offset="1" stopColor="#ff6a4b" stopOpacity="0" /></linearGradient></defs><path d="M0 140 C45 127 55 129 82 115 S122 132 150 106 S201 112 225 82 S267 111 292 93 S330 73 356 80 S392 46 420 63 S458 75 480 42 S526 50 548 25 S577 34 600 9 V170 H0 Z" fill="url(#areaFill)" /><path d="M0 140 C45 127 55 129 82 115 S122 132 150 106 S201 112 225 82 S267 111 292 93 S330 73 356 80 S392 46 420 63 S458 75 480 42 S526 50 548 25 S577 34 600 9" fill="none" stroke="#ff6a4b" strokeWidth="2.5" /></svg><div className="chart-labels"><span>01 MAY</span><span>08 MAY</span><span>15 MAY</span><span>22 MAY</span><span>30 MAY</span></div></div></div>
        <div className="source-list"><div className="source-list-head"><span>SOURCES</span><span>HEALTH</span></div>{[{ name: "Meesho", count: "412 signals", color: "#eac247" }, { name: "IndiaMART", count: "286 signals", color: "#5a9cff" }, { name: "GlowRoad", count: "194 signals", color: "#d47491" }, { name: "CJ Dropshipping", count: "168 signals", color: "#ef7957" }].map((source) => <div className="source-row" key={source.name}><span><i className="source-dot" style={{ background: source.color }} />{source.name}</span><span>{source.count} <StatusDot /></span></div>)}</div>
      </section>
    </>
  );
}

function ProductIntelligence({ onSelectProduct, onRun, isRunning }: { onSelectProduct: (product: typeof products[number]) => void; onRun: () => void; isRunning: boolean }) {
  const [filter, setFilter] = useState("All signals");
  const filters = ["All signals", "Trending now", "Highest margin", "Low competition"];
  return <div className="page-view"><div className="view-intro"><div><p className="eyebrow">PRODUCT INTELLIGENCE</p><h1>Signals, sorted by <em>profit.</em></h1><p>AI-ranked product opportunities from 42 Indian and global supply sources.</p></div><button className="primary-button" onClick={onRun} disabled={isRunning}><Icon name="refresh" size={15} /> {isRunning ? "Scanning..." : "Refresh signals"}</button></div><div className="filter-bar"><div>{filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div><button className="filter-button"><Icon name="filter" size={15} /> Filters</button></div><div className="intel-grid">{products.map((product) => <button className="intel-card" key={product.name} onClick={() => onSelectProduct(product)}><div className={`intel-image tone-${product.tone}`}><img src={product.image} alt="" /><span className="signal-tag"><Icon name="trend" size={12} /> {product.note}</span></div><div className="intel-card-body"><div className="intel-title"><strong>{product.name}</strong><ScoreRing score={product.score} /></div><span className="muted-text">{product.category}</span><div className="intel-meta"><span>Sell at <b>{product.price}</b></span><span>Margin <b className="green-text">{product.margin}</b></span></div><div className="intel-source"><span><i className="source-dot" style={{ background: product.sourceColor }} />{product.source}</span><span className="small-trend"><Icon name="trend" size={12} /> {product.lift}</span></div></div></button>)}</div></div>;
}

function CreativeStudio({ selectedProduct, onSelectProduct, onToast }: { selectedProduct: typeof products[number]; onSelectProduct: (product: typeof products[number]) => void; onToast: (message: string) => void }) {
  const [creativeType, setCreativeType] = useState<"ugc" | "ads">("ugc");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  async function generate() {
    setGenerating(true);
    try {
      const response = await fetch("/api/creative/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ product: selectedProduct.name, type: creativeType }) });
      if (!response.ok) throw new Error("Could not generate");
      setGenerated(true);
      onToast(`${creativeType === "ugc" ? "UGC script" : "Ad set"} generated for ${selectedProduct.name}`);
    } catch { onToast("Generation is unavailable right now"); } finally { setGenerating(false); }
  }
  return <div className="page-view"><div className="view-intro"><div><p className="eyebrow">CREATIVE STUDIO</p><h1>Make the scroll <em>stop.</em></h1><p>Turn a product signal into ready-to-launch creative in one click.</p></div><div className="credits-pill"><span className="credits-dot" /> 42 generations left</div></div><div className="creative-layout"><aside className="creative-sidebar"><p className="eyebrow">CHOOSE A PRODUCT</p>{products.slice(0, 3).map((product) => <button key={product.name} className={`creative-product ${selectedProduct.name === product.name ? "selected" : ""}`} onClick={() => { onSelectProduct(product); setGenerated(false); }}><span className={`creative-thumb tone-${product.tone}`}><img src={product.image} alt="" /></span><span><strong>{product.name}</strong><small>{product.score} AI score</small></span>{selectedProduct.name === product.name && <Icon name="check" size={16} />}</button>)}<button className="add-product"><Icon name="plus" size={15} /> Add a product</button></aside><div className="creative-workspace"><div className="creative-tabs"><button className={creativeType === "ugc" ? "active" : ""} onClick={() => { setCreativeType("ugc"); setGenerated(false); }}><Icon name="play" size={13} /> UGC video script</button><button className={creativeType === "ads" ? "active" : ""} onClick={() => { setCreativeType("ads"); setGenerated(false); }}><Icon name="megaphone" size={15} /> Meta ad set</button></div><div className="creative-canvas"><div className="canvas-label">{generated ? "AI DRAFT · JUST NOW" : "READY TO GENERATE"}</div>{creativeType === "ugc" ? <><h2>“I didn&apos;t expect this<br /><em>to work so well...”</em></h2><p className="script-copy">Open with a real problem. Show the product in hand by second 3. Land the transformation before the viewer scrolls.</p><div className="script-scenes"><div><span>01</span><strong>THE HOOK</strong><p>“POV: you finally found something that makes 6am eyes look awake.”</p></div><div><span>02</span><strong>THE PROOF</strong><p>Show the cooling texture, close-up. “It stays cold for 20 minutes.”</p></div><div><span>03</span><strong>THE PAYOFF</strong><p>“This is your sign to add it to cart.” End on a clean product shot.</p></div></div></> : <><h2>Creative pack for<br /><em>{selectedProduct.name}</em></h2><p className="script-copy">Three angles, five primary texts, and a thumb-stopping headline for your next test.</p><div className="ad-copy-card"><span>PRIMARY TEXT · ANGLE 01</span><strong>The 10-minute ritual your morning is missing.</strong><p>Meet your new cold-start secret. Instant refresh, zero effort. Shop the ritual.</p></div><div className="ad-copy-card compact"><span>HEADLINE</span><strong>Wake up your skin.</strong></div></>}</div><div className="creative-actions"><button className="primary-button" onClick={generate} disabled={generating}><Icon name={generating ? "refresh" : "sparkles"} size={15} /> {generating ? "Writing your creative..." : generated ? "Regenerate creative" : "Generate with agent"}</button><button className="quiet-button" onClick={() => { navigator.clipboard?.writeText("Creative draft copied from Merchmind"); onToast("Creative copied to clipboard"); }}><Icon name="copy" size={15} /> Copy draft</button></div></div></div></div>;
}

function LeadFinder({ onToast }: { onToast: (message: string) => void }) {
  const [search, setSearch] = useState("");
  const filtered = leads.filter((lead) => `${lead.name} ${lead.handle} ${lead.type}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="page-view"><div className="view-intro"><div><p className="eyebrow">LEAD FINDER</p><h1>People who make <em>noise.</em></h1><p>Find creators and affiliates who already speak to your next customer.</p></div><button className="primary-button" onClick={() => onToast("Lead scan started — 24 new matches coming soon")}><Icon name="sparkles" size={15} /> Find new leads</button></div><div className="lead-summary"><div><span>Creator matches</span><strong>184</strong><small><span className="positive">+32%</span> this week</small></div><div><span>Avg. audience fit</span><strong>91<span className="unit">%</span></strong><small><span className="positive">+4.8%</span> vs last scan</small></div><div><span>Estimated CPM</span><strong>₹186</strong><small><span className="positive">−12%</span> below benchmark</small></div><div className="lead-search"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search creators, niches..." /></div></div><div className="panel lead-panel"><div className="lead-head"><div><p className="eyebrow">TOP MATCHES FOR COOLING EYE MASK</p><h2>Shortlist for outreach</h2></div><button className="filter-button"><Icon name="filter" size={15} /> Beauty & wellness <Icon name="chevron" size={14} /></button></div><div className="lead-table"><div className="lead-table-head"><span>CREATOR</span><span>NICHE</span><span>REACH</span><span>FIT SCORE</span><span>STATUS</span><span /></div>{filtered.map((lead) => <div className="lead-row" key={lead.handle}><div className="creator-cell"><span className="avatar" style={{ background: lead.color }}>{lead.avatar}</span><span><strong>{lead.name}</strong><small>{lead.handle}</small></span></div><span className="muted-text">{lead.type}</span><strong>{lead.reach}</strong><span className="fit-score"><i style={{ width: `${lead.fit}%` }} /><b>{lead.fit}%</b></span><span className="invite-status"><StatusDot color={lead.name === "Aanya Sharma" ? "green" : "gray"} /> {lead.name === "Aanya Sharma" ? "New match" : "Not contacted"}</span><button className="row-more" onClick={() => onToast(`Outreach draft ready for ${lead.name}`)}><Icon name="more" size={17} /></button></div>)}</div></div></div>;
}

function Campaigns({ onToast }: { onToast: (message: string) => void }) {
  return <div className="page-view"><div className="view-intro"><div><p className="eyebrow">CAMPAIGN CONTROL</p><h1>Turn signals into <em>sales.</em></h1><p>Monitor every test, creative, and rupee from one calm command center.</p></div><button className="primary-button" onClick={() => onToast("Campaign builder opened")}><Icon name="plus" size={15} /> New campaign</button></div><div className="campaign-kpis"><div><span>Blended ROAS</span><strong>4.8x</strong><small className="positive">↑ 0.6x vs last week</small></div><div><span>Spend this month</span><strong>₹82,640</strong><small>of ₹1.2L budget</small></div><div><span>Conversions</span><strong>1,284</strong><small className="positive">↑ 18.4% this month</small></div><div><span>Live creatives</span><strong>24</strong><small>8 in review</small></div></div><div className="panel campaign-panel"><div className="campaign-head"><div><p className="eyebrow">LIVE CAMPAIGNS</p><h2>Performance at a glance</h2></div><button className="text-button" onClick={() => onToast("All campaign reports exported")}>Export report <Icon name="external" size={15} /></button></div><div className="campaign-list"><div className="campaign-list-head"><span>CAMPAIGN</span><span>STATUS</span><span>SPEND</span><span>ROAS</span><span>PROGRESS</span><span /></div>{[{ name: "UGC Test #04", product: "Cooling Eye Mask", status: "Live", spend: "₹24,800", roas: "6.2x", progress: 82, color: "#ff6a4b" }, { name: "Summer refresh", product: "Portable Neck Fan", status: "Live", spend: "₹38,420", roas: "4.8x", progress: 64, color: "#f0bd4d" }, { name: "Skin ritual / broad", product: "Cloud Skin Serum", status: "Learning", spend: "₹19,420", roas: "3.1x", progress: 38, color: "#9c78c8" }].map((campaign) => <div className="campaign-row" key={campaign.name}><div className="campaign-name"><span className="campaign-color" style={{ background: campaign.color }} /><span><strong>{campaign.name}</strong><small>{campaign.product}</small></span></div><span className={`campaign-status ${campaign.status === "Live" ? "is-live" : "is-learning"}`}><StatusDot color={campaign.status === "Live" ? "green" : "orange"} />{campaign.status}</span><strong>{campaign.spend}</strong><strong>{campaign.roas}</strong><div className="progress-cell"><div><i style={{ width: `${campaign.progress}%`, background: campaign.color }} /></div><span>{campaign.progress}%</span></div><button className="row-more" onClick={() => onToast(`${campaign.name} report opened`)}><Icon name="more" size={17} /></button></div>)}</div></div></div>;
}

function ProductDrawer({ product, onClose, onNavigate }: { product: typeof products[number]; onClose: () => void; onNavigate: (label: string) => void }) {
  return <div className="drawer-backdrop" onClick={onClose}><aside className="product-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-top"><span className="eyebrow">PRODUCT SIGNAL</span><button className="icon-button" onClick={onClose}><Icon name="x" size={18} /></button></div><div className={`drawer-image tone-${product.tone}`}><img src={product.image} alt="" /><span className="signal-tag"><Icon name="trend" size={12} /> {product.note}</span></div><h2>{product.name}</h2><p className="muted-text">{product.category} <i>·</i> Sourced via {product.source}</p><div className="drawer-score"><ScoreRing score={product.score} /><div><span className="eyebrow">PROFITABILITY SCORE</span><strong>Strong opportunity</strong><p>Demand is accelerating with healthy room for paid acquisition.</p></div></div><div className="drawer-metrics"><div><span>Sell price</span><strong>{product.price}</strong></div><div><span>Landed cost</span><strong>{product.cost}</strong></div><div><span>Est. margin</span><strong className="green-text">{product.margin}</strong></div><div><span>30d demand</span><strong className="positive">{product.lift}</strong></div></div><div className="drawer-insight"><div className="activity-icon coral"><Icon name="sparkles" size={16} /></div><div><strong>Agent&apos;s take</strong><p>Position this as a simple daily ritual, not another beauty product. The strongest signal is coming from short-form &ldquo;before / after&rdquo; content.</p></div></div><div className="drawer-actions"><button className="primary-button" onClick={() => onNavigate("Creative studio")}><Icon name="sparkles" size={15} /> Make creatives</button><button className="quiet-button" onClick={() => onNavigate("Campaigns")}>Add to campaign <Icon name="arrow" size={15} /></button></div></aside></div>;
}

type GoLiveStatus = {
  razorpay: { configured: boolean; verified: boolean; keyId: string | null; isLiveKey: boolean };
  shopify: { configured: boolean; verified: boolean; domain: string | null; shopName: string | null };
};

function GoLive({ onToast }: { onToast: (message: string) => void }) {
  const [status, setStatus] = useState<GoLiveStatus | null>(null);
  const [saving, setSaving] = useState<"razorpay" | "shopify" | null>(null);
  const [rzpId, setRzpId] = useState("");
  const [rzpSecret, setRzpSecret] = useState("");
  const [sfDomain, setSfDomain] = useState("");
  const [sfToken, setSfToken] = useState("");

  const refresh = async () => {
    try {
      const response = await fetch("/api/go-live", { cache: "no-store" });
      if (response.ok) {
        const data = await response.json();
        setStatus({ razorpay: data.razorpay, shopify: data.shopify });
      }
    } catch {
      /* keep previous state */
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  async function save(kind: "razorpay" | "shopify") {
    setSaving(kind);
    try {
      const payload =
        kind === "razorpay"
          ? { razorpayKeyId: rzpId, razorpayKeySecret: rzpSecret }
          : { shopifyDomain: sfDomain, shopifyToken: sfToken };
      const response = await fetch("/api/go-live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      onToast(data.ok ? data.message : data.error || "Could not save keys");
      if (data.ok) {
        if (kind === "razorpay") {
          setRzpId("");
          setRzpSecret("");
        } else {
          setSfDomain("");
          setSfToken("");
        }
        setStatus({ razorpay: data.razorpay, shopify: data.shopify });
      }
    } catch {
      onToast("Could not reach the Go Live service");
    } finally {
      setSaving(null);
    }
  }

  function copy(text: string, label: string) {
    void navigator.clipboard
      ?.writeText(text)
      .then(() => onToast(`${label} copied to clipboard`))
      .catch(() => onToast("Copy is not available in this browser"));
  }

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const envBlock = [
    "RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx",
    "RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx",
    "SHOPIFY_STORE_DOMAIN=your-store.myshopify.com",
    "SHOPIFY_ACCESS_TOKEN=shpat_xxxxxxxxxxxxxxxx",
  ].join("\n");

  function razorpayPill() {
    const rp = status?.razorpay;
    if (!rp?.configured) return { text: "Not connected", cls: "gl-pill-gray" };
    if (rp.verified && rp.isLiveKey) return { text: "LIVE — real payments on", cls: "gl-pill-green" };
    if (rp.verified) return { text: "Test keys active", cls: "gl-pill-blue" };
    return { text: "Saved — unverified", cls: "gl-pill-amber" };
  }

  function shopifyPill() {
    const sf = status?.shopify;
    if (!sf?.configured) return { text: "Preview mode", cls: "gl-pill-gray" };
    if (sf.verified) return { text: `Connected — ${sf.shopName ?? sf.domain}`, cls: "gl-pill-green" };
    return { text: "Saved — unverified", cls: "gl-pill-amber" };
  }

  return (
    <div className="page-view">
      <div className="view-intro">
        <div>
          <p className="eyebrow">GO LIVE CENTER</p>
          <h1>Paste keys. <em>Ship it live.</em></h1>
          <p>Each key is verified against the real provider API the moment you save it — the store flips from test mode to live automatically, no re-deploy needed.</p>
        </div>
      </div>

      <section className="gl-grid">
        <div className="panel gl-card">
          <div className="gl-card-head">
            <div><p className="eyebrow">PAYMENTS</p><h2>Razorpay</h2></div>
            <span className={`gl-pill ${razorpayPill().cls}`}>{razorpayPill().text}</span>
          </div>
          <p className="gl-card-copy">Accepts UPI, cards, netbanking and wallets. Your customer opens the real Razorpay window at checkout and we verify every signature server-side.</p>
          <ol className="gl-steps">
            <li><b>1.</b> Sign in at <a href="https://rzp.io/dashboard" target="_blank" rel="noreferrer">razorpay.com</a> — free, takes 2 minutes</li>
            <li><b>2.</b> Open <strong>Settings → API Keys</strong></li>
            <li><b>3.</b> Click <strong>Generate Test Key</strong> (live keys need one-time business verification)</li>
            <li><b>4.</b> Copy the <strong>Key ID</strong> (<code>rzp_…</code>) and the <strong>Key Secret</strong> — shown only once</li>
          </ol>
          <div className="gl-fields">
            <input value={rzpId} onChange={(e) => setRzpId(e.target.value)} placeholder="Key ID — rzp_test_…" spellCheck={false} />
            <input type="password" value={rzpSecret} onChange={(e) => setRzpSecret(e.target.value)} placeholder="Key Secret" spellCheck={false} />
            <button className="primary-button" disabled={saving !== null || (!rzpId.trim() && !rzpSecret.trim())} onClick={() => void save("razorpay")}>
              <Icon name={saving === "razorpay" ? "refresh" : "shield"} size={14} /> {saving === "razorpay" ? "Verifying against Razorpay..." : "Save & verify"}
            </button>
          </div>
          {status?.razorpay.configured && <p className="gl-saved"><Icon name="check" size={13} /> {status.razorpay.keyId} stored securely{status.razorpay.verified ? " · verified" : " · needs verification"}</p>}
        </div>

        <div className="panel gl-card">
          <div className="gl-card-head">
            <div><p className="eyebrow">SHOPIFY MIRROR</p><h2>Shopify store</h2></div>
            <span className={`gl-pill ${shopifyPill().cls}`}>{shopifyPill().text}</span>
          </div>
          <p className="gl-card-copy">The agent mirrors every TrendKart product — with price and image — into your real Shopify store through the Admin GraphQL API.</p>
          <ol className="gl-steps">
            <li><b>1.</b> Open your store: <strong>Settings → Apps and sales channels → Develop apps</strong></li>
            <li><b>2.</b> <strong>Create app</strong> → Admin API scopes: <em>read and write products</em> → Install app</li>
            <li><b>3.</b> Copy the store domain (<code>your-store.myshopify.com</code>)</li>
            <li><b>4.</b> Under <strong>API credentials → Access tokens</strong>, click <em>Reveal</em> — the token starts with <code>shpat_</code></li>
          </ol>
          <div className="gl-fields">
            <input value={sfDomain} onChange={(e) => setSfDomain(e.target.value)} placeholder="your-store.myshopify.com" spellCheck={false} />
            <input type="password" value={sfToken} onChange={(e) => setSfToken(e.target.value)} placeholder="Admin access token — shpat_…" spellCheck={false} />
            <button className="primary-button" disabled={saving !== null || (!sfDomain.trim() && !sfToken.trim())} onClick={() => void save("shopify")}>
              <Icon name={saving === "shopify" ? "refresh" : "link"} size={14} /> {saving === "shopify" ? "Verifying against Shopify..." : "Save & verify"}
            </button>
          </div>
          {status?.shopify.configured && <p className="gl-saved"><Icon name="check" size={13} /> {status.shopify.domain} stored securely{status.shopify.verified ? ` · talking to ${status.shopify.shopName}` : " · needs verification"}</p>}
        </div>

        <div className="panel gl-card">
          <div className="gl-card-head">
            <div><p className="eyebrow">PUBLIC ADDRESS</p><h2>Your store URL</h2></div>
            <span className="gl-pill gl-pill-blue">Preview</span>
          </div>
          <p className="gl-card-copy">This preview URL works for testing with friends and family. For real customers on Razorpay live mode, deploy to a permanent domain.</p>
          <div className="gl-url-box">
            <span className="gl-url">{origin || "https://your-preview-url"}</span>
            <button className="gl-copy" onClick={() => copy(origin, "Store URL")}><Icon name="copy" size={14} /> Copy</button>
          </div>
          <ol className="gl-steps">
            <li><b>1.</b> Push the project to GitHub → import on <a href="https://vercel.com/new" target="_blank" rel="noreferrer">Vercel</a></li>
            <li><b>2.</b> Add a managed Postgres (<a href="https://neon.tech" target="_blank" rel="noreferrer">Neon</a>) as <code>DATABASE_URL</code></li>
            <li><b>3.</b> Paste the keys below as environment variables → buy a domain</li>
          </ol>
          <div className="gl-env">
            <button className="gl-copy" onClick={() => copy(envBlock, "Environment keys block")}><Icon name="copy" size={13} /> Copy for deployment</button>
          </div>
        </div>
      </section>

      <p className="gl-note"><Icon name="shield" size={14} /> All keys are stored server-side in your database and shown masked — they never reach the browser, and payments are only accepted after the server re-verifies the provider&apos;s signature.</p>
    </div>
  );
}

function ShopifyModal({ onClose, onConnected }: { onClose: () => void; onConnected: (name: string) => void }) {
  const [domain, setDomain] = useState("");
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState("");
  async function connect() {
    setConnecting(true); setError("");
    try {
      const response = await fetch("/api/shopify/connect", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ domain }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Connection failed");
      onConnected(data.shopName || domain.replace(".myshopify.com", ""));
    } catch (error) { setError(error instanceof Error ? error.message : "Connection failed"); } finally { setConnecting(false); }
  }
  return <div className="modal-backdrop" onClick={onClose}><div className="shopify-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose}><Icon name="x" size={18} /></button><div className="shopify-mark">S</div><p className="eyebrow">STORE CONNECTION</p><h2>Bring your store<br /><em>into the loop.</em></h2><p className="modal-copy">Connect Shopify to let Merchmind read your catalog, spot product gaps, and push winning campaigns faster.</p><label htmlFor="shop-domain">Shopify store domain</label><div className="domain-input"><span>https://</span><input id="shop-domain" value={domain} onChange={(event) => setDomain(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") connect(); }} placeholder="your-store.myshopify.com" /></div>{error && <p className="form-error">{error}</p>}<button className="primary-button full-width" onClick={connect} disabled={connecting || !domain.trim()}><Icon name={connecting ? "refresh" : "link"} size={15} /> {connecting ? "Connecting securely..." : "Connect store"}</button><div className="modal-security"><Icon name="shield" size={15} /><span>Credentials stay server-side and are never stored in the browser.</span></div><p className="modal-footnote">Preview mode is available now. Add <code>SHOPIFY_ACCESS_TOKEN</code> to your environment for live catalog sync.</p></div></div>;
}

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [isRunning, setIsRunning] = useState(false);
  const [shopifyConnected, setShopifyConnected] = useState(false);
  const [shopName, setShopName] = useState("your-store");
  const [shopModal, setShopModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null);
  const [creativeProduct, setCreativeProduct] = useState(products[0]);
  const [toast, setToast] = useState("");

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast((current) => current === message ? "" : current), 3600);
  }

  async function runAnalysis() {
    if (isRunning) return;
    setIsRunning(true);
    try {
      const response = await fetch("/api/agent/run", { method: "POST" });
      if (!response.ok) throw new Error("Agent unavailable");
      const data = await response.json();
      notify(`Scan complete — ${data.newSignals || 18} fresh signals found`);
    } catch { notify("The agent could not complete the scan"); } finally { setIsRunning(false); }
  }

  function navigate(label: string) {
    setActiveNav(label);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onShopifyConnected(name: string) {
    setShopName(name || "your-store"); setShopifyConnected(true); setShopModal(false); notify("Shopify connected — catalog sync is ready");
  }

  return <div className="app-shell"><aside className="sidebar"><div className="brand"><span className="brand-mark">m</span><span>MERCHMIND</span></div><div className="workspace-switcher"><span className="workspace-avatar">R</span><span><small>WORKSPACE</small><strong>Riya&apos;s store</strong></span><Icon name="chevron" size={14} /></div><nav className="main-nav"><span className="nav-label">WORKSPACE</span>{navItems.map((item) => <button key={item.label} className={activeNav === item.label ? "active" : ""} onClick={() => navigate(item.label)}><Icon name={item.icon} size={17} /><span>{item.label}</span>{item.label === "Product intelligence" && <b>62</b>}</button>)}</nav><div className="sidebar-bottom"><button onClick={() => notify("Settings are saved automatically")}><Icon name="settings" size={17} /> Settings</button><button onClick={() => notify("Support is on the way") }><Icon name="help" size={17} /> Help center</button><div className="plan-card"><div className="plan-top"><span>AGENT PLAN</span><span>82%</span></div><div className="plan-progress"><i /></div><p>18 of 100 runs used</p><button onClick={() => notify("Upgrade options opened")}>Upgrade plan <Icon name="arrow" size={13} /></button></div><div className="profile"><span className="profile-avatar">RK</span><span><strong>Riya Kapoor</strong><small>Owner</small></span><Icon name="more" size={17} /></div></div></aside><main className="workspace"><header className="topbar"><div className="breadcrumb"><span className="breadcrumb-mark">m</span><Icon name="chevron" size={13} /><span>{activeNav}</span></div><div className="topbar-actions"><a className="open-store-button" href="/store"><Icon name="external" size={13} /> Open store</a><button className="search-button"><Icon name="search" size={17} /><span>Search anything</span><kbd>⌘ K</kbd></button><button className="notification-button" onClick={() => notify("You are all caught up")}><Icon name="bell" size={18} /><i /></button>{shopifyConnected ? <button className="store-connected" onClick={() => setShopModal(true)}><span className="shopify-mini">S</span><span>{shopName}</span><Icon name="chevron" size={13} /></button> : <button className="connect-button" onClick={() => setShopModal(true)}><Icon name="link" size={15} /> Connect Shopify</button>}</div></header><div className="page-scroll">{activeNav === "Overview" && <Overview onRun={runAnalysis} isRunning={isRunning} onSelectProduct={setSelectedProduct} onNavigate={navigate} />}{activeNav === "Product intelligence" && <ProductIntelligence onSelectProduct={setSelectedProduct} onRun={runAnalysis} isRunning={isRunning} />}{activeNav === "Store automation" && <StoreAutomation onToast={notify} />}{activeNav === "Creative studio" && <CreativeStudio selectedProduct={creativeProduct} onSelectProduct={setCreativeProduct} onToast={notify} />}{activeNav === "Lead finder" && <LeadFinder onToast={notify} />}{activeNav === "Campaigns" && <Campaigns onToast={notify} />}{activeNav === "Go Live" && <GoLive onToast={notify} />}</div></main>{selectedProduct && <ProductDrawer product={selectedProduct} onClose={() => setSelectedProduct(null)} onNavigate={(label) => { setSelectedProduct(null); navigate(label); }} />}{shopModal && <ShopifyModal onClose={() => setShopModal(false)} onConnected={onShopifyConnected} />}{toast && <div className="toast"><span className="toast-check"><Icon name="check" size={15} /></span><span>{toast}</span><button onClick={() => setToast("")}><Icon name="x" size={14} /></button></div>}</div>;
}
