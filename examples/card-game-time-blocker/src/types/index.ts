export type ActivityType = 'wake' | 'work' | 'exercise' | 'eat' | 'watch' | 'sleep';

export type CardRarity =
  | 'common'
  | 'uncommon'
  | 'rare'
  | 'animated'
  | 'holofoil'
  | 'shiny'
  | 'full-art'
  | '3d'
  | 'textured'
  | 'rainbow'
  | 'ghost';

export interface ActivityCard {
  id: string;
  activity: ActivityType;
  rarity: CardRarity;
  startTime: Date;
  endTime: Date;
  focusMinutes: number; // Default 45
  transitionMinutes: number; // Default 15
  rabbitAnimation: string; // Reference to rabbit sprite animation
  artStyle?: string; // For different art style variants
}

export interface TimeBlock {
  hour: number; // 0-23
  cards: ActivityCard[];
}

export interface DaySchedule {
  date: Date;
  seed: string; // Seed for reproducible daily card generation
  wakeTime: Date;
  sleepTime: Date;
  cards: ActivityCard[];
  playedCards: ActivityCard[];
  discardedCards: ActivityCard[];
  drawPile: ActivityCard[];
}

export interface GameState {
  currentCard: ActivityCard | null;
  currentTime: Date;
  schedule: DaySchedule;
  isTransitioning: boolean;
  nextCard: ActivityCard | null;
}

// Rarity weights for card generation (like real TCG pull rates)
export const RARITY_WEIGHTS: Record<CardRarity, number> = {
  'common': 60.0,       // 60%
  'uncommon': 25.0,     // 25%
  'rare': 8.0,          // 8%
  'animated': 3.0,      // 3%
  'holofoil': 2.0,      // 2%
  'shiny': 1.0,         // 1%
  'full-art': 0.5,      // 0.5%
  '3d': 0.25,           // 0.25%
  'textured': 0.15,     // 0.15%
  'rainbow': 0.08,      // 0.08%
  'ghost': 0.02,        // 0.02% (ultra rare!)
};

// Activity emoji representations for task rabbit
export const ACTIVITY_EMOJIS: Record<ActivityType, string> = {
  wake: '☀️',
  work: '💼',
  exercise: '💪',
  eat: '🍽️',
  watch: '📺',
  sleep: '😴',
};
