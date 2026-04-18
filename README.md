# Travel Rewards App (React Native)

A mobile-first travel app prototype that rewards verified real-world visits.

## Frontend stack

- React Native + Expo + TypeScript
- React Navigation bottom tabs
- Modular domain-style structure (`screens`, `components`, `services`, `store`, `utils`, `types`)

## Implemented product slices

- Smart check-ins with mock GPS + media + timestamp + visual checks
- Media proof upload flow with verification checklist
- Gamified points, rare-location bonuses, badge unlocking
- Local / country / global leaderboard views
- Interactive map screen scaffold with explored vs unexplored summary
- Social feed cards with like/upvote
- Profile stats, badges, and gallery

## Run locally

```bash
cd travel-rewards-app
npm install
npm run start
```

## Project structure

```txt
travel-rewards-app/
  src/
    components/
    data/
    navigation/
    screens/
    services/
    store/
    theme/
    types/
    utils/
  docs/
    backend-modular-blueprint.md
```

Use the backend blueprint in `docs/backend-modular-blueprint.md` while implementing services.
