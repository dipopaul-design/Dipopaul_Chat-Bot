/**
 * Error handling utilities for the chatbot application
 */

export class ChatbotError extends Error {
  code: string;
  userMessage: string;

  constructor(
    message: string,
    code: string,
    userMessage: string
  ) {
    super(message);
    this.name = 'ChatbotError';
    this.code = code;
    this.userMessage = userMessage;
  }
}

/**
 * Handle API errors and provide user-friendly messages
 */
export function handleApiError(error: unknown): string {
  console.error('API Error:', error);

  if (error instanceof ChatbotError) {
    return error.userMessage;
  }

  if (error instanceof Error) {
    // Handle specific error types
    if (error.message.includes('API key')) {
      return 'There seems to be an issue with the API configuration. Please contact support.';
    }
    
    if (error.message.includes('quota') || error.message.includes('limit')) {
      return 'The service is currently at capacity. Please try again in a few moments.';
    }
    
    if (error.message.includes('network') || error.message.includes('fetch')) {
      return 'Unable to connect to the service. Please check your internet connection and try again.';
    }
    
    if (error.message.includes('timeout')) {
      return 'The request took too long to complete. Please try again.';
    }

    // Return the error message if it's user-friendly
    if (error.message.length < 100 && !error.message.includes('undefined')) {
      return error.message;
    }
  }

  // Generic fallback message
  return 'Something went wrong. Please try again or refresh the page.';
}

/**
 * Validate environment configuration
 */
export function validateEnvironment(): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Check for API key
  if (!import.meta.env.VITE_GEMINI_API_KEY) {
    errors.push('VITE_GEMINI_API_KEY is not configured');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Log errors in development mode
 */
export function logError(context: string, error: unknown): void {
  if (import.meta.env.DEV) {
    console.group(`❌ Error in ${context}`);
    console.error(error);
    if (error instanceof Error) {
      console.error('Stack:', error.stack);
    }
    console.groupEnd();
  }
}

// Made with Bob