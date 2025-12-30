export type BotMode = 
  | 'default' 
  | 'lover' 
  | 'savage' 
  | 'meme' 
  | 'professor' 
  | 'therapist' 
  | 'naughty' 
  | 'genius' 
  | 'coach' 
  | 'creative';

export type Language = 'english' | 'nepali';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface BotSettings {
  username: string;
  language: Language;
  mode: BotMode;
  theme: 'dark' | 'light';
}

export const MODE_EMOJIS: Record<BotMode, string> = {
  default: '🤖',
  lover: '❤️',
  savage: '🔥',
  meme: '🤣',
  professor: '🎓',
  therapist: '🔮',
  naughty: '😈',
  genius: '🧠',
  coach: '🧢',
  creative: '🎨',
};

export const MODE_LABELS: Record<BotMode, string> = {
  default: 'Default',
  lover: 'Lover Mode',
  savage: 'Savage Mode',
  meme: 'Meme Master',
  professor: 'Professor',
  therapist: 'Therapist',
  naughty: 'Naughty',
  genius: 'Genius',
  coach: 'Coach',
  creative: 'Creative',
};

export const QUICK_ACTIONS = [
  { label: "Roast me", message: "Roast me!" },
  { label: "Motivate me", message: "Give me some motivation!" },
  { label: "Flirt with me", message: "Say something flirty 😏" },
  { label: "Teach me", message: "Teach me something interesting!" },
  { label: "Tell a Meme", message: "Tell me a funny meme or joke!" },
  { label: "Write poem", message: "Write me a beautiful poem" },
];
