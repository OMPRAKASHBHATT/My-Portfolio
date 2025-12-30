import { useState, useEffect, useCallback } from 'react';
import { Message, BotSettings, Language, BotMode } from './types';

const STORAGE_KEYS = {
  messages: 'gudiya-messages',
  settings: 'gudiya-settings',
};

const DEFAULT_SETTINGS: BotSettings = {
  username: '',
  language: 'english',
  mode: 'default',
  theme: 'dark',
};

export const useChatStorage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [settings, setSettings] = useState<BotSettings>(DEFAULT_SETTINGS);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem(STORAGE_KEYS.messages);
      const storedSettings = localStorage.getItem(STORAGE_KEYS.settings);

      if (storedMessages) {
        const parsed = JSON.parse(storedMessages);
        setMessages(parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp),
        })));
      }

      if (storedSettings) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(storedSettings) });
      }
    } catch (error) {
      console.error('Error loading chat storage:', error);
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages));
    }
  }, [messages]);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  const addMessage = useCallback((message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
    return newMessage;
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEYS.messages);
  }, []);

  const updateSettings = useCallback((updates: Partial<BotSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  }, []);

  const setLanguage = useCallback((language: Language) => {
    updateSettings({ language });
  }, [updateSettings]);

  const setMode = useCallback((mode: BotMode) => {
    updateSettings({ mode });
  }, [updateSettings]);

  const setUsername = useCallback((username: string) => {
    updateSettings({ username });
  }, [updateSettings]);

  return {
    messages,
    settings,
    addMessage,
    clearMessages,
    updateSettings,
    setLanguage,
    setMode,
    setUsername,
  };
};
