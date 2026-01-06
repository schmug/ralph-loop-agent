import { motion } from 'framer-motion';
import type { ActivityCard as ActivityCardType, CardRarity } from '../types';
import { ACTIVITY_EMOJIS } from '../types';

interface ActivityCardProps {
  card: ActivityCardType;
  isPlayed?: boolean;
  isDiscarded?: boolean;
  onClick?: () => void;
}

const RARITY_STYLES: Record<CardRarity, string> = {
  common: 'bg-gradient-to-br from-gray-400 to-gray-600 border-gray-700',
  uncommon: 'bg-gradient-to-br from-green-400 to-green-600 border-green-700',
  rare: 'bg-gradient-to-br from-blue-400 to-blue-600 border-blue-700',
  animated: 'bg-gradient-to-br from-purple-400 to-purple-600 border-purple-700 animate-pulse',
  holofoil:
    'bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 border-pink-500 animate-shimmer',
  shiny: 'bg-gradient-to-br from-yellow-300 to-yellow-500 border-yellow-600 shadow-lg shadow-yellow-500/50',
  'full-art': 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 border-pink-600',
  '3d': 'bg-gradient-to-br from-cyan-400 to-teal-600 border-teal-700 shadow-2xl transform perspective-1000',
  textured: 'bg-gradient-to-br from-amber-400 to-orange-600 border-orange-700 bg-texture',
  rainbow:
    'bg-gradient-to-br from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 border-purple-600 animate-rainbow',
  ghost: 'bg-gradient-to-br from-gray-200/30 to-gray-400/30 border-gray-500/50 backdrop-blur-sm opacity-70',
};

const RARITY_LABELS: Record<CardRarity, string> = {
  common: '●',
  uncommon: '●●',
  rare: '●●●',
  animated: '✦',
  holofoil: '◆',
  shiny: '★',
  'full-art': '◈',
  '3d': '◉',
  textured: '◊',
  rainbow: '◈◈◈',
  ghost: '👻',
};

export function ActivityCard({ card, isPlayed, isDiscarded, onClick }: ActivityCardProps) {
  const rarityStyle = RARITY_STYLES[card.rarity];
  const rarityLabel = RARITY_LABELS[card.rarity];
  const activityEmoji = ACTIVITY_EMOJIS[card.activity];

  return (
    <motion.div
      layout
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      exit={{ scale: 0, rotate: 180 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative w-32 h-48 rounded-xl border-4 p-3
        cursor-pointer transition-all duration-300
        ${rarityStyle}
        ${isPlayed ? 'ring-4 ring-yellow-400 shadow-xl shadow-yellow-400/50' : ''}
        ${isDiscarded ? 'opacity-50 grayscale' : ''}
      `}
    >
      {/* Rarity indicator */}
      <div className="absolute top-1 right-1 text-xs font-bold text-white/80">
        {rarityLabel}
      </div>

      {/* Card content */}
      <div className="flex flex-col items-center justify-center h-full text-white">
        {/* Activity emoji/icon */}
        <div className="text-5xl mb-2">{activityEmoji}</div>

        {/* Activity name */}
        <div className="text-lg font-bold uppercase tracking-wider">{card.activity}</div>

        {/* Time */}
        <div className="text-xs mt-2 opacity-80">
          {card.startTime.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })}
        </div>

        {/* Focus/Transition info */}
        <div className="text-xs mt-1 opacity-70">
          {card.focusMinutes}m focus · {card.transitionMinutes}m transition
        </div>

        {/* Art style badge */}
        {card.artStyle && (
          <div className="absolute bottom-1 left-1 text-[8px] bg-black/30 px-1 py-0.5 rounded">
            {card.artStyle}
          </div>
        )}
      </div>

      {/* Holographic effect for special cards */}
      {(card.rarity === 'holofoil' || card.rarity === 'rainbow') && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-transparent via-white/20 to-transparent animate-shine pointer-events-none" />
      )}
    </motion.div>
  );
}
