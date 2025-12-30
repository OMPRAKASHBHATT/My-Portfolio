import { motion } from 'framer-motion';
import { BotMode, MODE_EMOJIS } from './types';

interface BotAvatarProps {
  mode: BotMode;
  isTyping?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const BotAvatar = ({ mode, isTyping = false, size = 'md', onClick }: BotAvatarProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-12 h-12 text-2xl',
    lg: 'w-16 h-16 text-3xl',
  };

  return (
    <motion.div
      onClick={onClick}
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center cursor-pointer relative`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={isTyping ? {
        scale: [1, 1.05, 1],
        rotate: [0, 5, -5, 0],
      } : {}}
      transition={isTyping ? {
        duration: 0.5,
        repeat: Infinity,
      } : {}}
    >
      <span className="select-none">{MODE_EMOJIS[mode]}</span>
      
      {/* Glowing ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-primary/50"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      {/* Status indicator */}
      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${isTyping ? 'bg-yellow-400' : 'bg-green-400'}`}>
        {isTyping && (
          <motion.div
            className="absolute inset-0 rounded-full bg-yellow-400"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        )}
      </div>
    </motion.div>
  );
};

export default BotAvatar;
