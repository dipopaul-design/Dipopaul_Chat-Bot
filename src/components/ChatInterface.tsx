import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import type { Message } from '../types';

interface ChatInterfaceProps {
  messages: Message[];
  isTyping: boolean;
}

export default function ChatInterface({ messages, isTyping }: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 px-10 py-10">
      <div className="max-w-[978px] mx-auto">
        {messages.length === 0 ? (
          <div className="flex flex-col items-start justify-center py-10">
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-4 max-w-[800px]">
              <p className="text-sm text-gray-900 leading-relaxed">
                Hi, I am {'<Name>'}, you can ask questions about me and I will answer as per my knowledge.
                Do not ask personal questions please :)
                <br /><br />
                If your questions are out of my scope, I will let you know.
                <br /><br />
                I am running on Gemini model.
              </p>
            </div>
          </div>
        ) : (
          <>
            <AnimatePresence>
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
            </AnimatePresence>
            
            {isTyping && <TypingIndicator />}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

// Made with Bob
