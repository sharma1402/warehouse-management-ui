# Warehouse Management System — UI

Responsive React + TypeScript frontend for a 5×5 warehouse, backed by a Django REST Framework API.

## Repositories and hosted demo

Replace these placeholders after creating the repositories and deploying:

- UI repository: **[ADD PUBLIC UI GITHUB URL]**
- API repository: **[ADD PUBLIC API GITHUB URL]**
- Hosted UI: **[ADD HTTPS UI URL]**
- Hosted API: **[ADD HTTPS API URL]**
- Browser login: **[ADD HOSTED LOGIN URL]**
- API setup guide: link to the committed `README.md` in the public API repository.

## Features

- 5×5 grid: A1 is the transfer point; the other 24 positions are storage locations.
- Free and occupied locations are distinguished with colour and non-colour indicators.
- Selecting an occupied location displays pallet details.
- Admin and Technician can load/unload pallets.
- All authenticated roles can view locations and shuttle status.
- Admin and Auditor can view current occupancy and seven-day dashboard history.
- Admin can manage users.
- Role restrictions are enforced by the API as well as reflected in the UI.
- Active clients refresh warehouse state so other-session changes appear within five seconds under normal local/network conditions.

## Supported runtimes

Developed and locally checked with Node.js 24.19.0 and npm 11.17.0. Use a compatible current Node.js release.

## Local setup

Start the API first using the API repository's README. From this repository root:

```powershell
npm install
```

Create an uncommitted `.env` file:

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Start the frontend:

```powershell
npm start
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The development server should honour runner-supplied `HOST` and `PORT`.

## Environment variables

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | API base URL used by this Vite frontend; local example `http://127.0.0.1:8000/api` |
| `API_BASE_URL` | API base URL that may be supplied by the evaluation runner; map it to the Vite variable if required |
| `REACT_APP_API_BASE_URL` | Compatibility variable supplied by the runner; this Vite app uses its Vite configuration |
| `UI_BASE_URL` / `BASE_URL` | Playwright target URL; local example `http://localhost:5173` |
| `HOST` / `PORT` | Development server bind host and port |
| `PLAYWRIGHT_JSON_OUTPUT_FILE` | Full JSON report path; default configured path is `test-results/results.json` |
| `EVAL_ADMIN_USERNAME` / `EVAL_ADMIN_PASSWORD` | Admin E2E credentials |
| `EVAL_AUDITOR_USERNAME` / `EVAL_AUDITOR_PASSWORD` | Auditor E2E credentials |
| `EVAL_TECHNICIAN_USERNAME` / `EVAL_TECHNICIAN_PASSWORD` | Technician E2E credentials |

The seeded demo usernames are `demo_admin`, `demo_auditor` and `demo_technician`. Set the six `EVAL_*` values in the shell for local tests or use the values supplied by the assessment runner. Never commit passwords, API secrets or `.env` files. Hosted passwords must not appear in documentation or test logs.

## Tests and build

With both the UI and API running:

```powershell
npm test
```

The Playwright suite uses Chromium and exercises the running application; Playwright does not start a competing server using `webServer`. The reporter writes a full JSON report to `test-results/results.json` unless `PLAYWRIGHT_JSON_OUTPUT_FILE` specifies another path.

**Local result recorded during development: 8 Playwright tests passed.** Scenarios include login form, unauthenticated redirect, valid admin login, invalid login feedback, role restrictions for user management, technician load/unload, and auditor operation-control visibility. Re-run against the final commit and update this result if it changes.

Production build:

```powershell
npm run build
```

## Known limitations

- Shuttle operations update application state immediately. Physical hardware, movement animation and battery simulation are not implemented.
- Seven-day history is reproducible illustrative sample data, not actual historical measurements. See [DESIGN.md](./DESIGN.md).
- Local evaluation uses SQLite on the API side; hosted deployment must use persistent relational storage, not ephemeral filesystem storage.
- Free hosting may sleep or have cold starts. Add provider-specific limitations after deployment.
- Record any other incomplete feature or known defect discovered during final verification here.

## Documentation

- [Design decisions](./DESIGN.md)
- [AI usage and verification](./AI_USAGE.md)
- Link the API repository's committed `README.md` here before submission.
