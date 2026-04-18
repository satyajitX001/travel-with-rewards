# Travel Rewards Backend Modular Blueprint

This document aligns backend implementation with the React Native frontend modules.

## 1) Layered Architecture

### Mobile App Layer (already scaffolded)

- `Home`: discovery, check-ins, rewards, social feed
- `Map`: nearby places, progress, heatmap signals
- `Upload`: media proof + verification status
- `Leaderboard`: segmented rankings
- `Profile`: user stats, badges, gallery

### API Layer (future backend)

Use a modular monolith first, then split services when scale requires it.

- `Auth Module`
- `Location Module`
- `CheckIn Module`
- `Verification Module`
- `Rewards Module`
- `Leaderboard Module`
- `Social Module`
- `Challenge Module`
- `Notification Module`

Recommended initial stack:

- Node.js + TypeScript + Fastify (or NestJS)
- PostgreSQL for transactional data
- Redis for leaderboards, caching, rate-limits, idempotency keys
- Object storage (S3-compatible) for photos/videos
- Queue (BullMQ/SQS) for async media verification jobs

### Processing Layer (verification + AI)

Verification pipeline per upload:

1. Validate auth token and signed upload URL usage.
2. Read media metadata: EXIF GPS, capture timestamp, device info.
3. Geofence check: user location vs place radius.
4. Time check: upload time vs capture time window.
5. Landmark classifier or embedding similarity (optional ML).
6. Anti-abuse checks: duplicate media hash, impossible travel speed, replay patterns.
7. Emit final decision (`approved` / `rejected` / `manual_review`) and reason codes.
8. On approved: trigger points, badge computation, leaderboard update.

### Data Layer (PostgreSQL + storage)

Core entities:

- `users`
- `places`
- `visits`
- `media_uploads`
- `verification_results`
- `reward_transactions`
- `badges`
- `user_badges`
- `leaderboard_snapshots`
- `follows`
- `post_likes`
- `comments`
- `challenges`
- `challenge_participation`

## 2) Domain Modules and API Contracts

### Auth Module

- `POST /v1/auth/signup`
- `POST /v1/auth/login`
- `POST /v1/auth/refresh`
- `GET /v1/users/me`

### Location Module

- `GET /v1/places/nearby?lat=&lng=&radius=`
- `GET /v1/places/:id`
- `GET /v1/places/:id/posts`

### CheckIn Module

- `POST /v1/checkins/start`
  - input: `placeId`, client GPS, device time
  - output: `checkInSessionId`, upload policy
- `POST /v1/checkins/:sessionId/submit`
  - input: media asset id
  - output: pending verification state

### Verification Module

- `GET /v1/verification/:sessionId`
  - output: status and check breakdown (`gps`, `timestamp`, `visual`, `antiFraud`)

### Rewards Module

- `GET /v1/rewards/summary`
- `GET /v1/rewards/transactions`
- `GET /v1/badges`

### Leaderboard Module

- `GET /v1/leaderboard?scope=city|country|global&period=weekly|all_time`

### Social Module

- `POST /v1/posts/:id/like`
- `POST /v1/posts/:id/comment`
- `POST /v1/users/:id/follow`
- `GET /v1/feed`

### Challenge Module

- `GET /v1/challenges/active`
- `POST /v1/challenges/:id/join`
- `GET /v1/challenges/:id/progress`

## 3) PostgreSQL Schema Draft (modular)

```sql
create table users (
  id uuid primary key,
  email text unique not null,
  username text unique not null,
  password_hash text not null,
  city text,
  country text,
  total_points int not null default 0,
  created_at timestamptz not null default now()
);

create table places (
  id uuid primary key,
  name text not null,
  city text not null,
  country text not null,
  category text not null,
  lat numeric(9,6) not null,
  lng numeric(9,6) not null,
  radius_meters int not null default 120,
  is_rare boolean not null default false,
  base_reward int not null default 50,
  created_at timestamptz not null default now()
);

create table visits (
  id uuid primary key,
  user_id uuid not null references users(id),
  place_id uuid not null references places(id),
  checkin_session_id uuid unique not null,
  status text not null check (status in ('pending','approved','rejected','manual_review')),
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

create table media_uploads (
  id uuid primary key,
  visit_id uuid not null references visits(id),
  storage_key text not null,
  media_type text not null check (media_type in ('photo','video')),
  exif_lat numeric(9,6),
  exif_lng numeric(9,6),
  captured_at timestamptz,
  sha256 text,
  created_at timestamptz not null default now()
);

create table verification_results (
  id uuid primary key,
  visit_id uuid not null references visits(id),
  gps_pass boolean not null,
  timestamp_pass boolean not null,
  visual_pass boolean not null,
  anti_fraud_pass boolean not null,
  quality_score numeric(4,3),
  reason_codes text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table reward_transactions (
  id uuid primary key,
  user_id uuid not null references users(id),
  visit_id uuid references visits(id),
  points int not null,
  reason text not null,
  created_at timestamptz not null default now()
);
```

## 4) Cross-Cutting Concerns

- Idempotency on check-in submit endpoint.
- Rate-limits for upload/check-in endpoints.
- Signed URL upload flow, never direct backend binary relay.
- Audit log for reward and verification decisions.
- Event bus topics:
  - `visit.approved`
  - `badge.unlocked`
  - `leaderboard.updated`
  - `challenge.progressed`

## 5) Suggested Delivery Sequence

1. Auth + Users + Places read APIs.
2. Check-in session creation + upload to storage + async verification worker.
3. Rewards transaction logic + badge unlock rules.
4. Leaderboards (Redis sorted sets + periodic PostgreSQL snapshots).
5. Social feed and challenge progression.
6. Fraud hardening and model-driven visual verification.

## 6) Frontend/Backend Contract Notes

- Return clear rejection reason codes (`GPS_MISMATCH`, `STALE_CAPTURE`, `LOW_VISUAL_CONFIDENCE`, `DUPLICATE_MEDIA_HASH`).
- Include `nextBestAction` in failed verification response for better UX.
- Keep response DTOs versioned (`/v1`) to avoid breaking mobile releases.
