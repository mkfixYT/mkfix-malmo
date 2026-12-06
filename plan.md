# Implementation Plan: Password-Protected Product Admin View (`/admin/produkter/`)

This plan outlines step-by-step how to build an admin view for managing products on **mkfix.se** (hosted as a static Astro site on GitHub Pages) while keeping the password obfuscated/protected in a public GitHub repository and supporting all features currently in `src/data/products.ts` (slugs, images, pricing, categories, stock status, specs, features, and English `i18n.en` translations).

---

## 1. Key Architectural Reality (GitHub Pages + Static Astro)

Before writing code, two constraints of the current setup shape the design:

1. **Static Site Generation (SSG):**
   - `astro.config.mjs` builds a static site into `dist/` and `.github/workflows/deploy.yml` deploys it to GitHub Pages whenever commits are pushed to `main`.
   - `src/pages/produkter/[slug].astro`, `src/pages/en/produkter/[slug].astro`, `src/views/ShopIndexView.astro`, `src/views/ProductDetailView.astro`, and `src/components/ProductPromo.astro` all read `products` from `src/data/products.ts` at **build time**.
   - Because GitHub Pages has no backend server, browser JavaScript on the live site cannot write directly to `src/data/products.ts` on disk.
   - **Solution:** Store raw product data in `src/data/products.json` (imported by `src/data/products.ts`) and let the admin view publish changes directly to GitHub via the **GitHub REST API** using a Fine-Grained Personal Access Token (PAT) stored only in the user's browser. Pushing a commit triggers `.github/workflows/deploy.yml`, rebuilding and updating the live store automatically in ~1–2 minutes. An **offline/manual fallback** (local draft + download/copy `products.json`) will also work without a token.

2. **Client-Side Password Security in a Public Repo:**
   - Currently, `src/pages/tracker.astro` stores `SECRET_ACCESS_KEY` in plaintext, which is readable by anyone viewing the public repository or compiled JS bundle.
   - **Solution:**
     - Never commit a plaintext password (and avoid reversible obfuscation like Base64/XOR, which is trivial to decode).
     - Store only a **salted SHA-256 / PBKDF2 hash** of the password (verified in-browser with the native Web Crypto API `crypto.subtle`). Optionally inject the hash/salt from GitHub Repository Variables in `.github/workflows/deploy.yml` (the same pattern already used for `PUBLIC_SHOPIFY_*` env vars).
     - Recognize the limit of client-side gates: any data already on `/produkter/` is public, so the **real write protection** is the GitHub Fine-Grained PAT (which is never committed to git and can optionally be stored AES-GCM encrypted in `localStorage` using the admin password).

---

## 2. Step-by-Step Implementation Plan

### Step 1: Refactor `src/data/products.ts` to Separate Data (`products.json`) from Code

Currently `src/data/products.ts` mixes TypeScript types/helpers, active products, commented-out products, and `resolveProductImage` calls in a 1,621-line `.ts` file. Editing a `.ts` file programmatically from the browser is fragile; JSON is clean, deterministic, and lossless.

1. **Create `src/data/products.json`:**
   - Move every object from `rawProducts` in `src/data/products.ts` into `src/data/products.json` as an array of `RawProduct` objects.
   - Optional enhancement: add an optional `archived?: boolean` field (default `false`) so previously commented-out products (e.g., `#102`, `cartridge-sparbatterier-cr2025-cr1616`) can live in JSON with `"archived": true` and be toggled in the admin UI instead of being lost in comments.
2. **Update `src/data/products.ts`:**
   - Define `RawProduct` (same shape as `Product`, except `images: string[]` and optional `archived?: boolean`).
   - Import `rawProductsData` from `./products.json`.
   - Filter out `archived === true` entries and map `images` through `resolveProductImage`:
     ```ts
     export const products: Product[] = (rawProductsData as RawProduct[])
       .filter((p) => !p.archived)
       .map((p) => ({
         ...p,
         images: p.images.map(resolveProductImage),
       }));
     ```
   - Keep **all existing exports unchanged** (`Product`, `ProductSpec`, `ProductLocalization`, `ProductCategory`, `ProductStatus`, `resolveProductImage`, `getAllProducts`, `getProductBySlug`, `getProductsByCategory`, `getLocalizedProduct`) so `ShopIndexView.astro`, `ProductDetailView.astro`, `ProductPromo.astro`, and both `[slug].astro` routes require zero changes.

---

### Step 2: Create the Admin Route & Exclude It from SEO / i18n Redirects

Follow the project's existing `src/pages/*` → `src/views/*` pattern and internal-tool conventions (`tracker.astro` / `affiliate.astro`).

1. **Create `src/pages/admin/produkter.astro`** (accessible at `/admin/produkter/`):
   - Render `<ProductAdminView />`.
   - Ensure `<meta name="robots" content="noindex, nofollow" />` is set.
2. **Exclude `/admin` from i18n auto-redirect & hreflang (`src/i18n/config.ts`):**
   - Update `EXCLUDED_PREFIXES`:
     ```ts
     export const EXCLUDED_PREFIXES = ['/affiliate', '/tracker', '/admin'] as const;
     ```
3. **Exclude `/admin` from sitemap (`astro.config.mjs`):**
   - Add `!page.includes('/admin')` to the `sitemap({ filter })` callback alongside `/tack`, `/tracker`, and `/affiliate`.

---

### Step 3: Implement the Obfuscated Password Gate (`src/utils/adminAuth.ts`)

1. **Hash Generation Script (`scripts/hash-admin-password.mjs`):**
   - Create a small local Node script (using built-in `node:crypto`) that prompts or accepts a password via stdin/CLI arg, generates a random 16-byte hex salt, computes a PBKDF2-SHA256 (e.g., 100,000 iterations) or salted SHA-256 digest, and prints the values to paste into `.env` / GitHub Actions Variables:
     - `PUBLIC_ADMIN_PW_SALT`
     - `PUBLIC_ADMIN_PW_HASH`
   - Update `.github/workflows/deploy.yml` to pass `PUBLIC_ADMIN_PW_SALT` and `PUBLIC_ADMIN_PW_HASH` from `${{ vars.* }}` during build (with fallback constants in code if preferred, though GitHub Variables keep even the hash out of git history).
2. **Browser Verification (`src/utils/adminAuth.ts`):**
   - On submit, derive the hash of the entered password using `window.crypto.subtle` (`PBKDF2` + `SHA-256` with the configured salt) and compare in constant time against `PUBLIC_ADMIN_PW_HASH`.
   - Store an unlocked session flag (or derived key in memory / `sessionStorage`) so refreshing `/admin/produkter/` keeps the user logged in for the tab session.
   - Provide a **Lock / Log Out** button that clears session state and returns to the password screen.
   - Add a small client-side delay (e.g., 600ms) on failed attempts and clear the input on error.
3. **Encrypting the GitHub Token (Optional Convenience):**
   - In the Settings modal, allow the user to save their GitHub Fine-Grained PAT into `localStorage`.
   - Offer an option to encrypt the PAT with **AES-GCM** using a key derived from the admin password via `PBKDF2`, so the token at rest in `localStorage` is encrypted and automatically unlocked when the user logs in with the admin password.

---

### Step 4: Pass Build-Time Catalog & Image Inventory to `ProductAdminView.astro`

`src/utils/images.ts` resolves `/img/...` paths from `src/assets/img/**/*` at build time using `import.meta.glob`. To let the admin UI preview existing product images and pick from existing files in `src/assets/img/products/`:

1. **In `src/views/ProductAdminView.astro` frontmatter:**
   - Import `rawProducts` directly from `../data/products.json` so the admin view sees the raw string paths (e.g. `"/img/products/207/PXL_....jpg"`) as well as any `archived: true` products.
   - Use `import.meta.glob<{ default: ImageMetadata }>('/src/assets/img/**/*.{jpeg,jpg,png,gif,webp,JPG,PNG,WEBP}', { eager: true })` to build an `existingImages` map:
     - Key: public-style path (e.g. `"/img/products/207/PXL_....jpg"`)
     - Value: compiled Astro asset URL (`mod.default.src`) for rendering real thumbnails in the admin UI.
   - Pass `rawProducts` and `existingImages` to the client script (via `define:vars` or `<script type="application/json">` data blocks).

---

### Step 5: Build the Product Management UI (`src/views/ProductAdminView.astro`)

Design a clean, responsive dashboard (matching mkFix's dark/accent styling or a crisp utilitarian admin layout) with the following panels:

#### A. Top Toolbar & Status Bar
- **Draft indicator:** Shows number of pending changes (Added / Edited / Deleted) compared to the live `products.json` snapshot.
- **Action buttons:**
  - `+ New Product`
  - `Publish to GitHub` (primary CTA, enabled when GitHub PAT is configured and changes exist)
  - `Export / Copy JSON` (offline fallback)
  - `Discard Draft` (resets `localStorage` draft back to build-time `products.json`)
  - `GitHub Settings` (modal for owner, repo, branch, PAT, and connection test)
  - `Lock`

#### B. Product Inventory List
- **Search & Filter bar:** Search by `title` or `slug`; filter by `category` (`kontroller`, `reservdelar`, `konsoler`, `tillbehor`), `status` (`in_stock`, `few_left`, `made_to_order`, `sold_out`), or `archived`.
- **Product cards / table rows:**
  - Primary image thumbnail (`images[0]`) resolved via `existingImages` (or queued upload preview)
  - `title` + `slug` (`/produkter/<slug>/`) + `EN` translation badge (complete / partial / missing)
  - `category` & `status` quick-change dropdowns (so marking a controller `sold_out` takes 1 click)
  - `price` (and `originalPrice` if discounted)
  - Row actions: **Edit**, **Duplicate** (clones product with `-copy` slug for fast entry of similar numbered controllers), **Archive/Unarchive**, **Delete** (with confirmation dialog).
  - Reordering controls (Move Up / Move Down) because array order in `products.json` controls display order in `ShopIndexView.astro` and `ProductPromo.astro`.

#### C. Product Editor (Drawer / Modal / Split View)
Supports **all** fields defined in `Product` in `src/data/products.ts`:

1. **Core Details & Slug:**
   - `title` (text input)
   - `slug` (text input + **"Generate from title"** button that transliterates `å/ä/ö` → `a/a/o`, lowercases, hyphenates, and validates uniqueness against all other products and URL-safe characters `^[a-z0-9-]+$`)
   - `price` (number, SEK) & `originalPrice` (optional number, SEK)
   - `category` (`kontroller` | `reservdelar` | `konsoler` | `tillbehor`)
   - `status` (`in_stock` | `few_left` | `made_to_order` | `sold_out`)
   - `badge` (optional text + quick preset buttons e.g. `🧲 TMR Elektromagnetisk`, `⚡ Retro med Hall Effect`, `🎮 Nyinkommen`)
   - `condition` (text input + default preset)
   - `warranty` (text input + default preset `6 månaders full funktionsgaranti från mkFix`)
   - `archived` (checkbox to hide from shop without deleting)

2. **Descriptions, Features & Specs:**
   - `shortDescription` (textarea with character count hint for card layout)
   - `description` (dynamic list of paragraph textareas: Add paragraph, Remove, Move up/down)
   - `features` (dynamic list of text inputs: Add feature, Remove, Move up/down)
   - `specs` (dynamic list of `{ label, value }` pairs: Add row, Remove, Move up/down, plus optional template presets like "PS5 DualSense", "Xbox Series", "Reservdel")

3. **Images Manager:**
   - Visual grid of currently attached `images[]` (index `0` clearly badged as **Main / Card Image**).
   - **Reorder** (Left/Right or Up/Down buttons) and **Remove** button on each image.
   - **Add Existing Image:** Searchable modal/picker browsing `existingImages` grouped by folder (`/img/products/207/`, `/img/products/parts/...`, etc.).
   - **Upload New Images:** File picker / drag-and-drop (`<input type="file" accept="image/*" multiple>`):
     - Target folder selector (defaults to `/img/products/<extracted-id-or-slug>/`, e.g., `/img/products/230/`).
     - Optional client-side resize/WebP-or-JPEG compression via `<canvas>` to keep repo size lean.
     - Queues the binary/base64 file in an in-memory/IndexedDB `pendingUploads` map and inserts its `/img/products/...` path into `product.images`.
   - **Add Custom Path / URL:** Manual input for external URLs or custom `/img/...` paths.

4. **English Localization (`i18n.en`) Tab:**
   - Toggle/section for `i18n.en` matching `ProductLocalization`:
     - `title`, `badge`, `condition`, `warranty`, `shortDescription`, `description[]`, `features[]`, `specs[]`.
   - Helper button: **"Copy Swedish structure to EN"** (pre-fills arrays/spec labels so only text needs translating).
   - Automatic cleanup: omit empty `i18n.en` fields when saving so JSON stays clean and falls back to Swedish as `getLocalizedProduct` expects.

5. **Validation & Live Preview:**
   - Prevent saving a product with missing required fields (`slug`, `title`, `price`, `category`, `status`, `condition`, `warranty`, `shortDescription`, at least 1 image or fallback warning) or duplicate `slug`.
   - Include a lightweight **Card Preview** mimicking `ShopIndexView.astro` so title length, badge, discount price, and main photo can be checked before publishing.

---

### Step 6: Implement Persistence, GitHub API Publishing & Offline Fallback (`src/utils/githubPublish.ts`)

1. **Draft Persistence (`localStorage` + `IndexedDB`):**
   - Store edited `products` array in `localStorage` (`mkfix_admin_products_draft`) so edits survive page refreshes.
   - Store queued new image `Blob`/base64 payloads in `IndexedDB` (since `localStorage` has a ~5MB cap and product photos can exceed that).
2. **GitHub Fine-Grained PAT Setup (One-Time User Step):**
   - User creates a Fine-Grained PAT on GitHub scoped **only** to the `mkfix-malmo` repository with permission **Contents: Read and write**.
   - Entered once in the Admin "GitHub Settings" modal (never committed to code).
3. **Atomic Multi-File Commit via GitHub Git Data API:**
   When clicking **Publish to GitHub**:
   1. Validate all products (unique slugs, valid numbers, non-empty required fields).
   2. `GET /repos/{owner}/{repo}/git/ref/heads/{branch}` → get latest `commitSha`.
   3. `GET /repos/{owner}/{repo}/git/commits/{commitSha}` → get `baseTreeSha`.
   4. For each queued new image referenced by the updated `products` list:
      - `POST /repos/{owner}/{repo}/git/blobs` with `{ content: base64, encoding: "base64" }` → collect `{ path: "src/assets" + imgPath, mode: "100644", type: "blob", sha }`.
   5. Serialize the updated `products` array (`JSON.stringify(products, null, 2) + "\n"`) and `POST /repos/{owner}/{repo}/git/blobs` → add `src/data/products.json` to the tree entries.
   6. (Optional cleanup) If the user deleted a product and checked "Also delete unused images from repo", add `{ path, mode: "100644", type: "blob", sha: null }` for unreferenced images in `src/assets/img/products/`.
   7. `POST /repos/{owner}/{repo}/git/trees` with `{ base_tree: baseTreeSha, tree: [...] }` → get `newTreeSha`.
   8. `POST /repos/{owner}/{repo}/git/commits` with `{ message: "Update products via admin UI", tree: newTreeSha, parents: [commitSha] }`.
   9. `PATCH /repos/{owner}/{repo}/git/refs/heads/{branch}` with `{ sha: newCommitSha }`.
   10. Clear local draft & queued uploads, display commit link + GitHub Actions link (`https://github.com/{owner}/{repo}/actions`) so the user can watch the GitHub Pages rebuild finish.
4. **Offline / Manual Export Fallback:**
   - Provide **Download `products.json`** and **Copy `products.json`** buttons, plus a download button for any queued new images, so edits can still be committed manually with `git` if desired.

---

### Step 7: Verification & Testing Checklist

1. **Build & Regression Check (after Step 1 & 2):**
   - Run `npm run build` and verify all existing `/produkter/` and `/en/produkter/` pages build with identical output and images.
   - Verify `dist/sitemap-index.xml` / `dist/sitemap.xml` does **not** include `/admin/`.
   - Verify `dist/admin/produkter/index.html` contains `<meta name="robots" content="noindex, nofollow">` and contains **no** plaintext password or GitHub token.
2. **Auth & Security Check (after Step 3):**
   - Wrong password shows error and keeps admin UI hidden.
   - Correct password unlocks the UI and persists for the session until "Lock" is clicked.
   - Inspect built JS in `dist/` to confirm only the salted hash is present.
3. **CRUD & Image Workflow Check (after Step 5 & 6):**
   - **Add** a new product with custom slug, price, specs, features, `i18n.en`, and uploaded image(s) → publish → wait for `.github/workflows/deploy.yml` → verify new `/produkter/<slug>/` and `/en/produkter/<slug>/` pages are live.
   - **Edit** an existing product (price, status, reorder images, update description) → publish → verify changes appear on `/produkter/` and product detail page.
   - **Delete** a test product → publish → verify route is removed on rebuild.
   - **Offline fallback:** Edit a product without a PAT, refresh page (draft persists), export `products.json`, and discard draft.

---

## 3. Summary of Files to Create / Modify

| File | Action | Purpose |
| --- | --- | --- |
| `src/data/products.json` | Create | Canonical JSON storage for all products (extracted from `products.ts`) |
| `src/data/products.ts` | Modify | Import `products.json`, keep types & `resolveProductImage` / helpers unchanged |
| `src/i18n/config.ts` | Modify | Add `/admin` to `EXCLUDED_PREFIXES` |
| `astro.config.mjs` | Modify | Exclude `/admin` from sitemap generation |
| `.github/workflows/deploy.yml` | Modify | Pass `PUBLIC_ADMIN_PW_SALT` and `PUBLIC_ADMIN_PW_HASH` build vars |
| `scripts/hash-admin-password.mjs` | Create | Local helper to generate salted password hash |
| `src/utils/adminAuth.ts` | Create | Web Crypto PBKDF2/SHA-256 verification + optional AES-GCM PAT encryption |
| `src/utils/githubPublish.ts` | Create | GitHub Git Data API multi-file atomic commit client + export helpers |
| `src/views/ProductAdminView.astro` | Create | Password gate + product list, CRUD editor, image picker/uploader, EN editor |
| `src/pages/admin/produkter.astro` | Create | Route wrapper for `/admin/produkter/` (`noindex, nofollow`) |
