import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { MODE_EMOJIS, BotMode } from './GudiyaBot/types';

interface NavbarProps {
  onOpenChat?: () => void;
  currentBotMode?: BotMode;
}

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ onOpenChat, currentBotMode = 'default' }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBotTooltip, setShowBotTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show tooltip periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setShowBotTooltip(true);
      setTimeout(() => setShowBotTooltip(false), 3000);
    }, 15000);
    
    // Show initially after 2 seconds
    const initialTimeout = setTimeout(() => {
      setShowBotTooltip(true);
      setTimeout(() => setShowBotTooltip(false), 3000);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-card py-3' : 'py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#home" className="text-2xl font-bold text-gradient">
          OP<span className="text-foreground">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-muted-foreground hover:text-foreground transition-colors duration-300 group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          
          {/* Gudiya Bot Avatar Button */}
          <div className="relative">
            <AnimatePresence>
              {showBotTooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-card border border-border rounded-lg px-3 py-1.5 shadow-lg whitespace-nowrap z-10"
                >
                  <p className="text-xs font-medium text-foreground flex items-center gap-1">
                    Talk with Om's Love
                    <Heart className="w-3 h-3 text-primary fill-primary" />
                  </p>
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-card border-l border-t border-border rotate-45" />
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.button
              onClick={onOpenChat}
              className="relative w-10 h-10 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center cursor-pointer group"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              title="Talk with Gudiya Bot 💕"
            >
              {/* Glowing ring on hover */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent opacity-0 group-hover:opacity-50 blur-md transition-opacity"
              />
              
              {/* Pulsing heart */}
              <motion.div
                className="absolute -top-1 -right-1"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-primary fill-primary drop-shadow-lg" />
              </motion.div>
              
              <span className="relative text-lg z-10">{MODE_EMOJIS[currentBotMode]}</span>
            </motion.button>
          </div>
          
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Bot Button */}
          <motion.button
            onClick={onOpenChat}
            className="relative w-9 h-9 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              className="absolute -top-1 -right-1"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-3 h-3 text-primary fill-primary" />
            </motion.div>
            <span className="text-sm">{MODE_EMOJIS[currentBotMode]}</span>
          </motion.button>
          
          <button
            className="text-foreground p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 glass-card p-4 md:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block py-3 text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-border mt-3 flex items-center justify-between">
                <ThemeToggle />
                <motion.button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenChat?.();
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{MODE_EMOJIS[currentBotMode]}</span>
                  Chat with Gudiya
                  <Heart className="w-4 h-4 fill-current" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
