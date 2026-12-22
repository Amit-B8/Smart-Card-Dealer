# Build log

## December 21, 2026 — UI polish

- Created `feature/ui-polish` from `main` at `76e3a72`, after fetching and
  confirming that local and remote main matched.
- Removed the team subtitle from the header and the large preview banner.
  Project and team information remains in the repository documentation.
- Kept a short, subtle preview notice on Host and Join. Multiplayer and the
  physical dealer remain disconnected; the form logic and feedback are unchanged.
- Refined the palette with forest green, emerald, warm gold, cream, and dark
  text. Updated button hover/focus styles, theme color, and favicon colors.
- Tightened homepage typography and spacing while retaining the existing
  components, layout, card graphic, responsive stacking, and 48px controls.
- Production build and TypeScript checks passed under Node 22.23.4. Existing
  temporary Edge checks passed for navigation, Back/Forward, direct links,
  refreshes, validation, preview messages, resets, skip navigation, and focus.
  Checked all screens at 320, 390, 640, 641, 768, 900, and 1440 CSS pixels and
  reviewed desktop and mobile screenshots. Form border contrast remains above
  3:1; no browser errors, app API requests, or localStorage writes occurred.
- No new features, dependencies, or animations. No push, merge, or deployment.

## December 21, 2026 — Frontend hosting audit

- Audited the existing screens and structure on the clean `main` branch. Kept
  the UI and demo scope; no unused imports or debugging logs needed removal.
- Fixed two contrast issues: form borders now exceed 3:1 against white (3.06:1,
  previously 2.69:1), and the Host card uses a gold keyboard focus outline that
  contrasts with its green background.
- Pinned Node 22.23.4 in `frontend/.node-version`. Cloudflare Pages does not
  select Node from `package.json`'s `engines` field. Documented Pages settings in
  the README: root `frontend`, build `npm run build`, output `dist`.
- A clean `npm ci` and `npm run build` passed using Node 22.23.4. npm reported
  zero vulnerabilities. The dependency lockfile did not change.
- Checked the production build with local Vite preview and installed Microsoft
  Edge: Home/Host/Join, direct links, refresh on all three screens, Back/Forward,
  input validation, preview feedback, resets, focus, and skip navigation passed.
  All screens fit 320, 390, 768, and 1440 CSS pixel widths. Reviewed desktop and
  mobile screenshots. No browser errors, app API requests, or localStorage writes
  occurred. Checks reused temporary ignored tooling; no test dependencies added.
- Source and production artifact review found no secrets, local machine paths,
  or development-only URLs. Output contains only HTML, CSS, JavaScript, and the
  favicon; no source maps or development client. Demo labels remain explicit.
- Ready to host as a static frontend preview. No Cloudflare build or deployment
  was performed. Actual phones, other browser engines, and the hosted URL still
  need a quick check after hosting. No push or merge was performed.

## December 21, 2026 — Frontend foundation

### Reference and scope

Read all 12 pages of `Team13_Full_Project_Proposal (2).pdf`, dated December 17,
2026, before implementation. The proposal is the requirements reference; the
older [project plan](../doc/PROJECT_PLAN.md) is a draft and includes superseded
technology options. The PDF was supplied outside the repository and is not
checked in. Future contributors will need a copy for its full acceptance tests.

This milestone follows the requested React + TypeScript + Vite stack. Keep the
app simple and build it gradually. No push or deployment was performed.

### Completed and working

- Added the frontend in `frontend/`, with a dependency lockfile and strict
  TypeScript checks. Existing planning material was preserved.
- Added a responsive home page with Host Game and Join Game links, planned game
  modes, and a CSS card/table illustration.
- Added hash navigation (`#home`, `#host`, `#join`) with browser Back/Forward and
  direct-link support, without a routing library.
- Added a host preview for a player name and 2–4 players, including the host.
- Added a join preview for a player name and a game code. Code length/format is
  not a server contract yet; the preview only requires a nonblank value.
- Added clear preview labels, basic input validation, keyboard focus handling,
  a skip link, and status messages for screen readers.

### What is still a preview

Host and join forms only show local preview feedback. They do not create or join
sessions, issue codes, connect players, or control a dealer. Inputs live in React
memory and reset on leaving the screen or refreshing. There is no localStorage
use. Roadmap descriptions are future behavior, not implemented features.

Blackjack, Crazy Eights, custom dealing logic, seat calibration, game dashboards,
scoring, history, authentication, backend, WebSockets, SQLite, and ESP32
integration are not implemented.

### Decisions to carry forward

- The eventual Node.js + TypeScript server runs locally on a laptop and owns
  shared game state. WebSockets deliver multiplayer updates; SQLite stores game
  data and group history. localStorage is only for individual preferences.
- The proposal specifies private player views. The future server must filter
  hidden hands rather than sending every hand to every browser.
- Players manually shuffle and enter card identities. Camera recognition and
  automatic shuffling are outside the initial scope.
- Future dealing must distinguish requested commands from confirmed exits,
  suppress duplicates, and pause safely on faults or disconnections.
- Backend and hardware code can be added alongside `frontend/` later. Avoid
  inventing that architecture in this first frontend milestone.

### Validation

- `npm run build` passed, including `npm run check` (TypeScript).
- `git diff --check` passed.
- Local Vite page returned HTTP 200.
- Automated checks in installed Microsoft Edge passed: required/nonblank fields,
  supported player counts, preview feedback, stale feedback clearing, field
  resets, direct links, refresh, Back/Forward, heading focus, and skip navigation.
- Checked all three screens for horizontal overflow at 320, 390, 768, and 1440
  CSS pixels. Reviewed desktop home and mobile home/host screenshots.
- No browser console errors, app API requests, or localStorage writes occurred.
  Vite's development live-reload connection is tooling, not game multiplayer.
- Browser tooling/screenshots are temporary ignored files in `.tmp-tools/`, not
  app dependencies or a committed test suite. Real phones and other browser
  engines have not yet been tested.

### One small next step

Add a clearly labeled, frontend-only lobby preview showing 2–4 empty seats. Keep
it disconnected until a real session API is designed.
