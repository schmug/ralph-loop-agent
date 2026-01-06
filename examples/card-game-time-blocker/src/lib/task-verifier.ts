import { RalphLoopAgent, iterationCountIs } from 'ralph-loop-agent';
import { tool } from 'ai';
import { z } from 'zod';
import type { GameState } from '../types';

/**
 * Ralph Loop Agent for continuous task verification
 * This demonstrates the "Ralph Wiggum technique" - keep looping until the task is done!
 */

interface TaskVerificationResult {
  isOnTrack: boolean;
  completionPercentage: number;
  suggestions: string[];
  focusScore: number; // 0-100
}

/**
 * Creates a Ralph Loop Agent for verifying time block completion
 */
export function createTaskVerifier() {
  const agent = new RalphLoopAgent({
    model: 'anthropic/claude-sonnet-4-5-20250929',
    instructions: `You are a task verification assistant for a time blocking app.

    Your job is to:
    1. Analyze the current game state and time block progress
    2. Determine if the user is staying on track with their schedule
    3. Provide helpful suggestions for maintaining focus
    4. Calculate a focus score based on completion rate

    Be encouraging but honest about progress.`,

    tools: {
      analyzeGameState: tool({
        description: 'Analyze the current game state and provide verification feedback',
        inputSchema: z.object({
          currentCard: z.object({
            activity: z.string(),
            startTime: z.string(),
            endTime: z.string(),
            rarity: z.string(),
          }).nullable(),
          completedCount: z.number(),
          totalCards: z.number(),
          currentTime: z.string(),
        }),
        execute: async ({ currentCard, completedCount, totalCards, currentTime }) => {
          const completionPercentage = (completedCount / totalCards) * 100;
          const now = new Date(currentTime).getTime();

          let isOnTrack = true;
          let focusScore = 100;
          const suggestions: string[] = [];

          if (currentCard) {
            const cardStart = new Date(currentCard.startTime).getTime();
            const cardEnd = new Date(currentCard.endTime).getTime();
            const elapsed = now - cardStart;
            const duration = cardEnd - cardStart;
            const cardProgress = elapsed / duration;

            // Check if behind schedule
            if (completionPercentage < 50 && totalCards > 0) {
              isOnTrack = false;
              focusScore -= 20;
              suggestions.push('You\'re behind schedule. Consider focusing on high-priority cards.');
            }

            // Check if spending too long on current card
            if (cardProgress > 1.2) {
              isOnTrack = false;
              focusScore -= 15;
              suggestions.push('Current activity is running over time. Consider wrapping up.');
            }

            // Positive reinforcement
            if (completionPercentage > 70) {
              suggestions.push('Great progress! You\'re doing well with your time blocks.');
            }

            // Rarity-based motivation
            if (currentCard.rarity !== 'common') {
              suggestions.push(`You drew a ${currentCard.rarity} card! Make this time block special.`);
              focusScore += 5;
            }
          }

          return {
            isOnTrack,
            completionPercentage,
            suggestions,
            focusScore: Math.max(0, Math.min(100, focusScore)),
          };
        },
      }),
    },

    stopWhen: iterationCountIs(3),

    verifyCompletion: async ({ result }) => {
      // The task is complete when we've analyzed the game state
      const hasAnalysis = result.text.toLowerCase().includes('focus score') ||
                         result.text.toLowerCase().includes('on track');

      return {
        complete: hasAnalysis,
        reason: hasAnalysis
          ? 'Task verification complete'
          : 'Still analyzing game state',
      };
    },
  });

  return agent;
}

/**
 * Verifies a time block session using Ralph Loop Agent
 */
export async function verifyTimeBlock(gameState: GameState): Promise<TaskVerificationResult> {
  const agent = createTaskVerifier();

  const result = await agent.loop({
    prompt: `Analyze the current time blocking session and provide feedback.

    Current card: ${gameState.currentCard ? JSON.stringify({
      activity: gameState.currentCard.activity,
      startTime: gameState.currentCard.startTime.toISOString(),
      endTime: gameState.currentCard.endTime.toISOString(),
      rarity: gameState.currentCard.rarity,
    }) : 'None (day complete)'}

    Completed: ${gameState.schedule.discardedCards.length}
    Total: ${gameState.schedule.cards.length}
    Current time: ${gameState.currentTime.toISOString()}

    Provide a focus score (0-100) and suggestions for staying on track.`,
  });

  // Parse the result (in a real app, you'd use structured output)
  const completionPercentage =
    (gameState.schedule.discardedCards.length / gameState.schedule.cards.length) * 100;

  return {
    isOnTrack: result.text.toLowerCase().includes('on track'),
    completionPercentage,
    suggestions: extractSuggestions(result.text),
    focusScore: extractFocusScore(result.text),
  };
}

function extractSuggestions(text: string): string[] {
  // Simple extraction - in production, use structured output
  const suggestions: string[] = [];
  const lines = text.split('\n');

  for (const line of lines) {
    if (line.includes('•') || line.includes('-') || line.match(/^\d+\./)) {
      suggestions.push(line.replace(/^[•\-\d.]\s*/, '').trim());
    }
  }

  return suggestions.slice(0, 3); // Limit to 3 suggestions
}

function extractFocusScore(text: string): number {
  const match = text.match(/focus score[:\s]+(\d+)/i);
  return match ? parseInt(match[1]) : 75; // Default to 75
}
