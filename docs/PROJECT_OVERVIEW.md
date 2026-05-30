# Serin Realtime Landing Page

## What this project is
This project is a Next.js App Router landing page for Serin AI that demonstrates a realtime, collaborative experience. It blends standard marketing sections with live presence, shared activity, realtime reactions, and a shared AI core state so multiple visitors see updates instantly.

The experience is built with:
- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Liveblocks (presence + shared storage)

## High-level architecture
The app runs entirely on the client and connects to Liveblocks using a public key. There is no custom server or API route in this repo. Liveblocks provides the realtime layer for presence and shared storage.

Key layers:
- UI components: marketing sections, realtime panels, shared cursor overlay
- Hooks: presence, activity feed, reactions, section engagement, cursor tracking
- Liveblocks room: presence + storage are synced across all connected users

## Realtime features
### Shared AI core
- A single shared score value that all users can increment
- The orb glow intensity is derived from the shared score

### Presence and cursors
- Each user publishes presence data that includes cursor position, color, display name, and last active time
- Other users see lightweight cursor indicators and labels

### Activity feed
- Shared list of recent activity entries, capped to the last 50 items
- Each entry includes message, kind, timestamp, and actor name
- A TTL filter removes items older than 2 minutes

### Reactions dock
- Shared reaction events broadcast to all users
- Each reaction triggers a floating emoji with the actor name

### Collective attention
- Shared counters track section clicks across the room

## Liveblocks integration details
The Liveblocks client is configured in `src/lib/liveblocks.ts`. This file defines the room context, presence type, and storage schema.

### Presence payload
Presence is published by each client using Liveblocks presence updates. The structure is:

- `cursor`: `{ x: number, y: number } | null`
- `color`: string
- `name`: string
- `lastActive`: number (timestamp)

This presence data is broadcast to all connected users. It is used to render cursors and online labels.

### Storage schema
The shared Liveblocks storage is defined in `src/types/storage.ts` and initialized in `createInitialStorage()`.

Shared storage includes:
- `intelligence`: LiveObject `{ score: number }`
- `reactions`: LiveObject `Record<ReactionKey, number>`
- `sectionClicks`: LiveObject `Record<SectionKey, number>`
- `activityFeed`: LiveList of LiveObject `ActivityItem`

### What data is sent and received
Liveblocks replicates storage and presence data across all connected clients. Each client both sends and receives changes.

#### Presence updates (cursor + metadata)
Sent by each client when:
- The pointer moves
- The pointer leaves the page
- The page is hidden

Received by all other clients and used to:
- Render cursors
- Show labels for other users
- Count online users

#### Storage updates
Storage updates are sent when users trigger actions. All updates are immediately broadcast to other connected clients.

Actions and their updates:
1) Boost AI core
   - Updates `intelligence.score` by +1
   - Adds an `activityFeed` entry: `message: "boosted the AI core"`

2) Send reaction
   - Updates `reactions[reactionKey]` by +1
   - Adds an `activityFeed` entry: `message: "reacted with <emoji>"`
   - The activity feed item triggers the floating emoji animation on every client

3) Section interactions
   - Updates `sectionClicks[sectionKey]` by +1
   - Adds an `activityFeed` entry: `message: "clicked Pricing"` or similar

4) Activity feed entry creation
   - Adds a LiveObject to `activityFeed`
   - Each entry includes: `id`, `message`, `timestamp`, `kind`, `actor`
   - Items older than 2 minutes are pruned from the UI and removed from the list on new writes

### How the reaction effect propagates
1) User clicks an emoji button.
2) `addActivity()` inserts a reaction entry into `activityFeed` with the actor name.
3) All clients receive the new activity entry and render the floating emoji + actor label.

Because the effect is driven by shared activity items, it is guaranteed to appear for all users in the same room.

## Where things live
- Liveblocks client and context: `src/lib/liveblocks.ts`
- Room provider: `src/app/providers/LiveblocksProvider.tsx`
- Shared storage types: `src/types/storage.ts`
- Presence types: `src/types/presence.ts`
- Activity types: `src/types/activity.ts`
- Realtime hooks: `src/hooks/`
- UI components: `src/components/`
- App shell: `app/layout.tsx`, `app/page.tsx`

## Hooks in src
`src/hooks` contains small, focused hooks that wrap Liveblocks and UI behavior:

- `useActivityFeed.ts`
   - Reads the shared activity list from Liveblocks storage
   - Normalizes messages, applies a 2-minute TTL filter, and exposes `addActivity()`
   - Used by components to log and display user actions

- `useReactions.ts`
   - Reads shared reaction counts from Liveblocks storage
   - Provides a rate-limited `sendReaction()` action
   - Used by the reactions dock to prevent spam and broadcast events

- `usePresence.ts`
   - Reads `useSelf()` and `useOthers()` from Liveblocks
   - Computes online user count and exposes presence data to the UI
   - Used by the presence bar and cursor layer

- `useCursor.ts`
   - Tracks pointer movement and writes cursor positions to presence
   - Throttles updates with `requestAnimationFrame`
   - Clears cursor on blur/leave/visibility change

- `useSectionEngagement.ts`
   - Reads shared section click counters
   - Exposes `increment()` to update collective engagement
   - Used by nav and sections to record clicks

## Environment variables
- `NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY`: required to connect to Liveblocks

## Running locally
- Install dependencies
- Add your Liveblocks public key to `.env.local`
- Run `npm run dev`

## Notes and extensions
If you need authentication, access control, or server-side validation, add a Next.js route handler and generate Liveblocks tokens with a secret key. The current project uses only the public key and is suitable for demo and prototype usage.
