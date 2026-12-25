# Small Pikin

**Every memory deserves its own world.**

Small Pikin is a platform for creating personalized, immersive digital experiences for birthdays, anniversaries, love stories, graduations, family memories and other meaningful moments.

## Product areas

- Marketing website
- Creator dashboard
- Experience creation flow
- Experience editor (planned)
- Immersive 3D viewer (planned)
- Shareable links and QR codes (planned)

## Stack

- Next.js App Router + TypeScript
- React
- Three.js / React Three Fiber
- GSAP
- Supabase (planned for authentication, database and media storage)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current implementation status

The repository currently contains the responsive marketing homepage, a starter dashboard and the first step of the experience creation flow. These screens are a frontend foundation; authentication, persistence, media upload, publishing, QR generation and the full 3D viewer are not connected yet.

## Product principles

- Mobile-first and accessible
- Private by default for unpublished experiences
- Creator-owned content with explicit sharing controls
- 3D experiences should degrade gracefully on lower-powered devices
- Never autoplay audio without a clear user action
