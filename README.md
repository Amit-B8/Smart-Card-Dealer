# Smart Card Dealer

Automated Card Dealer and Interactive Game Management System for the University
of Iowa Senior Design project, Team 13, Señor Design.

We are building a physical card dealer and a phone-friendly web app for 2–4
players. Planned modes are Blackjack, Crazy Eights, and custom dealing, with
turn tracking, scoring, seat calibration, game history, and dealer status.

## Current status

The first frontend milestone is working: a responsive home page and Host Game /
Join Game setup previews. The forms only show preview feedback. There is no
backend, multiplayer, game logic, saved game state, or hardware connection yet.

## Run locally

Use Node.js 22.23.4 (pinned in `frontend/.node-version`) and npm for consistent
local and hosted builds. The app uses React, TypeScript, Vite, and plain CSS with
CSS variables.

From the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open the Local URL printed by Vite, normally `http://localhost:5173`.
Stop the server with Ctrl+C. No environment variables or external services are
required.

To try the layout on a phone on the same trusted Wi-Fi network, run
`npm run dev -- --host 0.0.0.0` and open Vite's printed Network URL on the phone.
The laptop firewall may need to allow access. This only serves the frontend;
the phones do not share a game session.

## Check and test

Run these from `frontend/`:

```sh
npm run check
npm run build
npm run preview
```

`build` also runs the TypeScript check. `preview` serves the built app locally,
normally at `http://localhost:4173`; it does not deploy anything.

Try this quick walkthrough:

1. Open Home and select **Host Game**. Enter a name, choose 2–4 players, and
   select **Preview setup**. Confirm the message says no session was created.
2. Select **Join Game**, enter a name and any nonblank example code, and select
   **Preview join**. Confirm the message says no session was joined.
3. Try blank fields, the Home/Host/Join links, browser Back/Forward, a refresh,
   keyboard navigation, and a narrow browser window. Form details reset when
   leaving a screen or refreshing.

## Cloudflare Pages build settings

When hosting this frontend, use these Pages settings:

| Setting | Value |
| --- | --- |
| Framework preset | React (Vite) |
| Root directory | `frontend` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `22.23.4`, from `frontend/.node-version` |

The output directory is relative to the frontend root (`frontend/dist` in the
repository). Pages installs dependencies before running the build; keep
`package-lock.json` checked in. No application environment variables or secrets
are needed. If a Pages `NODE_VERSION` override exists, remove it or match the
version file.

Navigation uses URL fragments (`/#host`, `/#join`), so refreshing these screens
requests the same `index.html`; no routing configuration or server is needed.
Publish only the generated `dist` directory, not the repository or Vite dev
server. The hosted site remains a frontend preview with no multiplayer.

These settings follow Cloudflare's [build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
and [Node version override](https://developers.cloudflare.com/pages/configuration/build-image/#override-default-versions)
documentation. No push or deployment was performed during the audit.

## Repository structure

```text
frontend/
  src/App.tsx                 Shared layout and hash navigation
  src/pages/Home.tsx          Home page
  src/pages/SessionPreview.tsx Host and join previews
  src/styles.css              Responsive styles and CSS variables
doc/PROJECT_PLAN.md            Original draft plan
docs/BUILD_LOG.md              Completed work, decisions, checks, next step
```

## Architecture direction

The final server will run locally on a laptop using Node.js and TypeScript,
WebSockets for player updates, and SQLite for game data and group history.
The server will own shared state and send private player views. ESP32 hardware
integration comes later. localStorage is reserved for individual browser
preferences, not shared game state.

## Documentation

- [Build log](docs/BUILD_LOG.md): current progress, validation, and decisions for
  future sessions.
- [Original project plan](doc/PROJECT_PLAN.md): early planning context. The final
  proposal dated December 17, 2026 supersedes its open technology options and
  provisional requirements. The supplied PDF is not stored in this repository.
