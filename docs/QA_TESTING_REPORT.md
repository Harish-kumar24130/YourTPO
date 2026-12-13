# YourTPO QA & Testing Report

**Test Date**: 2026-12-13  
**Environment**: Local Python HTTP Server (`http://127.0.0.1:8096`), Chromium Browser, Python 3.13.5

---

## 1. Automated Asset & Repo Hygiene Checks (`tests/verify_assets.py`)
| Test Name | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- |
| Local Asset Integrity | All local `<script>` / `<link>` paths in `index.html` exist on disk | All 15 local assets verified on disk | **PASS** |
| Secret File Check | No `.env`, `.env.local`, `.env.production` in working tree | 0 forbidden env files found | **PASS** |

---

## 2. Service Unit Tests (`tests/unit_tests.html` — 9/9 Passed)
| Test Name | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- |
| Eligibility: exact match | `eligible: true` when branch, CGPA, backlogs pass | `eligible === true` | **PASS** |
| Eligibility: low CGPA | `eligible: false` with exact cutoffs (`8.50` vs `8.24`) | Exact reason returned | **PASS** |
| Eligibility: branch + backlogs | `eligible: false` listing both mismatches | Both reasons returned | **PASS** |
| Multi-role drive (TI) | `1 of 2` roles eligible for `CSE` | `eligibleCount === 1, totalRoles === 2` | **PASS** |
| CSV Parser: `SAMPLE_CSV` | 2 valid drives + 1 error on row 4 | 2 valid, 1 error on row 4 | **PASS** |
| CSV Parser: >500 rows cap | Reject batch exceeding 500 data rows | Rejected with error | **PASS** |
| ICS Export | Valid `VCALENDAR` / `VEVENT` with escaped commas | Valid escaped ICS output | **PASS** |
| `sanitizeUrl` | Allow `https://`, block `javascript:` and `data:` | Blocked URIs return `#` | **PASS** |
| `storage.load` shape guard | Return fallback on corrupted JSON type mismatch | Returned fallback array | **PASS** |

---

## 3. End-to-End Browser & Persistence Verification
| Test Name | Expected Result | Actual Result | Status | Issue & Fix |
| :--- | :--- | :--- | :--- | :--- |
| App Mount & Render | 7 drives render with 0 console errors | Initially failed with TDZ `ReferenceError: Cannot access 'profileModalOpen' before initialization` | **PASS** (after fix) | Moved `useEffect` in `js/app.js` after `useState(false)` |
| CGPA Persistence Across Reload | Edit CGPA to `7.95`, reload page, `CSE • 7.95` persists | Persisted across full reload; `Reset Demo Data` restored `8.24` | **PASS** | — |
| Core Student/Admin/College Flows | Tested in Phase 3 (`http://127.0.0.1:8092`) | All 5 flows passed with 0 console errors | **PASS** | — |
| Responsive Viewports (375–1920px) | Tested in Phase 4 (`http://127.0.0.1:8093`) | All 6 viewports passed with 0 horizontal overflow | **PASS** | Fixed 375px drawer & attachment wrap |
