# InteractUp — Living 3D Spatial Campus

An organic, sunlit, character-driven 3D web experience representing the **InteractUp** community, its 13 official initiatives, campus hubs, and real RBAC backend server. Built with React, Vite, Three.js, React Three Fiber, Drei, GSAP, and a zero-native-dependency Node.js API server.

## Run Locally (Frontend + Backend)

```bash
npm install

# Terminal 1 — Start real RBAC API server on http://localhost:4000
npm run server

# Terminal 2 — Connect Vite frontend & launch
# Create .env with: VITE_API_BASE_URL=http://localhost:4000
npm run dev
```

To bootstrap your first Admin account safely (never hardcoded):

```powershell
$env:ADMIN_EMAIL="you@example.com"; $env:ADMIN_PASSWORD="StrongPassword123"; npm run server
```

## Official External URLs

Paste verified `interactup.in` WhatsApp and Google Form application links into [src/config/externalLinks.json](src/config/externalLinks.json). Fields stay empty until real URLs are provided—zero links are fabricated.

## Custom Blender GLB / LOD Pipeline

Drop Blender-exported `.glb` files into `public/models/` and mount them via `<GlbWithFallback />` (`src/components/spatial/ModelAssetLoader.jsx`), which provides distance-based Three.js `<Detailed>` LOD switching and graceful fallback to procedural architecture.

## Architecture Summary

- **Interconnected 3D Campus (24 locations)** with dynamic lighting (`Morning`, `Golden`, `Evening`), animated stylized human characters, GSAP camera fly-throughs, Compass Minimap, Journey Rail, searchable Campus Atlas, Reduced Motion toggle, and WebGL error fallback.
- **Enterable 3D Studios:**
  - **Speaking & Debate Chamber** (`30s Extempore`, `1v1 Debate`, `Mock Press`, `Turncoat`, `Storytelling`) with real Web Audio API waveform-driven 3D acoustic slats & Web Speech API transcription.
  - **Streak Arena 3D** backed by an append-only server-verified ledger (`central_mint` / `challenge_capture`), official ranking tie-breakers, and L1–L5 Certificate Streak Ladder.
  - **Project Collaboration Workshop (3D Assembly Simulator)** assembling a timber pavilion piece-by-piece as milestones complete.
- **Real Backend Modules (`server/index.js`):**
  - Scrypt password hashing, HMAC-SHA256 tokens, RBAC (`member` / `chapter_lead` / `admin`)
  - Public exact-ID Certificate Verification, Streak Arena ledger, Archive, Opportunities, Events, Mentors (opted-in only), Resources, Announcements, Committee, Chapters, Impact Campaigns
  - **Member Portal & Appreciation Leaderboard**
  - **Admin CMS Console** (issue real unique Certificate IDs, mint/capture Arena blocks, publish platform records)
  - **Peer-to-Peer Skill Exchange**, **Campus Chapter Management Hub**, **Community Impact Tracker**, **Startup Launchpad**, **Campus Partnership Gateway**, **Personal Growth Passport**, **Find Your Circle**, and **LinkedIn Portfolio Builder**.
