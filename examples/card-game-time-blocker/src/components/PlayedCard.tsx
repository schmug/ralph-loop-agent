import { motion } from 'framer-motion';
import type { ActivityCard } from '../types';
import { ActivityCard as Card } from './ActivityCard';
import { TaskRabbit } from './TaskRabbit';

interface PlayedCardProps {
  card: ActivityCard;
  currentTime: Date;
  isTransitioning: boolean;
}

export function PlayedCard({ card, currentTime, isTransitioning }: PlayedCardProps) {
  const startTime = card.startTime.getTime();
  const endTime = card.endTime.getTime();
  const currentTimestamp = currentTime.getTime();

  // Calculate progress (0-1)
  const totalDuration = endTime - startTime;
  const elapsed = Math.min(Math.max(currentTimestamp - startTime, 0), totalDuration);
  const progress = elapsed / totalDuration;

  // Determine if we're in focus or transition phase
  const focusDuration = card.focusMinutes * 60 * 1000;
  const isFocusPhase = elapsed < focusDuration;
  const phaseProgress = isFocusPhase
    ? elapsed / focusDuration
    : (elapsed - focusDuration) / (card.transitionMinutes * 60 * 1000);

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold text-white mb-2">Current Activity</h2>
        <div className="text-sm text-gray-300">
          {isFocusPhase ? (
            <span className="text-green-400">🎯 Focus Phase</span>
          ) : (
            <span className="text-blue-400">🔄 Transition Phase</span>
          )}
        </div>
      </motion.div>

      {/* Animated task rabbit */}
      <TaskRabbit
        activity={card.activity}
        rarity={card.rarity}
        isActive={!isTransitioning}
        isFocusPhase={isFocusPhase}
      />

      {/* The played card */}
      <Card card={card} isPlayed />

      {/* Progress bar */}
      <div className="w-64 bg-gray-700 rounded-full h-3 overflow-hidden">
        <motion.div
          className={`h-full ${isFocusPhase ? 'bg-green-500' : 'bg-blue-500'}`}
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Time remaining */}
      <div className="text-white text-lg font-mono">
        {Math.ceil((totalDuration - elapsed) / 60000)} minutes remaining
      </div>

      {/* Phase progress */}
      <div className="text-gray-400 text-sm">
        {isFocusPhase ? 'Focus: ' : 'Transition: '}
        {Math.round(phaseProgress * 100)}%
      </div>
    </div>
  );
}
