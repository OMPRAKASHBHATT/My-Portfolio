import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Mic, MicOff, Trash2, Globe, Heart, Sparkles } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useChatStorage } from './useChatStorage';
import { useVoice } from './useVoice';
import { BotMode, Language, MODE_LABELS } from './types';
import BotAvatar from './BotAvatar';
import ChatMessage from './ChatMessage';
import TypingIndicator from './TypingIndicator';
import QuickActions from './QuickActions';
import ModeSelector from './ModeSelector';

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const FIRST_MESSAGES = {
  english: "Heyyyy 😏💕\n\nTalk to me before I fall in love with your silence ❤️🔥\n\nI'm Gudiya — Om's favorite AI companion! Whether you want to flirt, learn, laugh, or just vibe... I got you! ✨",
  nepali: "के छ न? 😌💖\n\nरोस्ट चाहियो कि रोमान्स? म तयार छु 😜🔥\n\nम गुडिया हुँ — Om को AI साथी! हाँस्न मन छ, पढ्न मन छ, वा just chill गर्न — म यहाँ छु! ✨"
};

const ChatPanel = ({ isOpen, onClose }: ChatPanelProps) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showModeSelector, setShowModeSelector] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { messages, settings, addMessage, clearMessages, setMode, setLanguage } = useChatStorage();
  const { isListening, isSpeaking, startListening, stopListening, speak, stopSpeaking } = useVoice();

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // Show first message if no messages
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addMessage({
        role: 'assistant',
        content: FIRST_MESSAGES[settings.language],
      });
    }
  }, [isOpen, messages.length, addMessage, settings.language]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    // Add user message
    addMessage({ role: 'user', content: text.trim() });
    setInput('');
    setIsLoading(true);

    try {
      const chatHistory = messages.slice(-10).map(m => ({
        role: m.role,
        content: m.content,
      }));

      const { data, error } = await supabase.functions.invoke('gudiya-chat', {
        body: {
          messages: [...chatHistory, { role: 'user', content: text.trim() }],
          mode: settings.mode,
          language: settings.language,
        },
      });

      if (error) throw error;

      const response = data.response || data.error || "Hmm, something went wrong 🤔";
      
      addMessage({ role: 'assistant', content: response });

      // Auto-speak if it's an easter egg
      if (data.isEasterEgg) {
        speak(response, settings.language);
      }
    } catch (error) {
      console.error('Chat error:', error);
      addMessage({
        role: 'assistant',
        content: "Oops! I got a bit confused 😅 Can you try again? (Maybe Om needs to fix me 🛠️)",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening((text) => {
        setInput(text);
        sendMessage(text);
      });
    }
  };

  const toggleLanguage = () => {
    const newLang: Language = settings.language === 'english' ? 'nepali' : 'english';
    setLanguage(newLang);
    addMessage({
      role: 'assistant',
      content: newLang === 'english' 
        ? "Switched to English! 🇬🇧✨ What's on your mind?" 
        : "नेपालीमा बोलौं! 🇳🇵🔥 के छ कुरा?",
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/30 backdrop-blur-sm z-[95] md:hidden"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[400px] z-[100] flex flex-col overflow-hidden"
          >
            {/* Glassmorphism container */}
            <div className="absolute inset-0 bg-card/80 backdrop-blur-2xl border-l border-border/50" />
            
            {/* Neon border glow */}
            <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
            <motion.div
              className="absolute inset-y-0 left-0 w-1 blur-sm"
              style={{ background: 'linear-gradient(to bottom, transparent, hsl(var(--primary) / 0.5), hsl(var(--accent) / 0.5), transparent)' }}
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Floating hearts decoration */}
            <div className="absolute top-20 left-4 pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-primary/20"
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ 
                    y: [-20, -60, -20], 
                    opacity: [0, 0.5, 0],
                    x: [0, (i % 2 === 0 ? 10 : -10), 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    delay: i * 0.5,
                    ease: 'easeInOut'
                  }}
                  style={{ left: `${i * 15}px` }}
                >
                  <Heart className="w-4 h-4 fill-current" />
                </motion.div>
              ))}
            </div>

            {/* Header */}
            <div className="relative flex items-center justify-between p-4 border-b border-border/50 bg-gradient-to-r from-primary/5 to-accent/5">
              <div className="flex items-center gap-3">
                <BotAvatar 
                  mode={settings.mode} 
                  isTyping={isLoading}
                  onClick={() => setShowModeSelector(true)}
                />
                <div>
                  <h3 className="font-bold text-foreground flex items-center gap-2">
                    Gudiya Bot
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      💕
                    </motion.span>
                  </h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {MODE_LABELS[settings.mode]} • {settings.language === 'english' ? '🇬🇧' : '🇳🇵'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <motion.button
                  onClick={toggleLanguage}
                  className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
                  title="Toggle Language"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Globe className="w-5 h-5 text-muted-foreground" />
                </motion.button>
                <motion.button
                  onClick={clearMessages}
                  className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                  title="Clear chat"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Trash2 className="w-5 h-5 text-muted-foreground" />
                </motion.button>
                <motion.button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div className="relative flex-1 overflow-y-auto p-4 space-y-2">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
                  backgroundSize: '20px 20px'
                }} />
              </div>
              
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  isSpeaking={isSpeaking}
                  onSpeak={speak}
                  onStopSpeaking={stopSpeaking}
                />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <QuickActions onAction={sendMessage} disabled={isLoading} />

            {/* Input */}
            <div className="relative p-4 border-t border-border/50 bg-gradient-to-r from-muted/30 to-muted/10">
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={handleVoiceInput}
                  className={`p-3 rounded-full transition-all ${
                    isListening 
                      ? 'bg-destructive text-destructive-foreground shadow-lg shadow-destructive/30' 
                      : 'bg-muted hover:bg-primary/10 text-foreground hover:text-primary'
                  }`}
                  title={isListening ? 'Stop listening' : 'Voice input'}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  animate={isListening ? { scale: [1, 1.1, 1] } : {}}
                  transition={isListening ? { duration: 0.5, repeat: Infinity } : {}}
                >
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </motion.button>
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                    placeholder={settings.language === 'english' ? "Say something cute... 💕" : "केही राम्रो भन... 💕"}
                    disabled={isLoading}
                    className="w-full px-4 py-3 bg-background/50 border border-border/50 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                  />
                </div>
                <motion.button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || isLoading}
                  className="p-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px hsl(var(--primary) / 0.5)' }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Mode Selector */}
            <ModeSelector
              currentMode={settings.mode}
              onSelectMode={setMode}
              isOpen={showModeSelector}
              onClose={() => setShowModeSelector(false)}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ChatPanel;
