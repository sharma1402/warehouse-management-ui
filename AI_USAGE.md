# AI usage and verification

## Tools used

Two AI assistants were used during this take-home:

- **OpenAI ChatGPT** — original application build: planning, code review/debugging, test authoring,
  troubleshooting and documentation preparation.
- **Claude Code (Anthropic)** — delivery and deployment phase: rebuilding the local Python environment,
  adding production deployment configuration (gunicorn, WhiteNoise, PostgreSQL via `dj-database-url`),
  authoring the Railway `Procfile` and the Vercel/Render deploy config, updating the README and
  deployment documentation, and verifying the live hosted deployment.

The developer is responsible for the submitted code and must be able to explain and maintain it.

## Tasks supported

- Breaking the assessment into implementation and delivery steps.
- Reviewing frontend/backend code and discussing role-based access, API behaviour and validation.
- Drafting Playwright end-to-end scenarios for authentication, role restrictions and warehouse operations.
- Debugging a role-test timing issue by waiting for login completion before navigating to a protected route.
- Debugging the unload test's dropdown selection by locating the unique test pallet option and selecting its actual option value.
- Preparing the README, design and AI-usage documentation required by the assessment.
- Diagnosing a copied virtual environment that had been built on another machine/Python version, and
  rebuilding it locally so the API runs.
- Adding free-tier deployment support: gunicorn, WhiteNoise static serving, `DATABASE_URL`/PostgreSQL
  with automatic SQLite fallback, host allowed-hosts handling, the Railway `Procfile`, and the Vercel
  SPA-rewrite config.
- Deploying the API to Railway (with managed PostgreSQL) and the UI to Vercel, and documenting the
  hosted setup across both repositories.

## Verification performed

- The frontend production build completed successfully during local development.
- The full local Playwright suite was run and reported **8 passing tests**.
- A backend role-permission verification script reported **12/12 expected status checks passed** after configuring the test client to use an allowed local host.
- Backend checks covered location reads for all roles, dashboard access for Admin/Auditor versus Technician, and load/unload endpoint access for Admin/Technician versus Auditor.
- The backend script intentionally sent empty payloads for Admin/Technician operation requests; those 400 responses show requests reached endpoint validation, not successful operations. A separate Playwright scenario exercised a Technician load and unload.
- Local demo credentials were checked through Django's authentication/password verification flow. These are not hosted demo credentials.
- The hosted deployment was verified live: the API `/health/` endpoint returns 200, an unauthenticated
  `/api/locations/` request correctly returns 401, and a hosted `POST /api/auth/login/` with the demo
  admin account returns 200 — confirming `migrate` and `seed_demo` ran against the hosted PostgreSQL.
- The deployed Vercel UI bundle was confirmed to be built against the hosted API base URL, and the API's
  CORS preflight returns the Vercel origin in `Access-Control-Allow-Origin`.

## Corrections made during verification

- Role-based Playwright tests initially navigated before login completed. They were corrected to wait until the browser left the login route.
- The unload test initially relied on a fragile dropdown selection. It was corrected to find the unique pallet option, read its actual location value and select that value.
- The first backend permission verification attempt was blocked because Django rejected the test client's default `testserver` host. The client was configured to use an allowed local host and the checks were rerun successfully.

## Remaining uncertainty and responsibility

The hosted deployment has been verified live (health, authentication and demo login against the hosted
PostgreSQL). Free-tier limitations remain: the Railway API may cold-start after idle, and the trial
credit / free tiers should be monitored across the 14-day window. Re-run the build and Playwright suite
against the exact commit submitted and update the results if they differ. Review this document against
the final repository state. AI output can be incomplete or incorrect; the developer is responsible for
confirming accuracy and being able to explain the architecture, implementation, design choices and test
results.
