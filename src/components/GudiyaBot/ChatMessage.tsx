import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { Message } from './types';

interface ChatMessageProps {
  message: Message;
  isSpeaking: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
}

const ChatMessage = ({ message, isSpeaking, onSpeak, onStopSpeaking }: ChatMessageProps) => {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, type: 'spring' }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-none'
            : 'bg-muted text-foreground rounded-bl-none border border-border'
        }`}
      >
        <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
        
        {!isUser && (
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/20">
            <span className="text-xs opacity-60">
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button
              onClick={() => isSpeaking ? onStopSpeaking() : onSpeak(message.content)}
              className="p-1 hover:bg-background/20 rounded-full transition-colors"
              title={isSpeaking ? 'Stop speaking' : 'Read aloud'}
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ChatMessage;
