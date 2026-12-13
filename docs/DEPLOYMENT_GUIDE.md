# YourTPO Deployment Readiness Guide

**Target Repository**: `https://github.com/Harish-kumar24130/YourTPO`  
**Current Deliverable**: Zero-build static frontend (`index.html`, `css/`, `js/`) + Supabase SQL schema (`supabase/`)

---

## 1. Recommended Hosting Architecture
| Layer | Provider | Why |
| :--- | :--- | :--- |
| **Frontend** | **Vercel** or **Netlify** | Instant static CDN hosting, automatic HTTPS, zero build step needed (`Publish directory: .`) |
| **Database & Auth** | **Supabase** (Postgres + Auth + Storage) | Native Row-Level Security (`RLS`) for multi-college tenant isolation + Google OAuth domain gating |
| **Backend API (Next Step)** | **Render** or **Railway** (Node.js/Express) | Handles rate-limited OTPs, bulk CSV transactional imports, and email notifications |

---

## 2. Deployment Checklist
- [x] Zero-build frontend runs cleanly over HTTP (`index.html` + relative paths `css/`, `js/`).
- [x] `.gitignore` excludes `.env*`, `node_modules/`, `dist/`, and test logs.
- [x] `.env.example` documents all required frontend and server-only variables.
- [x] `robots.txt` prevents indexing of `/api/`, `/admin/`, and `/supabase/`.
- [x] Strict Content Security Policy (`CSP`) and `strict-origin-when-cross-origin` referrer policy configured.
- [ ] **Manual Step 1**: Create `yourtpo-prod` Supabase project and run `supabase/schema.sql`, followed by `supabase/seed_nith.sql`.
- [ ] **Manual Step 2**: Configure Google OAuth in Supabase Auth and restrict sign-ups / domain checks to verified institutional domains (e.g., `nith.ac.in`).
- [ ] **Manual Step 3**: Deploy Node.js/Express API (`CORS_ORIGIN` set to your Vercel/Netlify domain) with `SUPABASE_SERVICE_ROLE_KEY` stored strictly in server environment variables.
- [ ] **Manual Step 4**: Connect `Harish-kumar24130/YourTPO` to Vercel or Netlify (Framework Preset: `Other`, Build Command: none, Output Directory: `.`).
- [ ] **Manual Step 5**: Enable Supabase Daily Automated Backups + Point-in-Time Recovery (PITR) before campus placement season.
