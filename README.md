# Small Pikin

**Every memory deserves its own world.**

Small Pikin is a platform for creating personalized, immersive digital experiences for birthdays, anniversaries, love stories, graduations, family memories and other meaningful moments.

## Routes

- `/` — public marketing homepage
- `/dashboard` — creator dashboard with saved browser drafts
- `/create` — choose an occasion and start an experience, including a couples' love story
- `/create/editor` — add photos and captions, edit the title, preview and save a draft
- `/s/demo` — interactive 3D gallery sample
- `/s/[slug]` — shareable experience route foundation

## Stack

- Next.js App Router + TypeScript
- React 19
- Three.js + React Three Fiber + Drei
- GSAP (planned for timeline-driven experience transitions)
- Neon Postgres, Neon Auth (Better Auth) and private Neon Object Storage provisioned in the dedicated `small-pikin` project (`aws-eu-central-1`)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current implementation status

The marketing homepage and 3D gallery foundation are in place. The creator flow now supports:
- Choosing an occasion and naming the recipient
- Creating a draft in the browser
- Adding multiple memory moments
- Uploading image files up to 1.5 MB each
- Writing a caption for each moment
- Seeing a live story preview
- Saving and reopening drafts from the dashboard

**Storage limitation:** drafts and image data are stored in the current browser's local storage. They are not synced across devices and may be cleared if browser data is removed. This is an early creator workflow, not production cloud storage.

Not connected to the web app yet: account registration/login UI, server-side database integration, scalable media upload endpoints, public publishing, private share links, QR generation, payment/subscriptions and production privacy controls. The initial schema at `database/migrations/0001_initial_schema.sql` has been applied to the dedicated Neon database. Neon Auth email/password sign-in is enabled with email OTP verification required. The `small-pikin-media` object-storage bucket is private. App deployment and secret configuration are still required. The public share route remains a sample foundation until publishing is implemented.

## Product principles

- Mobile-first and accessible
- Private by default for unpublished experiences
- Creator-owned content with explicit sharing controls
- Couples can preserve a relationship date, invite a partner to contribute, and build a shared memory timeline
- Share links are revocable and default to view-only; collaboration requires an explicit invite
- 3D experiences should degrade gracefully on lower-powered devices
- Never autoplay audio without a clear user action
- Be clear when a draft is local-only versus securely stored and published
