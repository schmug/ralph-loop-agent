import { motion, AnimatePresence } from 'framer-motion';
import type { ActivityCard } from '../types';
import { ActivityCard as Card } from './ActivityCard';
import { useState } from 'react';

interface DiscardPileProps {
  cards: ActivityCard[];
}

export function DiscardPile({ cards }: DiscardPileProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-xl font-bold text-white">
        Completed ({cards.length} cards)
      </h3>

      {/* Toggle view */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
      >
        {isExpanded ? 'Hide Cards' : 'View Completed'}
      </button>

      {/* Card stack or expanded view */}
      <AnimatePresence mode="wait">
        {isExpanded ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="grid grid-cols-3 gap-4 max-h-96 overflow-y-auto p-4"
          >
            {cards.map((card) => (
              <Card key={card.id} card={card} isDiscarded />
            ))}
          </motion.div>
        ) : cards.length > 0 ? (
          <motion.div
            key="stacked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative w-32 h-48"
          >
            {/* Show the most recent completed card */}
            <Card card={cards[cards.length - 1]} isDiscarded />

            {/* Stack indicator */}
            {cards.length > 1 && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                +{cards.length - 1} more
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-32 h-48 border-4 border-dashed border-gray-600 rounded-xl flex items-center justify-center text-gray-500 text-4xl"
          >
            ✓
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      {cards.length > 0 && (
        <div className="text-gray-400 text-sm">
          Total focus time:{' '}
          {cards.reduce((sum, card) => sum + card.focusMinutes, 0)} minutes
        </div>
      )}
    </div>
  );
}
