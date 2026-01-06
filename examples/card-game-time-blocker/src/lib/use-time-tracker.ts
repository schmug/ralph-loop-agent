import { useState, useEffect, useCallback } from 'react';
import type { GameState, ActivityCard } from '../types';
import { generateDaySchedule, drawCard, playCard, discardCard } from './card-generator';

export function useTimeTracker(wakeHour: number = 7, sleepHour: number = 23) {
  const [gameState, setGameState] = useState<GameState>(() => {
    const schedule = generateDaySchedule(new Date(), wakeHour, sleepHour);
    const firstDraw = drawCard(schedule);

    return {
      currentCard: firstDraw?.card || null,
      currentTime: new Date(),
      schedule: firstDraw?.newSchedule || schedule,
      isTransitioning: false,
      nextCard: null,
    };
  });

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setGameState((prev) => ({
        ...prev,
        currentTime: new Date(),
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Check for card transitions
  useEffect(() => {
    if (!gameState.currentCard) return;

    const now = gameState.currentTime.getTime();
    const cardEnd = gameState.currentCard.endTime.getTime();
    const focusDuration = gameState.currentCard.focusMinutes * 60 * 1000;
    const transitionStart = gameState.currentCard.startTime.getTime() + focusDuration;

    // Check if we're entering transition phase
    if (now >= transitionStart && now < cardEnd && !gameState.isTransitioning) {
      setGameState((prev) => ({
        ...prev,
        isTransitioning: true,
      }));
    }

    // Check if card is complete
    if (now >= cardEnd) {
      completeCurrentCard();
    }
  }, [gameState.currentTime, gameState.currentCard]);

  const completeCurrentCard = useCallback(() => {
    setGameState((prev) => {
      if (!prev.currentCard) return prev;

      // Discard the completed card
      const newSchedule = discardCard(prev.schedule, prev.currentCard);

      // Draw the next card
      const nextDraw = drawCard(newSchedule);

      return {
        currentCard: nextDraw?.card || null,
        currentTime: prev.currentTime,
        schedule: nextDraw?.newSchedule || newSchedule,
        isTransitioning: false,
        nextCard: null,
      };
    });
  }, []);

  const skipToCard = useCallback((card: ActivityCard) => {
    setGameState((prev) => {
      // Remove all cards up to and including the selected card from draw pile
      const cardIndex = prev.schedule.drawPile.findIndex((c) => c.id === card.id);
      if (cardIndex === -1) return prev;

      // Discard all skipped cards
      let newSchedule = prev.schedule;
      for (let i = 0; i < cardIndex; i++) {
        if (newSchedule.drawPile[0]) {
          newSchedule = discardCard(newSchedule, newSchedule.drawPile[0]);
        }
      }

      // Play the selected card
      newSchedule = {
        ...newSchedule,
        drawPile: newSchedule.drawPile.slice(cardIndex + 1),
      };

      return {
        currentCard: card,
        currentTime: prev.currentTime,
        schedule: playCard(newSchedule, card),
        isTransitioning: false,
        nextCard: null,
      };
    });
  }, []);

  const regenerateDay = useCallback(() => {
    const schedule = generateDaySchedule(new Date(), wakeHour, sleepHour);
    const firstDraw = drawCard(schedule);

    setGameState({
      currentCard: firstDraw?.card || null,
      currentTime: new Date(),
      schedule: firstDraw?.newSchedule || schedule,
      isTransitioning: false,
      nextCard: null,
    });
  }, [wakeHour, sleepHour]);

  return {
    gameState,
    completeCurrentCard,
    skipToCard,
    regenerateDay,
  };
}
