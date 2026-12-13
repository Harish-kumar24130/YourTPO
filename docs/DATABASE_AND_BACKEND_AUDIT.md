# YourTPO Database & Backend Architecture Audit

**Audit Date**: 2026-12-13  
**Current State**: Client-side `localStorage` persistence (`js/services/storage.js`)  
**Target Architecture (PRD v1.1)**: Node.js / Express API + Supabase (Postgres, Auth, Storage, RLS)

---

## 1. Current Persistence Assessment
- **Verified**: Student profile, drives, bookmarks, queries, college registrations, and audit log persist across page refreshes via `localStorage` (`yourtpo_v1_*` namespace) with JSON shape validation and `Reset Demo Data` recovery.
- **Limitation**: `localStorage` is per-browser and per-device; it cannot enforce multi-user data sharing, Google OAuth domain gating, or server-side multi-college tenant isolation.

## 2. Target Database Schema (`supabase/schema.sql`)
- Implemented full SQL DDL for all 12 PRD tables: `colleges`, `college_documents`, `users`, `companies`, `drives`, `roles`, `rounds`, `selections`, `experiences`, `queries`, `bookmarks`, and `audit_log`.
- **Integrity & Duplicate Prevention**:
  - `UNIQUE` constraints on `colleges.email_domain`, `companies.name`, `rounds(drive_id, order_no)`, `selections(role_id, user_id)`, and `bookmarks(user_id, drive_id)` prevent duplicate records.
  - `CHECK` constraints enforce `cgpa BETWEEN 0 AND 10`, `backlogs >= 0`, `cardinality(eligible_branches) > 0`, and valid enum statuses.
- **Query Performance Indexes**:
  - `idx_drives_college_deadline` on `(college_id, status, deadline)` for <2s mobile drive listing.
  - `idx_queries_college_status` and `idx_audit_college_time` for TPO admin dashboards.

## 3. Recommended Express Backend API Contract
| Endpoint | Auth & Role | Purpose |
| :--- | :--- | :--- |
| `GET /api/drives` | Authenticated (`college_id` from JWT) | Paginated drives with roles & eligibility |
| `POST /api/drives` | `tpo_admin` / `college_admin` | Create verified drive + `audit_log` entry |
| `PATCH /api/drives/:id` | `tpo_admin` / `college_admin` | Edit live drive, mark `is_updated`, log change |
| `POST /api/drives/bulk-csv` | `tpo_admin` | Server-side CSV validation & transactional insert |
| `POST /api/drives/:id/queries` | `student` | Submit drive query (rate-limited) |
| `PATCH /api/queries/:id` | `tpo_admin` | Reply & mark resolved |
| `POST /api/colleges/register` | Public (rate-limited) | Register college + send institutional email OTP |
| `PATCH /api/admin/colleges/:id` | `super_admin` | Approve/reject pending college |

## 4. Environment Separation & Backup Strategy
- **Environments**: Maintain separate Supabase projects (`yourtpo-dev` and `yourtpo-prod`) configured via `.env` (never committed; see `.env.example`).
- **Connection Pooling**: Use Supabase Supavisor transaction pooler (`port 6543`) for Express/serverless queries.
- **Backups**: Enable Supabase Daily Automated Backups + Point-in-Time Recovery (PITR) before launching NIT Hamirpur production season.
