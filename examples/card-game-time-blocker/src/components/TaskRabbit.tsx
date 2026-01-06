import { motion } from 'framer-motion';
import type { ActivityType, CardRarity } from '../types';

interface TaskRabbitProps {
  activity: ActivityType;
  rarity: CardRarity;
  isActive: boolean;
  isFocusPhase: boolean;
}

// Different rabbit sprites based on activity
const RABBIT_SPRITES: Record<ActivityType, string> = {
  wake: '🐰☀️',
  work: '🐰💼',
  exercise: '🐰💪',
  eat: '🐰🥕',
  watch: '🐰📺',
  sleep: '🐰😴',
};

// Animation variants based on rarity
const getRarityAnimation = (rarity: CardRarity) => {
  switch (rarity) {
    case 'animated':
    case 'holofoil':
      return {
        bounce: {
          y: [0, -20, 0],
          transition: { duration: 0.6, repeat: Infinity },
        },
      };
    case 'shiny':
    case 'rainbow':
      return {
        spin: {
          rotate: [0, 360],
          transition: { duration: 2, repeat: Infinity, ease: 'linear' },
        },
      };
    case '3d':
      return {
        float: {
          y: [0, -15, 0],
          x: [-5, 5, -5],
          transition: { duration: 3, repeat: Infinity },
        },
      };
    case 'ghost':
      return {
        fade: {
          opacity: [0.3, 0.7, 0.3],
          transition: { duration: 2, repeat: Infinity },
        },
      };
    default:
      return {
        idle: {
          scale: [1, 1.05, 1],
          transition: { duration: 2, repeat: Infinity },
        },
      };
  }
};

export function TaskRabbit({ activity, rarity, isActive, isFocusPhase }: TaskRabbitProps) {
  const sprite = RABBIT_SPRITES[activity];
  const animation = getRarityAnimation(rarity);

  return (
    <motion.div
      className="relative text-8xl"
      animate={isActive ? Object.values(animation)[0] : {}}
      whileHover={{ scale: 1.2 }}
    >
      {sprite}

      {/* Focus indicator */}
      {isFocusPhase && isActive && (
        <motion.div
          className="absolute -top-2 -right-2 text-2xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
          }}
        >
          🎯
        </motion.div>
      )}

      {/* Rarity glow effect */}
      {['holofoil', 'shiny', 'rainbow', '3d'].includes(rarity) && (
        <motion.div
          className="absolute inset-0 blur-xl opacity-50"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          {sprite}
        </motion.div>
      )}
    </motion.div>
  );
}
