# slmt-active-anganwadi-react-native-code

Frontend repository of **Active Anganwadi**: a multilingual (Marathi / English / Hindi) job portal and YouTube video library.
This one repo contains both the **User website** and the **Admin panel (CMS)**, kept in separate folders.

## 0. Golden Rule: this repo is VIEW ONLY

The frontend only **shows** what the backend sends and **sends** what the user types. The backend is the brain.

| Frontend DOES | Frontend DOES NOT |
|---|---|
| Show pages exactly as per final Figma | Validate input (no email / password / file / date rules) |
| Send form data to the API as typed | Check roles or permissions (backend decides what the user can see or do) |
| Show the data, status and messages the API returns | Hold credentials, secrets, API keys, OAuth secrets or default passwords |
| Show field errors returned by the API under each field | Decide business rules (duplicate apply, job expired, publish rules, status flow) |
| Keep only view state (open / closed, selected tab, loading) | Calculate counts, statuses or dashboard numbers |

**How it works in practice**
1. **Validation:** the user submits a form, the frontend sends it as it is, the backend validates and returns `422` with `errors: { field: "message" }`. The frontend prints each message under its field. Messages come from the backend in the selected language.
2. **Credentials / login:** the frontend never stores a password or secret. Login goes to the backend, which sets the session in an **HTTP-only cookie** (the frontend cannot read it). Google / Facebook login is a redirect to the backend; the secrets stay in the backend.
3. **Permissions:** after login the frontend calls `GET /api/auth/me` (users) or `GET /api/admin/me` (admin). The backend returns the user, role and **menu / allowed actions**. The frontend only renders that list. A hidden button is for looks only, the backend always blocks unauthorised calls.
4. **Status and rules:** buttons like Publish, Close, Apply are shown from flags the API sends (`canApply`, `canPublish`, `isExpired`). The frontend does not work them out.
5. **Config:** nothing sensitive in `.env`. Only the API URL and public ids (like the GA id).

If you are about to write an `if` that decides a business rule or a regex that validates input in this repo, stop: it belongs in the backend.

> Backend repo: `slmt-active-anganwadi-api-code`

---

## 1. Tech Stack

| Area | Choice |
|---|---|
| Framework | React (Vite) |
| Routing | React Router (language prefix `/mr`, `/en`, `/hi`) |
| i18n | i18next (Marathi, English, Hindi) |
| API calls | Axios (one shared client, `withCredentials: true`) |
| Mock data | MSW (Mock Service Worker) |
| Auth | Session via HTTP-only cookie set by backend (no token handling in JS) |
| Analytics | Google Analytics 4 (with cookie consent) |
| Hosting | Vercel |

---

## 2. Folder Structure

User website and Admin panel have **completely separate folders**. Nothing from `admin/` is used in `user/` and the other way round.

```
slmt-active-anganwadi-react-native-code/
├── public/
│   ├── fonts/                     # Devanagari fonts
│   ├── robots.txt
│   └── favicon.ico
│
├── src/
│   ├── main.jsx                   # App entry
│   ├── App.jsx                    # Providers + router
│   │
│   ├── routes/
│   │   ├── index.jsx              # Joins user and admin routes
│   │   ├── userRoutes.jsx         # /{lang}/...
│   │   └── adminRoutes.jsx        # /admin/...
│   │
│   │ ┌───────────────────────── USER WEBSITE ─────────────────────────┐
│   ├── user/
│   │   ├── layouts/
│   │   │   └── UserLayout.jsx             # Header + Footer
│   │   ├── components/                    # View only: Header, Footer, JobCard, VideoCard,
│   │   │                                  # LanguageSelector, NotificationBell
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Jobs/                      # JobsList, JobDetail
│   │   │   ├── Videos/                    # VideosList, VideoDetail
│   │   │   ├── Auth/                      # Login, Register, ForgotPassword, ResetPassword,
│   │   │   │                              # OAuthCallback, CompleteProfile
│   │   │   ├── Account/                   # Profile, SavedJobs, MyApplications,
│   │   │   │                              # Notifications, JobAlerts
│   │   │   ├── Apply/                     # Apply form (resume upload)
│   │   │   └── Static/                    # About, PrivacyPolicy, DataDeletion, NotFound
│   │   └── services/                      # API calls ONLY (no logic)
│   │       ├── auth.api.js
│   │       ├── jobs.api.js
│   │       ├── videos.api.js
│   │       ├── applications.api.js
│   │       ├── profile.api.js
│   │       └── notifications.api.js
│   │ └─────────────────────────────────────────────────────────────────┘
│   │
│   │ ┌─────────────────────── ADMIN PANEL (CMS) ───────────────────────┐
│   ├── admin/
│   │   ├── layouts/
│   │   │   └── AdminLayout.jsx            # Sidebar (menu comes from API) + Topbar
│   │   ├── components/                    # View only: DataTable, StatusBadge, LanguageTabs,
│   │   │                                  # ConfirmDialog, Sidebar, Topbar
│   │   ├── pages/
│   │   │   ├── Login/
│   │   │   ├── Dashboard/                 # shows numbers returned by API
│   │   │   ├── Jobs/                      # JobsList, JobForm (language tabs), JobReview
│   │   │   ├── Videos/                    # VideosList, VideoForm
│   │   │   ├── Applications/              # list, detail
│   │   │   ├── Categories/                # job categories, video categories
│   │   │   ├── Locations/
│   │   │   ├── Notifications/
│   │   │   ├── Users/                     # registered users
│   │   │   ├── AdminUsers/                # admin users and roles
│   │   │   └── ActivityLog/
│   │   └── services/                      # API calls ONLY (no logic)
│   │       ├── adminAuth.api.js
│   │       ├── adminJobs.api.js
│   │       ├── adminVideos.api.js
│   │       ├── adminApplications.api.js
│   │       ├── adminMaster.api.js         # categories + locations
│   │       ├── adminNotifications.api.js
│   │       ├── adminUsers.api.js
│   │       └── adminDashboard.api.js
│   │ └─────────────────────────────────────────────────────────────────┘
│   │
│   ├── shared/                    # Neutral view helpers used by BOTH (no business logic)
│   │   ├── components/            # Button, Input, Modal, Loader, Pagination, Toast,
│   │   │                          # FieldError (prints the error text received from API)
│   │   ├── hooks/                 # useApi (loading / data / error state), useLanguage
│   │   ├── context/               # SessionContext (stores what /me returned), LanguageContext
│   │   └── api/
│   │       └── axiosClient.js     # base URL, cookies, language header, 401 -> go to login
│   │
│   ├── i18n/                      # Static screen labels only (buttons, headings)
│   │   ├── index.js
│   │   └── locales/
│   │       ├── mr.json
│   │       ├── en.json
│   │       └── hi.json
│   ├── styles/
│   │   ├── tokens.css             # colours, typography, spacing from final Figma
│   │   └── global.css
│   ├── assets/                    # images, icons (from Figma)
│   └── mocks/                     # MSW: fake API responses in the same shape as the backend
│       ├── browser.js             # (including 422 field errors and /me menu)
│       └── handlers/
│
├── .env.example
├── .eslintrc.cjs
├── .prettierrc
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

**Rules for the folders**
- `user/` and `admin/` never import from each other. Common view helpers go in `shared/`.
- `services/` files only call the API and return the response. No validation, no `if` on roles, no data changes.
- `shared/` and `components/` have no business rules. A component receives data and shows it.
- Every page has its own folder: `PageName/PageName.jsx`, `PageName.css`, `index.js`.
- No hard-coded sentences. Screen labels use i18n keys; messages, errors and content come from the API already translated.
- A lint rule blocks imports of `zod`, `yup`, `joi` and `validator` in this repo.

---

## 3. Routes

**User website** (all under `/{lang}` where lang is `mr`, `en` or `hi`)

| Route | Page |
|---|---|
| `/` | Home |
| `/jobs`, `/jobs/:id` | Jobs list, Job detail |
| `/jobs/:id/apply` | Apply flow |
| `/videos`, `/videos/:id` | Video library, Video detail |
| `/login`, `/register` | Login, Register |
| `/forgot-password`, `/reset-password` | Password reset |
| `/auth/callback`, `/auth/complete-profile` | Google / Facebook login |
| `/account/profile` | Profile and Connected Accounts |
| `/account/saved-jobs` | Saved Jobs |
| `/account/applications` | My Applications |
| `/account/notifications`, `/account/job-alerts` | Notifications, Job Alerts |
| `/about`, `/privacy-policy`, `/data-deletion` | Static pages |

**Admin panel** (no language prefix)

`/admin/login`, `/admin/dashboard`, `/admin/jobs`, `/admin/jobs/create`, `/admin/jobs/:id/edit`, `/admin/jobs/:id/review`, `/admin/videos`, `/admin/videos/create`, `/admin/videos/:id/edit`, `/admin/applications`, `/admin/applications/:id`, `/admin/job-categories`, `/admin/video-categories`, `/admin/locations`, `/admin/notifications`, `/admin/users`, `/admin/users/:id`, `/admin/admin-users`, `/admin/activity-log`

---

## 4. Getting Started

**Requirements:** Node.js 20+, npm 10+

```bash
# 1. Clone
git clone <repo-url> slmt-active-anganwadi-react-native-code
cd slmt-active-anganwadi-react-native-code

# 2. Install
npm install

# 3. Environment
cp .env.example .env        # then edit values

# 4. Run
npm run dev                 # http://localhost:5173
```

### Environment variables (`.env.example`)

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_USE_MOCK=true                 # true = MSW fake responses, false = real backend API
VITE_DEFAULT_LANG=mr
VITE_GA_MEASUREMENT_ID=            # public GA4 id (leave empty in dev)
VITE_SITE_URL=http://localhost:5173
```

Only public values are allowed here. No secrets, keys, passwords or tokens. Google / Facebook secrets live only in the backend.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint check |
| `npm run format` | Prettier format |

---

## 5. How we build a page (UI + functional)

Figma is final. Every page task means: **UI exactly as per final Figma, then connect it with the API so it works end to end.**

1. Build the UI from Figma with `VITE_USE_MOCK=true`. Mock responses follow the Swagger contract of the backend repo, including error responses (`422` field errors, `401`, `403`).
2. Page only calls its `services/` file and shows the result: data, loading state, error text.
3. When the backend API task is done, set `VITE_USE_MOCK=false`, connect, and test the real flow.
4. Check the page in Marathi, English and Hindi, and on mobile and desktop.
5. Raise a PR to `dev`. A reviewer (not the author) approves and merges.

**PR checklist (extra for view-only rule):** no validation code, no role checks, no secrets, no business `if`, error text comes from the API.

---

## 6. Git Workflow

- Branches: `main` (production), `dev` (integration), feature branches from `dev`.
- Branch name: `feature/<task-id>-<short-name>`, for example `feature/T-014-jobs-list`.
- Commit message: `T-014: add jobs list page with filters`.
- PR checklist: matches final Figma, works with API, view-only rule followed, 3 languages checked, responsive, lint passes, no console errors.
- Never commit `.env` or credentials.

---

## 7. Deployment

- Hosted on **Vercel**. `main` deploys to production, `dev` to preview.
- Set the same variables from `.env.example` in the Vercel dashboard (`VITE_USE_MOCK=false` in production). Frontend and API should be on the same site (or use a shared parent domain) so the HTTP-only cookie works.
- Add `vercel.json` rewrite so all routes serve `index.html` (single page app).

---

## 8. Related documents

- Task sheet: `Active_Anganwadi_Task_Sheet_DevReady.xlsx`
- Backend repo: `slmt-active-anganwadi-api-code` (API contract, database schema, OAuth setup)