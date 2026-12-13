# YourTPO Security Audit Report

**Audit Date**: 2026-12-13  
**Scope**: Existing client-side YourTPO codebase + Multi-College Tenant Isolation Architecture  
**Git Secrets Check**: Verified `git log` and working tree contain zero `.env` files, API keys, service-role keys, or private credentials. Added `.gitignore` and `.env.example`.

---

## Severity Summary

### CRITICAL
1. **Client-Side-Only Authentication & Role Switching**
   - **Finding**: User role (`student`, `tpo_admin`, `super_admin`) is currently controlled via a client-side dropdown in `js/app.js` without server-side authentication or session tokens.
   - **Risk**: Any user can elevate privileges in the browser to publish/edit/archive drives or approve colleges.
   - **Remediation (Backend Required)**: Enforce Google OAuth via Supabase Auth restricted to verified college email domains (`@nith.ac.in`, etc.), store roles in `public.users`, and enforce all authorization server-side via Postgres Row-Level Security (RLS) and Express middleware.

2. **Missing Server-Side Multi-College Tenant Isolation**
   - **Finding**: `collegeId` (`'nith'`) is currently a client-side property with no database-level isolation.
   - **Risk**: In a multi-college deployment, an administrator or student from College A could read or mutate College B's drives, queries, or private verification documents.
   - **Remediation (Backend Required)**: Every college-scoped table (`drives`, `roles`, `rounds`, `queries`, `experiences`, `bookmarks`, `audit_log`) must carry `college_id` with RLS policies checking `college_id = current_user_college_id()`. Private verification documents (`college_documents`) must reside in a private Supabase Storage bucket readable only by `super_admin`.

### HIGH
3. **Student Privacy Protection (CGPA & Opt-In Consent)**
   - **Finding**: Currently `student.cgpa` and `student.backlogs` live only in the user's own `localStorage` (safe locally). When migrated to a shared database, exposing `users.cgpa` or `selections` without consent would violate NFR Privacy.
   - **Remediation**: Restrict `users.cgpa` and `users.backlogs` via column/view-level RLS so only the owning student (`auth.uid() = id`) can read them, and expose `selections` / `linkedin_url` only when `opted_in = true`.

4. **Missing Server-Side Rate Limiting & OTP Brute-Force Protection**
   - **Finding**: College OTP verification (`MultiCollegeView.js`) and drive query/experience forms are currently simulated client-side.
   - **Remediation**: Implement backend rate limiting (e.g., `express-rate-limit` on `/api/colleges/otp`, `/api/queries`, `/api/experiences`) and short-lived hashed OTPs (5–10 min TTL, max 5 attempts).

### MEDIUM
5. **External URL Scheme & XSS Hardening**
   - **Status**: **Fixed in Phase 2 & Phase 5**.
   - **Fix Applied**: Added `sanitizeUrl()` in `js/services/formatters.js` to allow only `http:` and `https:` URLs for company websites, application links, and LinkedIn profiles, blocking `javascript:` or `data:` URIs.
   - **Additional Hardening**: Added Content Security Policy (`CSP`) and `strict-origin-when-cross-origin` referrer meta tags in `index.html`.

6. **CSV Bulk Upload & `localStorage` Input Bounds**
   - **Status**: **Fixed in Phase 5**.
   - **Fix Applied**: Enforced a `1 MB` file size limit and `500`-row cap in `csvParser.js` / `AdminPanel.js`, and added shape validation in `storage.js` so malformed `localStorage` JSON cannot crash the UI.

### LOW
7. **Third-Party CDN Script Dependency (`unpkg.com`)**
   - **Finding**: `react`, `react-dom`, and `htm` are loaded from `unpkg.com`.
   - **Remediation**: For production deployment, self-host vendor bundles or migrate to a Vite build pipeline with `npm audit` and pinned lockfile hashes.

---

## Multi-College Postgres RLS Blueprint (For Phase 6 Implementation)
```sql
-- Helper: fetch authenticated user's college_id and role
-- Enforce tenant isolation on drives:
CREATE POLICY "Students read own college drives"
ON public.drives FOR SELECT
USING (
  college_id = (SELECT college_id FROM public.users WHERE id = auth.uid())
);

-- Enforce TPO Admin write isolation:
CREATE POLICY "TPO admins manage own college drives"
ON public.drives FOR ALL
USING (
  college_id = (SELECT college_id FROM public.users WHERE id = auth.uid())
  AND (SELECT role FROM public.users WHERE id = auth.uid()) IN ('tpo_admin', 'college_admin')
);
```
