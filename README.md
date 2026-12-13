# YourTPO

**YourTPO** is a centralized college placement and internship platform that gives students one verified place to explore companies visiting their campus, check branch and CGPA eligibility, review job roles, compensation packages, selection rounds, and read past placement records and senior experiences.

Initially launching with **NIT Hamirpur (`@nith.ac.in`)**, YourTPO is architected to support multiple verified colleges with strict tenant isolation.

---

## Features

- **Drives Ledger & Faceted Search**: Filter campus drives by Type (`Placement`, `Internship`, `Both`), Status (`Upcoming`, `Ongoing`, `Closed`), Branch, Bookmarked drives, and **"Only drives I am eligible for"**.
- **Live Eligibility Engine**: Evaluates Branch, Minimum CGPA, and Active Backlogs per role with human-readable reasons (e.g., `"Min CGPA 8.50, yours is 8.24"`).
- **Drive Detail Drawer**: Full roles & CTC/stipend breakdown table, OA platform/syllabus/negative marking, ordered selection rounds timeline, TPO update change log, past-year stats, student-contributed experiences, and an Issue/Query form.
- **Placement Calendar & `.ics` Export**: Dynamic month grid and chronological agenda of OAs, interviews, and deadlines with one-click `.ics` export for Google Calendar / Apple Calendar.
- **TPO Admin Panel**: Create, edit (with `"Updated"` stamp and change log), duplicate, and archive drives; CSV Bulk Upload with row-level validation (`<= 500` rows, `<= 1 MB`); Student Queries resolution dashboard; and Audit Log.
- **Multi-College Registry (Phase 2 Blueprint)**: Institutional `.ac.in` / `.edu.in` domain validation, OTP verification flow, and Super Admin approval queue.
- **Client Persistence**: State persists across browser refreshes via `localStorage` (`yourtpo_v1_*`) with a `Reset Demo Data` option in the student profile modal.

---

## Technology Stack

- **Frontend**: Zero-build React 18 + `htm` (UMD via unpkg), custom CSS Design System (`css/tokens.css`, `css/main.css`), Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`).
- **Database & RLS Blueprint**: Supabase Postgres schema + Row-Level Security policies (`supabase/schema.sql`, `supabase/seed_nith.sql`).
- **Local Serving & Testing**: Python 3 HTTP server (`python -m http.server`), Python asset/hygiene checker (`tests/verify_assets.py`), browser unit test suite (`tests/unit_tests.html`).

---

## Folder Structure

```text
YourTPO/
├── css/
│   ├── main.css                  # Component & responsive layout styles (375px–1920px)
│   └── tokens.css                # Design system tokens (Archival Paper, Pine, Terracotta)
├── docs/
│   ├── DATABASE_AND_BACKEND_AUDIT.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── QA_TESTING_REPORT.md
│   └── SECURITY_AUDIT.md
├── js/
│   ├── components/
│   │   ├── AdminPanel.js         # TPO drive CRUD, CSV bulk upload, queries, audit log
│   │   ├── CalendarView.js       # Dynamic month calendar, agenda, .ics export
│   │   ├── DriveDetailDrawer.js  # Roles, rounds, OA details, experiences, query form
│   │   ├── Icons.js              # Inline SVG icon set
│   │   └── MultiCollegeView.js   # Institutional onboarding & Super Admin approval
│   ├── data/
│   │   └── seed.js               # NIT Hamirpur seed data
│   ├── services/
│   │   ├── csvParser.js          # CSV parser & row-level validator
│   │   ├── eligibility.js        # Role & drive eligibility engine
│   │   ├── formatters.js         # Compensation, date formatters & sanitizeUrl
│   │   ├── icsExport.js          # RFC 5545 .ics generator
│   │   └── storage.js            # localStorage persistence adapter
│   └── app.js                    # Application shell, state & role switcher
├── supabase/
│   ├── schema.sql                # 12-table Postgres schema, indexes & multi-college RLS
│   └── seed_nith.sql             # Idempotent NIT Hamirpur seed SQL
├── tests/
│   ├── unit_tests.html           # 9 browser-executed service unit tests
│   └── verify_assets.py          # Asset & secret-file hygiene check
├── .env.example
├── .gitignore
├── favicon.svg
├── index.html
├── PROJECT_AUDIT_PROGRESS.md
├── README.md
└── robots.txt
```

---

## Local Development

### Prerequisites
- Python 3.x (or any static HTTP server) and a modern web browser.

### Run Locally
```bash
python -m http.server 8090
```
Then open `http://localhost:8090` in your browser.

---

## Testing

1. **Asset & Secret Hygiene Check**:
   ```bash
   python tests/verify_assets.py
   ```
2. **Service Unit Tests**:
   Start the local server (`python -m http.server 8090`) and open `http://localhost:8090/tests/unit_tests.html`.

---

## Environment Variables & Deployment

- Copy `.env.example` to `.env` (never commit `.env`) when wiring the Supabase + Node.js/Express backend.
- See [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) for Vercel/Netlify static deployment and Supabase Postgres + RLS setup instructions.
