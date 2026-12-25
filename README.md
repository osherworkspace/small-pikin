# Small Pikin

**Every memory deserves its own world.**

Small Pikin is a platform for creating personalized, immersive digital experiences for birthdays, anniversaries, love stories, graduations, family memories and other meaningful moments.

## Routes

- `/` — public marketing homepage
- `/dashboard` — creator dashboard starter
- `/create` — first step of the experience creation flow
- `/s/demo` — interactive 3D gallery sample
- `/s/[slug]` — shareable experience route foundation

## Stack

- Next.js App Router + TypeScript
- React 19
- Three.js + React Three Fiber + Drei
- GSAP (planned for timeline-driven experience transitions)
- Supabase (planned for authentication, database and media storage)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current implementation status

The first foundation includes a responsive marketing homepage, a starter creator dashboard, an occasion selection form and an interactive 3D gallery preview. The current create flow is not yet persisted; the 3D gallery uses sample frames and placeholder content.

Not connected yet: authentication, database persistence, media uploads, real creator editing, publishing, QR generation, privacy controls and production storage.

## Product principles

- Mobile-first and accessible
- Private by default for unpublished experiences
- Creator-owned content with explicit sharing controls
- 3D experiences should degrade gracefully on lower-powered devices
- Never autoplay audio without a clear user action
