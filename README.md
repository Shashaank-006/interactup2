# InteractUp — Living 3D Spatial Campus

An organic, sunlit, character-driven 3D web experience representing the **InteractUp** community, its 13 official initiatives, campus hubs, and core interactive tools. Built with React, Vite, Three.js, React Three Fiber, Drei, and GSAP.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` once the live InteractUp backend is available:

```env
VITE_API_BASE_URL=https://api.example.com
```

When unset, features backed by server-verified records (Streak Arena ownership ledger, exact-ID Certificate Verification, Live Experience Archive media, opportunities, and events) intentionally display honest pending/schema-preview states with zero fabricated data.

## Current Scope (Phase 1–3 + Wave 2)

- **Interconnected 3D Campus (24 locations):** Central Courtyard, openwork Entrance Gateway, all 13 InteractUp initiatives, and 9 platform/governance hubs connected by stone pathways, a winding stream, 4 timber bridges, stylized groves, and dynamic lighting (`Morning`, `Golden`, `Evening`).
- **Animated Stylized Characters:** Fictional ambient figures walking, talking, gesturing, presenting, and resting across campus.
- **Spatial Navigation & Accessibility:** Single persistent WebGL canvas, GSAP fly-through camera, Compass Minimap, Journey Rail, toggleable building signs, searchable Campus Atlas directory, Reduced Motion toggle, keyboard `Escape` handling, and WebGL error fallback.
- **Enterable 3D Studios & Preserved Core Tools:**
  - **30-Second Speaker Booth** (Fluency Studio) — real Web Audio API microphone-reactive 3D acoustic slats & Web Speech API transcription with genuinely measured metrics only.
  - **Streak Arena 3D** — orbital stepped island, official ranking criteria, L1–L5 Certificate Streak Ladder, and schema-preview ledger state.
  - **Public Certificate Verification** — exact unique Certificate ID lookup wired to `src/services/api/interactupClient.js`.
  - **Find Your Circle** — 3-question matcher that flies directly to recommended physical campus buildings.
  - **LinkedIn Portfolio Builder** — structured post formatter with copy-to-clipboard.
  - **Live Experience Archive** — all 5 preserved categories awaiting real media feed connection.
