# NOVARISE — Rise Beyond Code

Multilingual (EN / FR / AR + RTL) agency portfolio with a fixed full-screen background and a password-protected `/admin` content dashboard. Fully static — no backend, no CDN requests, works offline and on GitHub Pages.

## Preview locally

```powershell
python -m http.server 8080
```

Then open:

- Site: <http://localhost:8080/>
- Admin: <http://localhost:8080/admin/> (demo password: `Novarise2026!`)

> Serve over HTTP rather than double-clicking `index.html` so that `/admin/` links and `localStorage` share one origin.

## Features

- **Fixed full-screen background** (`position: fixed; inset: 0`) that stays still while sections scroll above it, with a dark glass overlay that deepens on scroll.
- **Instant EN / FR / AR switcher** with full RTL layout and Arabic fonts (Cairo / Tajawal) for Arabic, Space Grotesk / Inter for EN/FR.
- **Dynamic sections**: hero, floating metrics bar, services, filterable portfolio (`All / Web Apps / E-Commerce / UI/UX / SaaS`), 4-step process, testimonials slider, contact/estimator form, footer with social links.
- **Admin dashboard** at `admin/index.html`: login gate + Add / Edit / Delete for services, projects and testimonials, plus leads inbox, password/settings and JSON export/import/reset. Changes save to `localStorage` (`novarise_cms_v2`) and appear on the public site in all three languages.

## Deploy to GitHub Pages

All asset paths are relative and `.nojekyll` is included, so the folder works both at `https://<username>.github.io/<repo>/` and at a custom domain.

### Option A — Upload in the browser (no Git needed)

1. Create a new public (or private with Pro) repository on GitHub named e.g. `novarise`.
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then **Save**.
4. In the repo, click **Add file → Upload files**, select **all files inside `novarise/`** (including `index.html`, `admin/`, `assets/`, `.nojekyll`), and commit.
5. Wait ~1 minute; your site is at `https://<username>.github.io/novarise/` and admin at `https://<username>.github.io/novarise/admin/`.

### Option B — Git CLI

```bash
cd path/to/novarise
git init
git add .
git commit -m "Deploy Novarise site and admin"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

Then enable **Settings → Pages → Source: Deploy from a branch → main / (root)**.

## Deploy to Render

`server.py` is a zero-dependency Python static server that reads `PORT` from the environment and serves `index.html`, `admin/index.html`, and `assets/`. A `render.yaml` Blueprint is included.

**Render settings (Web Service → Python):**

- Root Directory: leave blank (repo root, where `server.py` lives)
- Build Command: `pip install -r requirements.txt`
- Start Command: `python server.py`
- Health Check Path: `/`

Or use **New + → Blueprint** and select the repo containing `render.yaml` — the settings above are applied automatically.

> If Render reports `can't open file '/opt/render/project/src/server.py'`, the repository root is `novarise/` and `server.py` / `render.yaml` were not committed. Commit those files at the repo root (not inside a nested `novarise/` folder), or set **Root Directory** to the folder that contains `server.py`.

## Important note about the admin

The admin login and CMS use client-side `localStorage` — ideal for a demo/portfolio, but **not secure for production** (anyone can inspect or clear browser storage, and the password lives in `assets/js/content.js`). For a real private CMS, connect the admin to a proper backend with server-side authentication and a database, and send the contact form to a real email/API endpoint.
