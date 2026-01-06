import { motion, AnimatePresence } from 'framer-motion';
import type { ActivityCard } from '../types';
import { ActivityCard as Card } from './ActivityCard';
import { useState } from 'react';

interface DrawPileProps {
  cards: ActivityCard[];
  onDrawCard?: (card: ActivityCard) => void;
}

export function DrawPile({ cards, onDrawCard }: DrawPileProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-xl font-bold text-white">
        Draw Pile ({cards.length} cards)
      </h3>

      {/* Toggle view */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
      >
        {isExpanded ? 'Hide Cards' : 'View All Cards'}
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
              <Card
                key={card.id}
                card={card}
                onClick={() => onDrawCard?.(card)}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="stacked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative w-32 h-48"
          >
            {/* Card back stack effect */}
            {[...Array(Math.min(cards.length, 3))].map((_, index) => (
              <motion.div
                key={index}
                className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-900 rounded-xl border-4 border-purple-700"
                style={{
                  transform: `translateY(${index * -4}px) translateX(${index * 2}px) rotate(${index * 2}deg)`,
                  zIndex: 3 - index,
                }}
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: index * 2, opacity: 1 }}
              >
                <div className="flex items-center justify-center h-full text-6xl">
                  🎴
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next card preview */}
      {cards.length > 0 && !isExpanded && (
        <div className="text-gray-400 text-sm">
          Next: {cards[0].activity} at{' '}
          {cards[0].startTime.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          })}
        </div>
      )}
    </div>
  );
}
