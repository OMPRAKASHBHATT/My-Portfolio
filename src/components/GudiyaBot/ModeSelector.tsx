import { motion, AnimatePresence } from 'framer-motion';
import { BotMode, MODE_EMOJIS, MODE_LABELS } from './types';

interface ModeSelectorProps {
  currentMode: BotMode;
  onSelectMode: (mode: BotMode) => void;
  isOpen: boolean;
  onClose: () => void;
}

const modes: BotMode[] = [
  'default', 'lover', 'savage', 'meme', 'professor',
  'therapist', 'naughty', 'genius', 'coach', 'creative'
];

const ModeSelector = ({ currentMode, onSelectMode, isOpen, onClose }: ModeSelectorProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-4 z-50 bg-card border border-border rounded-2xl p-4 shadow-2xl w-72"
          >
            <h3 className="text-lg font-bold mb-3 text-foreground">Choose Mode</h3>
            <div className="grid grid-cols-2 gap-2">
              {modes.map((mode) => (
                <motion.button
                  key={mode}
                  onClick={() => {
                    onSelectMode(mode);
                    onClose();
                  }}
                  className={`p-3 rounded-xl text-left transition-all ${
                    currentMode === mode
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80 text-foreground'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-xl mr-2">{MODE_EMOJIS[mode]}</span>
                  <span className="text-sm font-medium">{MODE_LABELS[mode]}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ModeSelector;
