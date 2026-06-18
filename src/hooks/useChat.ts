import { useState, useCallback } from 'react';
import type { Message, ChatState } from '../types';
import { generateGeminiResponse } from '../services/geminiService';

export function useChat() {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [],
    isTyping: false,
  });

  const addMessage = useCallback((content: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      sender,
      timestamp: new Date(),
    };

    setChatState((prev) => ({
      ...prev,
      messages: [...prev.messages, newMessage],
    }));
  }, []);

  const setTyping = useCallback((isTyping: boolean) => {
    setChatState((prev) => ({
      ...prev,
      isTyping,
    }));
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    // Add user message
    addMessage(content, 'user');

    // Set bot typing indicator
    setTyping(true);

    try {
      // Build conversation history for context
      const conversationHistory = chatState.messages.map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.content,
      }));

      // Generate response using Gemini API
      const botResponse = await generateGeminiResponse(
        content,
        conversationHistory
      );
      
      setTyping(false);
      addMessage(botResponse, 'bot');
    } catch (error) {
      setTyping(false);
      
      // Handle errors gracefully with fallback response
      const errorMessage = error instanceof Error
        ? error.message
        : 'An unexpected error occurred';
      
      console.error('Error in sendMessage:', error);
      
      // Provide a helpful error message to the user
      const fallbackResponse = `I apologize, but I encountered an issue: ${errorMessage}. Please try again or check your connection.`;
      addMessage(fallbackResponse, 'bot');
    }
  }, [addMessage, setTyping, chatState.messages]);

  const clearChat = useCallback(() => {
    setChatState({
      messages: [],
      isTyping: false,
    });
  }, []);

  return {
    messages: chatState.messages,
    isTyping: chatState.isTyping,
    sendMessage,
    clearChat,
  };
}


// Made with Bob
