import { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface';
import InputArea from './components/InputArea';
import Sidebar from './components/Sidebar';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useChat } from './hooks/useChat';
import { validateEnvironment } from './utils/errorHandler';

function App() {
  const { messages, isTyping, sendMessage } = useChat();
  const [envWarning, setEnvWarning] = useState<string | null>(null);

  useEffect(() => {
    // Validate environment on mount
    const { isValid, errors } = validateEnvironment();
    if (!isValid) {
      console.warn('Environment validation failed:', errors);
      setEnvWarning('API configuration may be incomplete. Please check your environment variables.');
    }
  }, []);

  return (
    <ErrorBoundary>
      <div className="h-screen flex bg-gray-50">
        {envWarning && (
          <div className="fixed top-0 left-0 right-0 bg-yellow-500 text-white px-4 py-2 text-sm text-center z-50">
            ⚠️ {envWarning}
          </div>
        )}
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <ChatInterface messages={messages} isTyping={isTyping} />
          <InputArea onSendMessage={sendMessage} disabled={isTyping} />
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;

// Made with Bob
