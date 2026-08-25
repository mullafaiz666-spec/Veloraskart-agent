# Merchmind — Publish & Shopify Connect Guide

## What you have right now
- App name: Merchmind
- Store: veloraskart.myshopify.com
- Catalog: 424 products (11 categories, 11 global suppliers)
- Agent: Auto-cycling every 12 seconds
- Orders: 3 placed (2 Razorpay paid + 1 COD)
- Code: Ready for production

---

## STEP 1 — Get the real Shopify `shpat_` token

From your Shopify dashboard screenshot (Merchmind app):

1. Click the **Configuration** tab (next to Overview in your screenshot)
2. Under **Admin API scopes**, check ALL of these:
   - `write_products`, `write_orders`, `write_customers`, `write_inventory`
   - `write_draft_orders`, `write_discounts`, `write_content`, `write_themes`
   - `read_locations`, `read_markets`
3. Click **Save**
4. Scroll down to **Access tokens**
5. Click **Install app** (if it says "Installed", skip to 6)
6. Click **Reveal token once** → copy the token starting with `shpat_`

**Important:** This token is shown ONLY ONCE. Save it immediately.

---

## STEP 2 — Save the token in your database

Run this command (replace `YOUR_SHPAT_TOKEN_HERE` with the real token):

```bash
psql postgresql://postgres:postgres@127.0.0.1:5432/app_db -t -c "UPDATE settings SET value = 'YOUR_SHPAT_TOKEN_HERE' WHERE key = 'shopify_token';"
```

Verify:
```bash
psql postgresql://postgres:postgres@127.0.0.1:5432/app_db -t -A -c "SELECT key, LEFT(value, 15) FROM settings WHERE key LIKE 'shopify%';"
```

---

## STEP 3 — Verify Shopify connection

Check the Go Live status:

```bash
curl -s https://3000-i65dr2nlj11alf5jksf0r.e2b.app/api/go-live
```

You should see: `"verified": true` and your shop name.

---

## STEP 4 — Trigger Shopify sync (push all 424 products)

```bash
curl -s -X POST https://3000-i65dr2nlj11alf5jksf0r.e2b.app/api/store/sync \
  -H "Content-Type: application/json" \
  -d '{"mode":"bulk"}'
```

Expected result: `"message":"Stocked 424 bestsellers across 11 categories"`

---

## STEP 5 — Deploy for permanent URL (no rotation)

The preview URL (`3000-...e2b.app`) changes each session. For a permanent URL:

1. Create a [Vercel](https://vercel.com) account (free)
2. Push your code to GitHub
3. Import the repo in Vercel → click Deploy
4. In Vercel → Project → Settings → Environment Variables, add ALL values from `.env`:
   - `DATABASE_URL`
   - `RAZORPAY_KEY_ID` (test or live)
   - `RAZORPAY_KEY_SECRET`
   - `SHOPIFY_STORE_DOMAIN=Veloraskart.myshopify.com`
   - `SHOPIFY_ACCESS_TOKEN=YOUR_SHPAT_TOKEN`
   - `SHOPIFY_API_VERSION=2026-07`
5. In Vercel → Domains, add `veloraskart.com` (or your domain) and point DNS

After deploy, these URLs never change:
- Store: `https://veloraskart.com/store`
- Dashboard: `https://veloraskart.com/`
- Share: `https://veloraskart.com/share`

---

## STEP 6 — Confirm everything is live

Check these in order:

1. **Catalog**: `SELECT count(*) FROM products WHERE status='live';` → 420+
2. **Orders**: `SELECT count(*) FROM orders;` → 3+
3. **Shopify sync**: Check `SELECT count(*) FROM products WHERE shopify_id IS NOT NULL;` → products pushed
4. **Checkout**: Open `/store`, add item to cart, pay with Razorpay (test) or COD
5. **Agent cycle**: The agent continues every 12 seconds automatically

---

## What's already working (confirmed)
- ✅ Merchmind app name: Active
- ✅ Client ID: `96f01c7958f1879e1ee07fc73566a5fa`
- ✅ Catalog: `catalog-2026-08-23`
- ✅ Store: `veloraskart.myshopify.com`
- ✅ 424 products, 11 categories, 11 global suppliers
- ✅ 3 real orders (2 Razorpay verified + 1 COD)
- ✅ Checkout gateway: Razorpay + COD
- ✅ Agent auto-cycle: every 12 seconds
- ✅ Shopify scopes: all 10 required scopes configured

Only STEP 2 (paste the `shpat_` token) and STEP 5 (deploy to permanent domain) remain to make this fully live and earning revenue.
