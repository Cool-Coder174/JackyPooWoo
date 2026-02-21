# JackyPooWoo

Monorepo for the JackyPooWoo web and mobile apps.

## Structure

- `apps/web` — Next.js 14 website
- `apps/mobile` — Expo 51 mobile app
- `packages/ui` — Shared UI components (web + React Native)
- `packages/content` — Shared content & data (schedule, shoutouts, audit)

## Setup & Commands

```bash
pnpm i
pnpm dev          # starts web (localhost:3000) + mobile (Expo Go QR)
pnpm build        # production build for web; Expo export for mobile
pnpm typecheck    # runs tsc --noEmit across all packages
pnpm lint         # runs next lint on apps/web
```

## Re-running the Twitch Audit

```bash
cd packages/content
pnpm audit
# → writes packages/content/twitch.audit.json
```

If Twitch blocks the fetch, paste the page source into
`packages/content/twitch.about.html` and re-run — the script
falls back to the local file automatically.

## Editing the Schedule

The schedule page is driven by `packages/content/site.config.json`.

To add fixed time slots, populate the `structured` array:

```json
{
  "schedule": {
    "rawText": "Schedule varies — follow on Twitch or Discord for updates!",
    "structured": [
      { "day": "Monday",    "start": "19:00", "end": "22:00", "timezone": "America/New_York" },
      { "day": "Wednesday", "start": "20:00", "end": "23:00", "timezone": "America/New_York" }
    ]
  }
}
```

When `structured` is an empty array (`[]`), the page falls back to displaying the `rawText` string instead.

## Editing Shoutouts

Shoutouts live in `packages/content/shoutouts.json` — a plain JSON array:

```json
[
  { "name": "Example Streamer", "url": "https://www.twitch.tv/example", "note": "Amazing vibes!" },
  { "name": "Another Friend",   "url": "https://www.twitch.tv/friend" }
]
```

Each entry has `name` (required), `url` (required), and an optional `note`.
Add or remove entries and save; the page re-reads on the next build or dev reload.

## Adding Nav & Hero Images

Drop custom images at the following paths (SVG placeholders render automatically if any file is missing):

**Navigation stickers**

```
apps/web/public/nav/about.png
apps/web/public/nav/support.png
apps/web/public/nav/schedule.png
apps/web/public/nav/shoutout.png
apps/web/public/nav/shop.png
```

**Hero collage**

```
apps/web/public/hero/collage.png
```
