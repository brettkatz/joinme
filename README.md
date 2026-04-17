# JoinMe

Spontaneous plans. Real friends. One tap.

A mobile-first social app where you post plans your friends can join with a single tap. Not an events platform — a lightweight social layer for the plans you and your friends are actually making.

**This build runs entirely in the browser with an in-memory store.** No backend, no database, no auth service. You're automatically logged in as Brett, and the store is seeded with realistic friends (Nadav, Omer, Maya, Jordan, etc.), a handful of upcoming plans including a friends-of-friends plan, and past plans with real reviews.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you'll land on the feed as Brett Katz with everything already populated.

## What to try

- **Feed** — see plans from friends (Nadav's comedy show tonight, Omer's basketball tomorrow, etc.) plus a purple-labeled friends-of-friends plan ("Pottery night" via Nadav)
- **Tap Join** — you'll see optimistic updates, toasts, and the attendee count update live
- **+ Create** — post a new plan; it immediately lands in the feed and notifies all your friends
- **Friends** — one pending friend request (Samantha Lee) waiting for you to accept; try the search and the invite link
- **Profile** — your upcoming plans, the past ones you hosted or attended, and review history
- **Notifications** — friend request, plan updates, and a review prompt all pre-seeded
- **Settings → Demo** — switch into one of your friends' accounts to see the app from their side

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS with a warm coral design system
- DM Sans from Google Fonts
- React Context–based in-memory store (`lib/store.tsx`)

## Folder structure

```
app/
  (app)/              # All authenticated routes, wrapped with BottomNav
    feed/             # Main feed with filter tabs and create FAB
    create/           # Post a new plan
    plan/[id]/        # Plan detail + post-event reviews
    friends/          # Manage your social graph
    profile/          # Your profile (upcoming / past / reviews tabs)
    profile/[username]/  # Another user's profile
    notifications/    # In-app notifications
    settings/         # Edit profile + user switcher
  invite/[username]/  # Public invite landing
  page.tsx            # Redirects to /feed
  layout.tsx          # Root layout with StoreProvider + ToastProvider

components/
  ui/                 # Button, Input, Avatar, Modal, Toast, Tabs, Icon, Badge, Skeleton
  plan/               # PlanCard, PlanDetail, CreatePlanForm, EmojiPicker, JoinButton, ...
  review/             # ReviewForm, ReviewCard, StarRating, PhotoUpload
  social/             # FriendCard, FriendRequestCard, UserSearchResult, FoFLabel
  layout/             # Header, BottomNav, FilterTabs
  notifications/      # NotificationItem

lib/
  store.tsx           # In-memory store — seed data + context provider + actions
  types.ts            # Typescript types for every entity
  utils.ts            # Dates, avatar colors, validation helpers
```

## How the store works

Everything lives in a single `useState<StoreState>` inside `StoreProvider`. The provider hangs a rich API off React context: selectors like `getFeedPlans()`, `getFriendIds()`, `getPlanWithDetails()`, and actions like `createPlan()`, `joinPlan()`, `sendFriendRequest()`. Because every page is a client component under the provider, mutations trigger re-renders everywhere automatically — no cache invalidation, no router refreshes.

Photos uploaded to reviews are kept as blob URLs (`URL.createObjectURL`). They disappear on a hard refresh, which is fine for a demo. Seed review photos use `picsum.photos` so they survive reloads.

## What's intentionally missing

- No persistence — refresh the page and you're back to the seed
- No real signup/login — Brett is you, and you can swap personas from Settings
- No push notifications, chat, map integration, or payments
- No desktop-optimized layout (mobile-first, centered on larger screens)
