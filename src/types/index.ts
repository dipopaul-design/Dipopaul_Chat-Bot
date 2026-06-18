export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
}

export interface PersonalityData {
  name: string;
  bio: string;
  interests: string[];
  skills: string[];
  experience: string[];
  personality_traits: string[];
  [key: string]: any;
}

// Made with Bob
