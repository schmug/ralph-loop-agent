import type { ActivityCard, ActivityType, CardRarity, DaySchedule } from '../types';
import { RARITY_WEIGHTS } from '../types';
import { SeededRandom } from './seed-random';

/**
 * Generates a daily seed based on the date
 */
export function getDailySeed(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Selects a card rarity based on weighted probabilities
 */
function selectRarity(random: SeededRandom): CardRarity {
  const totalWeight = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);
  let roll = random.next() * totalWeight;

  for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS)) {
    roll -= weight;
    if (roll <= 0) {
      return rarity as CardRarity;
    }
  }

  return 'common'; // Fallback
}

/**
 * Generates a single activity card
 */
function generateCard(
  activity: ActivityType,
  startTime: Date,
  random: SeededRandom,
  index: number
): ActivityCard {
  const rarity = selectRarity(random);
  const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // +1 hour

  // Different art styles for variety
  const artStyles = [
    'pixel',
    'watercolor',
    'sketch',
    'neon',
    'minimalist',
    'comic',
    'geometric',
    'glitch',
  ];

  return {
    id: `card-${activity}-${startTime.getTime()}-${index}`,
    activity,
    rarity,
    startTime,
    endTime,
    focusMinutes: 45,
    transitionMinutes: 15,
    rabbitAnimation: `rabbit-${activity}-${rarity}`,
    artStyle: random.choose(artStyles),
  };
}

/**
 * Generates a full day schedule with seeded randomness
 */
export function generateDaySchedule(
  date: Date,
  wakeHour: number = 7,
  sleepHour: number = 23
): DaySchedule {
  const seed = getDailySeed(date);
  const random = new SeededRandom(seed);

  const wakeTime = new Date(date);
  wakeTime.setHours(wakeHour, 0, 0, 0);

  const sleepTime = new Date(date);
  sleepTime.setHours(sleepHour, 0, 0, 0);

  // Calculate how many hour blocks we have
  const totalHours = sleepHour - wakeHour;

  // Generate cards for each hour
  const cards: ActivityCard[] = [];
  let currentTime = new Date(wakeTime);

  for (let i = 0; i < totalHours; i++) {
    // Choose activity based on time of day (with some randomness)
    let activity: ActivityType;
    const hour = currentTime.getHours();

    if (hour === wakeHour) {
      activity = 'wake';
    } else if (hour >= 9 && hour < 17) {
      // Work hours with occasional breaks
      activity = random.next() > 0.7 ? random.choose(['eat', 'exercise', 'watch']) : 'work';
    } else if (hour >= 17 && hour < 19) {
      // Evening activities
      activity = random.choose(['exercise', 'eat', 'watch']);
    } else if (hour >= 19 && hour < 22) {
      // Night activities
      activity = random.choose(['eat', 'watch', 'work']);
    } else {
      // Late night
      activity = random.choose(['watch', 'sleep']);
    }

    const card = generateCard(activity, new Date(currentTime), random, i);
    cards.push(card);

    currentTime = new Date(currentTime.getTime() + 60 * 60 * 1000); // +1 hour
  }

  // Shuffle the draw pile
  const drawPile = random.shuffle([...cards]);

  return {
    date,
    seed,
    wakeTime,
    sleepTime,
    cards,
    playedCards: [],
    discardedCards: [],
    drawPile,
  };
}

/**
 * Draws the next card from the pile
 */
export function drawCard(schedule: DaySchedule): { card: ActivityCard; newSchedule: DaySchedule } | null {
  if (schedule.drawPile.length === 0) {
    return null;
  }

  const [card, ...remainingPile] = schedule.drawPile;

  return {
    card,
    newSchedule: {
      ...schedule,
      drawPile: remainingPile,
    },
  };
}

/**
 * Plays a card (marks it as current activity)
 */
export function playCard(
  schedule: DaySchedule,
  card: ActivityCard
): DaySchedule {
  return {
    ...schedule,
    playedCards: [...schedule.playedCards, card],
  };
}

/**
 * Discards a card (marks it as completed)
 */
export function discardCard(
  schedule: DaySchedule,
  card: ActivityCard
): DaySchedule {
  return {
    ...schedule,
    playedCards: schedule.playedCards.filter((c) => c.id !== card.id),
    discardedCards: [...schedule.discardedCards, card],
  };
}
