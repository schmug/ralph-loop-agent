# 🐰 Card Game Time Blocker

A minimal time blocking app with trading card game mechanics and animated task rabbit sprites. Built using the **Ralph Wiggum Technique** for continuous autonomy.

## Features

### 🎴 Card Game Mechanics
- **Played Card**: The current activity you're working on
- **Draw Pile**: Upcoming time blocks (can view and skip ahead)
- **Discard Pile**: Completed activities

### ⏰ Time Blocking
- Each card represents 1 hour of time
- **45 minutes** of focused work
- **15 minutes** of transition time
- Automatic progression between cards
- Visual progress tracking

### 🌟 Trading Card Rarity System
Each day's activities are generated with seed-based randomness, giving your time blocks different rarities:

| Rarity | Pull Rate | Special Effects |
|--------|-----------|-----------------|
| Common | 60% | Standard card |
| Uncommon | 25% | Green gradient |
| Rare | 8% | Blue gradient |
| Animated | 3% | Pulsing animation |
| Holofoil | 2% | Holographic shimmer |
| Shiny | 1% | Golden glow |
| Full Art | 0.5% | Full illustration |
| 3D | 0.25% | Depth effect |
| Textured | 0.15% | Pattern overlay |
| Rainbow | 0.08% | Rainbow animation |
| Ghost | 0.02% | Translucent, ultra rare! |

### 🐰 Task Rabbit Sprites
Animated rabbit sprites that change based on:
- **Activity type**: wake, work, exercise, eat, watch, sleep
- **Card rarity**: Special animations for rare cards
- **Current phase**: Different animations during focus vs transition

### 🎲 Seed-Based Daily Generation
- Each day has a unique seed based on the date
- Same date = same card distribution
- Reproducible "daily packs" like real card games

## Installation

```bash
cd examples/card-game-time-blocker
pnpm install
```

## Usage

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Type check
pnpm type-check
```

## The Ralph Wiggum Technique

This app demonstrates the **Ralph Wiggum technique** - a continuous autonomy loop for AI agents:

```
┌──────────────────────────────────────────────────────┐
│                   Ralph Loop (outer)                 │
│  ┌────────────────────────────────────────────────┐  │
│  │  AI SDK Tool Loop (inner)                      │  │
│  │  LLM ↔ tools ↔ LLM ↔ tools ... until done      │  │
│  └────────────────────────────────────────────────┘  │
│                         ↓                            │
│  verifyCompletion: "Is the TASK actually complete?"  │
│                         ↓                            │
│       No? → Inject feedback → Run another iteration  │
│       Yes? → Return final result                     │
└──────────────────────────────────────────────────────┘
```

### Task Verification Example

The app includes a `TaskVerifier` that uses Ralph Loop Agent to:
1. Analyze your current time block progress
2. Calculate a focus score (0-100)
3. Provide suggestions for staying on track
4. Verify if you're meeting your daily goals

See `src/lib/task-verifier.ts` for the implementation.

## Customization

### Adjust Wake/Sleep Times
Click the ⚙️ Settings button to customize:
- Wake time (default: 7 AM)
- Sleep time (default: 11 PM)

### Modify Activities
Edit `src/types/index.ts` to add or change default activities:
```typescript
export type ActivityType = 'wake' | 'work' | 'exercise' | 'eat' | 'watch' | 'sleep';
```

### Adjust Rarity Rates
Modify pull rates in `src/types/index.ts`:
```typescript
export const RARITY_WEIGHTS: Record<CardRarity, number> = {
  'common': 60.0,
  'uncommon': 25.0,
  // ... customize as needed
};
```

### Change Card Timing
Update focus and transition durations in `src/lib/card-generator.ts`:
```typescript
focusMinutes: 45,      // Focus time
transitionMinutes: 15, // Transition time
```

## Architecture

```
src/
├── components/         # React components
│   ├── ActivityCard.tsx    # Individual card display
│   ├── PlayedCard.tsx      # Current activity card
│   ├── DrawPile.tsx        # Upcoming cards
│   ├── DiscardPile.tsx     # Completed cards
│   └── TaskRabbit.tsx      # Animated sprite
├── lib/               # Core logic
│   ├── card-generator.ts   # Seed-based card generation
│   ├── seed-random.ts      # Deterministic randomness
│   ├── use-time-tracker.ts # Time tracking hook
│   └── task-verifier.ts    # Ralph Loop Agent integration
├── types/             # TypeScript types
│   └── index.ts
├── App.tsx            # Main application
└── main.tsx           # Entry point
```

## Technologies

- **React** - UI framework
- **Framer Motion** - Card animations
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Ralph Loop Agent** - Continuous task verification
- **AI SDK** - LLM integration

## Why "Card Game Time Blocker"?

Traditional time blocking apps are boring. This app gamifies productivity by:

1. **Making time blocks collectible** - Daily rarities make each session unique
2. **Visual feedback** - Card game mechanics provide clear progress
3. **Delightful animations** - Task rabbit keeps you engaged
4. **Reproducible days** - Seed-based generation means you can "replay" good days

Plus, it's built with the Ralph Loop Agent, demonstrating continuous autonomy in a fun, practical way!

## License

Apache-2.0

## Contributing

This is an example project in the ralph-loop-agent monorepo. Feel free to:
- Add new activity types
- Create new card rarities
- Design new rabbit animations
- Improve the task verification logic

Built with ❤️ using the Ralph Wiggum technique.
