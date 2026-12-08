# PlacePath — Futuristic 3D Placement Ecosystem

An interactive SaaS landing page for **PlacePath**, an intelligent campus placement ecosystem connecting students, placement coordinators, companies, and institutional analytics across 13 unified modules.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 with custom Midnight Navy (`#05091F`) & Neon/Violet design tokens
- **3D Scene:** Three.js + `@react-three/fiber` + `@react-three/drei` (100% procedural primitives, instanced meshes, dynamic SSR-safe loading, WebGL fallback)
- **Motion:** Framer Motion (reveals, hover, modals, floating cards) + GSAP (`useGSAP` + `ScrollTrigger` for the 7-step timeline)
- **Icons:** Lucide React

## Setup & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Folder Structure

```text
src/
  app/
    page.tsx              # Main landing page
    layout.tsx            # Fonts, SEO/OG metadata, skip-to-content link
    globals.css           # Design tokens & glassmorphism utilities
    icon.svg              # PlacePath favicon
    opengraph-image.tsx   # Dynamic Open Graph / Twitter card image
    privacy/page.tsx      # Draft privacy policy
    terms/page.tsx        # Draft terms & conditions
    contact/page.tsx      # Draft contact page
  components/
    navigation/           # Navbar, CommandPalette (Cmd/Ctrl+K), DemoModal, PreviewModal
    hero/                 # Hero copy, CTAs, and 3D campus wrapper
    campus-3d/            # Procedural R3F scene, Canvas wrapper, SVG WebGL fallback
    floating-cards/       # 5 illustrative floating glass cards
    pathai/               # Accessible floating PathAI chatbox
    features/             # 6 Feature Cards
    process/              # 7-step GSAP ScrollTrigger timeline
    ecosystem/            # 3 Ecosystem cards, 13-module Constellation, Final CTA
    footer/               # Footer links
    ui/                   # Button, GlassCard, PlacePathLogo
  hooks/
    useReducedMotion.ts
    useWebGLSupport.ts
  lib/
    demo-data.ts          # All synthetic demo data & 13 modules
    pathai/               # ChatProvider interface & MockPathAIProvider
    utils.ts
  types/
    placepath.ts
```

## Editing Demo Data

All synthetic/illustrative figures, navigation menus, 13 module descriptions, floating card metrics, sample alerts, and dashboard previews live in `src/lib/demo-data.ts`. Edit that single file to update copy or replace illustrative figures with live data.

## Plugging a Real LLM into PathAI

PathAI is decoupled behind `ChatProvider` in `src/lib/pathai/types.ts` and currently uses `MockPathAIProvider` (`src/lib/pathai/mock-provider.ts`).

To connect a live LLM without exposing API keys in client code:

1. Create a server-side Next.js Route Handler at `src/app/api/pathai/route.ts`:
   - Read your API key from a server-only environment variable such as `GEMINI_API_KEY` or `OPENAI_API_KEY` in `.env.local` (never prefix it with `NEXT_PUBLIC_`).
   - Validate the incoming `{ message, history }` payload and forward it to your LLM SDK on the server.
2. Add a `ServerRouteProvider` in `src/lib/pathai/` implementing `ChatProvider` that `POST`s to `/api/pathai`.
3. Update `getPathAIProvider()` in `src/lib/pathai/index.ts` to return `new ServerRouteProvider()` when `NEXT_PUBLIC_PATHAI_LIVE === "true"`.
