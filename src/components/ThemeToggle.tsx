import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full bg-secondary border border-border p-1 transition-colors duration-300 hover:border-primary/50"
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <motion.div
        className="absolute inset-1 flex items-center justify-between px-1"
      >
        <Sun className="w-4 h-4 text-yellow-400" />
        <Moon className="w-4 h-4 text-primary" />
      </motion.div>
      <motion.div
        className="relative w-5 h-5 rounded-full bg-primary shadow-lg z-10"
        animate={{
          x: theme === 'dark' ? 28 : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </motion.button>
  );
};

export default ThemeToggle;
