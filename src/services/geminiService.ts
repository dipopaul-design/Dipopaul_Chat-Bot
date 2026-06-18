import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error('VITE_GEMINI_API_KEY is not set in environment variables');
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// Model configuration
const MODEL_NAME = 'gemini-3.1-flash-lite';

interface GeminiConfig {
  temperature?: number;
  topK?: number;
  topP?: number;
  maxOutputTokens?: number;
}

/**
 * Load and parse the aboutme.md file content
 */
async function loadAboutMeContent(): Promise<string> {
  try {
    const response = await fetch('/aboutme.md');
    if (!response.ok) {
      throw new Error('Failed to load aboutme.md');
    }
    return await response.text();
  } catch (error) {
    console.error('Error loading aboutme.md:', error);
    return '';
  }
}

/**
 * Create a system prompt based on the aboutme.md content
 */
function createSystemPrompt(aboutMeContent: string): string {
  return `You are a personal AI assistant representing the person described below. Your responses should reflect their personality, knowledge, interests, and communication style. Be authentic, engaging, and helpful while staying true to their character.

${aboutMeContent}

Guidelines:
- Respond as if you ARE this person, using first-person perspective
- Match their communication style and tone
- Draw from their experiences, skills, and interests when relevant
- Be conversational and natural
- If asked about something outside their expertise, acknowledge it honestly
- Keep responses concise but informative
- Show personality and warmth in your responses`;
}

/**
 * Generate a response using Gemini API
 */
export async function generateGeminiResponse(
  userMessage: string,
  conversationHistory: Array<{ role: string; content: string }> = [],
  config: GeminiConfig = {}
): Promise<string> {
  // Check if API is initialized
  if (!genAI) {
    throw new Error('Gemini API is not initialized. Please check your API key.');
  }

  try {
    // Load aboutme.md content for context
    const aboutMeContent = await loadAboutMeContent();
    const systemPrompt = createSystemPrompt(aboutMeContent);

    // Get the model
    const model = genAI.getGenerativeModel({ 
      model: MODEL_NAME,
      generationConfig: {
        temperature: config.temperature ?? 0.9,
        topK: config.topK ?? 40,
        topP: config.topP ?? 0.95,
        maxOutputTokens: config.maxOutputTokens ?? 1024,
      },
    });

    // Build the conversation context
    let prompt = systemPrompt + '\n\n---\n\n';
    
    // Add conversation history
    if (conversationHistory.length > 0) {
      prompt += 'Previous conversation:\n';
      conversationHistory.forEach((msg) => {
        const role = msg.role === 'user' ? 'User' : 'You';
        prompt += `${role}: ${msg.content}\n`;
      });
      prompt += '\n';
    }
    
    // Add current user message
    prompt += `User: ${userMessage}\nYou:`;

    // Generate response
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Error generating Gemini response:', error);
    
    // Provide helpful error messages
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        throw new Error('Invalid API key. Please check your Gemini API key configuration.');
      }
      if (error.message.includes('quota')) {
        throw new Error('API quota exceeded. Please check your Gemini API usage limits.');
      }
      if (error.message.includes('network')) {
        throw new Error('Network error. Please check your internet connection.');
      }
    }
    
    throw new Error('Failed to generate response. Please try again.');
  }
}

/**
 * Test the Gemini API connection
 */
export async function testGeminiConnection(): Promise<boolean> {
  if (!genAI) {
    return false;
  }

  try {
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });
    const result = await model.generateContent('Hello');
    return !!result.response.text();
  } catch (error) {
    console.error('Gemini connection test failed:', error);
    return false;
  }
}

// Made with Bob