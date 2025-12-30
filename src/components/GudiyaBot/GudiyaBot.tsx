import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Heart, Sparkles } from 'lucide-react';
import BotAvatar from './BotAvatar';
import ChatPanel from './ChatPanel';
import { useChatStorage } from './useChatStorage';

interface GudiyaBotProps {
  externalOpen?: boolean;
  onExternalOpenChange?: (open: boolean) => void;
}

const GudiyaBot = ({ externalOpen, onExternalOpenChange }: GudiyaBotProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const { settings } = useChatStorage();

  // Sync with external open state
  useEffect(() => {
    if (externalOpen !== undefined) {
      setIsOpen(externalOpen);
    }
  }, [externalOpen]);

  const handleOpenChange = useCallback((open: boolean) => {
    setIsOpen(open);
    onExternalOpenChange?.(open);
  }, [onExternalOpenChange]);

  // Hide tooltip after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Floating Button */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        className="fixed bottom-6 right-6 z-[90]"
      >
        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card border border-border rounded-xl px-4 py-2 shadow-lg whitespace-nowrap"
            >
              <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
                Talk with Om's Love
                <Heart className="w-4 h-4 text-primary fill-primary" />
              </p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 bg-card border-r border-b border-border rotate-[-45deg]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Button with pulsing ring and floating hearts */}
        <motion.div
          className="relative"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {/* Floating hearts animation */}
          {!isOpen && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute left-1/2 bottom-full"
                  initial={{ y: 0, opacity: 0, x: '-50%' }}
                  animate={{ 
                    y: [-10, -40], 
                    opacity: [0, 1, 0],
                    x: ['-50%', `${-50 + (i - 1) * 20}%`]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: i * 0.6,
                    ease: 'easeOut'
                  }}
                >
                  <Heart className="w-4 h-4 text-primary fill-primary" />
                </motion.div>
              ))}
            </div>
          )}

          {/* Pulse animation */}
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/30"
            animate={{
              scale: [1, 1.5, 1.5],
              opacity: [0.5, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
          
          {/* Sparkle effect on hover */}
          <motion.div
            className="absolute -inset-3 rounded-full"
            animate={{
              boxShadow: [
                '0 0 20px hsl(var(--primary) / 0.3)',
                '0 0 40px hsl(var(--primary) / 0.5)',
                '0 0 20px hsl(var(--primary) / 0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          <button
            onClick={() => handleOpenChange(!isOpen)}
            className="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow overflow-hidden"
          >
            {/* Inner glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  className="text-2xl relative z-10"
                >
                  ✖️
                </motion.div>
              ) : (
                <motion.div
                  key="bot"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="text-2xl relative z-10 flex items-center justify-center"
                >
                  <span>🤖</span>
                  <motion.span
                    className="absolute -top-1 -right-1 text-sm"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    💕
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </motion.div>

      {/* Chat Panel */}
      <ChatPanel isOpen={isOpen} onClose={() => handleOpenChange(false)} />
    </>
  );
};

export default GudiyaBot;
