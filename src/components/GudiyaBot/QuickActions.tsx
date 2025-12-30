import { motion } from 'framer-motion';
import { QUICK_ACTIONS } from './types';

interface QuickActionsProps {
  onAction: (message: string) => void;
  disabled: boolean;
}

const QuickActions = ({ onAction, disabled }: QuickActionsProps) => {
  return (
    <div className="flex flex-wrap gap-2 p-3 border-t border-border bg-muted/30">
      {QUICK_ACTIONS.map((action, index) => (
        <motion.button
          key={action.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => !disabled && onAction(action.message)}
          disabled={disabled}
          className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-primary/20"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {action.label}
        </motion.button>
      ))}
    </div>
  );
};

export default QuickActions;
