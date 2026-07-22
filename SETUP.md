# H&P Building — storefront setup

A Shopify **Hydrogen** storefront. Shopify holds the products; this app is the
frontend. Quote-only: no cart, no checkout, no prices anywhere.

Run it:

```bash
npm install
npm run dev
```

The dev server picks the first free port from 3000 — check the terminal, it is
often **http://localhost:3002**.

---

## 1. Connect your Shopify store (required — do this first)

Right now the app reads from **mock.shop**, which is why the homepage shows
clothing. Nothing else works properly until this is done.

Copy `.env.example` to `.env` first — it documents every variable.

### Option A — Hydrogen sales channel (needed for free Oxygen hosting)

`npx shopify hydrogen link` fails with *"Hydrogen sales channel isn't
installed"* until the channel is added to the store. Install it once:

1. Go to <https://apps.shopify.com/hydrogen> and add it to
   `j1rk0j-9d.myshopify.com`.
2. In the Hydrogen channel, create a storefront (name it *H&P Building*).
3. Back in this directory:

```bash
npx shopify hydrogen link
npx shopify hydrogen env pull
```

`env pull` writes the Storefront API token into `.env` for you. Both commands
need an interactive terminal, so they cannot be run by an agent.

This is the option to choose — the Hydrogen channel is also what gives you
Oxygen hosting at no extra cost and GitHub deploys.

### Option B — Headless channel or custom app (no Oxygen)

If you want real data immediately without installing the Hydrogen channel,
issue a Storefront API token yourself:

1. Shopify admin → **Settings → Apps and sales channels → Develop apps →
   Create an app**.
2. **Configure Storefront API scopes** → enable at least
   `unauthenticated_read_product_listings`,
   `unauthenticated_read_product_inventory` and
   `unauthenticated_read_content`.
3. **Install app**, then copy the **Storefront API access token**.
4. Paste it into `.env` as `PUBLIC_STOREFRONT_API_TOKEN` and set
   `PUBLIC_STORE_DOMAIN="j1rk0j-9d.myshopify.com"`.

This gets the catalogue rendering but does not give you Oxygen deploys, so
you would still need Option A before launch.

> Keep tokens in `.env` only. It is gitignored — never commit one or paste it
> into chat.

After connecting, restart `npm run dev`. The homepage should show your real
categories and the mock.shop analytics warning disappears.

---

## 2. Blockers that will make the site look wrong

These are content problems, not code problems. The site cannot look finished
until they are fixed, and no amount of frontend work substitutes for them.

### 2.1 Missing collections

Your architecture calls for 15 categories. Only **8** exist in Shopify:

| Exists | Handle |
| --- | --- |
| Water features | `water-feature` |
| Fountains | `speacilized-fountain-collections` ← **misspelled** |
| Planters | `custom-made-planter-box` |
| Privacy screens & fencing | `fencing` |
| Doors | `door` |
| Gates | `corten-steel-driveway-gate` |
| Stairs & steps | `custom-corten-steel-garden-steps` |
| Edging | `custom-made-corten-steel-flexible-lawn-edging` |

**Missing entirely** — you confirmed you manufacture all of these, but there is
no collection for any of them, so they cannot appear in navigation:

- Fire pits
- Tree grates
- Bollards
- Benches
- Site furnishings
- Sculptures
- Privacy screens (currently folded into `fencing`)
- Custom fabrication

Create these in **Products → Collections**, then add them to
`app/lib/navigation.ts`. The nav deliberately links only to collections that
exist, so nothing 404s.

**Also worth fixing:** `speacilized-fountain-collections` is misspelled and
several handles read like product names rather than categories. Renaming a
handle changes its URL — set up redirects if you do.

### 2.2 No spec metafields

Product cards and the spec table are driven by metafields. None exist yet, so
both render blank. This is by design — the code never invents a gauge or an
alloy designation.

Create these under **Settings → Custom data → Products**, namespace `specs`,
all type *Single line text*, and **tick "Storefront API access"** on each or
the app cannot read them:

| Key | Shows as | Example |
| --- | --- | --- |
| `material` | Material | Corten weathering steel |
| `alloy` | Alloy | *your designation* |
| `gauge` | Thickness | 3/16 in |
| `finish` | Finish | Mill |
| `dimensions` | Dimensions | 72 × 36 in |
| `open_area` | Open area | 42% |
| `min_panel` | Minimum panel | 24 × 24 in |
| `max_panel` | Maximum panel | 96 × 48 in |
| `mounting` | Mounting | Surface plate |
| `weight` | Weight | 48 lb |
| `lead_time` | Lead time | *your real lead time* |

Every field is optional and hidden when empty, so you can fill them in over
time.

### 2.3 No photography

The hero falls back to a patina gradient because there is no hero image. The
design is built around full-bleed architectural photography — one strong
installation shot changes the whole page. Add a hero image and swap the
`hero__placeholder` div in `app/routes/_index.tsx` for an `<Image>`.

### 2.4 Inspiration and Patterns are empty by design

- **Inspiration** reads articles from a blog with the handle `projects`.
  Create it and publish one article per installation.
- **Patterns** reads products from a collection with the handle `patterns`.
  Create it and add one product per cut pattern, with `open_area` and
  `min_panel` metafields.

Both show an honest empty state until then.

---

## 3. The quote form does not send anywhere yet

`app/routes/request-quote.tsx` validates the submission and logs it
server-side, but **does not deliver it**. This was left deliberate rather than
faked — pick one:

- an email relay (Resend, Postmark, SendGrid) called from the route `action`
- a CRM webhook
- a Shopify draft order via the Admin API

Until then, quote requests are **not reaching anyone**. Do not go live without
wiring this up.

---

## 4. Before cutting over hnpbuilding.com

1. **Audit your Shopify apps.** Apps that inject into Liquid themes (theme app
   extensions, script tags) **do not work on Hydrogen** — reviews, forms, SEO
   and popup apps will silently stop. Check what is installed and plan
   replacements.
2. **Redirects.** Old theme URLs must redirect to the new routes or you lose
   search rankings. `storefrontRedirect` handles Shopify's URL redirects; add
   any others in the admin.
3. **The Dawn theme work is unrelated.** `../dawn-theme` holds an earlier
   Liquid version of this redesign. It is unpublished and does not affect the
   live site. Keep it as a fallback until Hydrogen is live, then archive it.

---

## 5. Deploying

Oxygen hosting is included with your Shopify plan at no extra cost.

```bash
npx shopify hydrogen deploy
```

Or connect the repo to GitHub in the Hydrogen sales channel for automatic
preview and production deploys.

---

## 6. Design system

Defined in `app/styles/patina.css`. Colours are sampled from your logo:

| Token | Value | Use |
| --- | --- | --- |
| `--black` | `#000000` | Header, footer, dark sections |
| `--brass` | `#F4DE84` | Brand accent — **on black only** |
| `--bone` | `#F4F1EC` | Page background |
| `--oxide` | `#9C4A21` | Corten accent — on light backgrounds |
| `--slate` | `#16181A` | Body text |

Brass fails contrast on bone, which is why oxide takes over on light grounds.
Keep that split.

**Content rules enforced throughout:**

1. Only three materials may appear in copy: Corten weathering steel, stainless
   steel, aluminum.
2. No invented claims — no fabricated certifications, founding years, project
   counts or client logos.
3. Any figure that could not be sourced is written `[TBC]`. Search the repo for
   `[TBC]` and replace with real values before launch.
