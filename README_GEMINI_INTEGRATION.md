# Gemini API Integration Guide

## Overview
This chatbot application now uses Google's Gemini AI (gemini-1.5-flash-8b model) to generate personalized responses based on your `aboutme.md` file.

## Setup Instructions

### 1. API Key Configuration
Your Gemini API key has been securely configured in the `.env` file:
```
VITE_GEMINI_API_KEY=AIzaSyAb8RN6JnsuFP-0XcIEWO-Da3NqdNfMa30JJBgIYrubErArUUWA
```

**Security Notes:**
- The `.env` file is already added to `.gitignore` to prevent accidental commits
- Never commit your API key to version control
- The `.env.example` file is provided as a template for other developers

### 2. Personalization File
Fill out the `aboutme.md` file with your personal information:
- Personal details (name, location, profession)
- Professional background and experience
- Skills and expertise
- Interests and hobbies
- Personality traits
- Communication style
- Values and principles

The more detailed and authentic your information, the better the chatbot will represent your personality.

### 3. Running the Application

```bash
# Navigate to the chatbot-ui directory
cd chatbot-ui

# Install dependencies (if not already done)
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

## How It Works

### Architecture

1. **Gemini Service** (`src/services/geminiService.ts`)
   - Initializes the Gemini AI client
   - Loads and parses the `aboutme.md` file
   - Creates a system prompt based on your personality
   - Handles API communication with error handling

2. **Chat Hook** (`src/hooks/useChat.ts`)
   - Manages chat state and message history
   - Integrates with Gemini service
   - Provides conversation context for better responses
   - Handles errors gracefully with fallback messages

3. **Error Handling** (`src/utils/errorHandler.ts`)
   - Validates environment configuration
   - Provides user-friendly error messages
   - Logs errors in development mode

4. **Error Boundary** (`src/components/ErrorBoundary.tsx`)
   - Catches React errors
   - Displays user-friendly error UI
   - Allows recovery without page reload

### Response Generation Flow

1. User sends a message
2. Message is added to conversation history
3. `aboutme.md` content is loaded
4. System prompt is created with your personality context
5. Conversation history is formatted
6. Gemini API generates a personalized response
7. Response is displayed to the user

### Model Configuration

The integration uses the following Gemini model settings:
- **Model:** `gemini-1.5-flash-8b` (fast, efficient, cost-effective)
- **Temperature:** 0.9 (creative and varied responses)
- **Top K:** 40 (diverse token selection)
- **Top P:** 0.95 (nucleus sampling)
- **Max Output Tokens:** 1024 (reasonable response length)

## Features

### ✅ Implemented
- Secure API key management via environment variables
- Personality-based responses using `aboutme.md`
- Conversation history context
- Comprehensive error handling
- User-friendly error messages
- Environment validation
- Error boundary for React errors
- TypeScript type safety

### 🔒 Security Features
- API key stored in `.env` (not committed to git)
- Environment variable validation
- Error messages don't expose sensitive information
- Graceful degradation on API failures

### 🛡️ Error Handling
- Network error detection
- API quota/limit handling
- Invalid API key detection
- Timeout handling
- Generic fallback messages
- Development mode error logging

## Testing the Integration

### Manual Testing Steps

1. **Start the application:**
   ```bash
   npm run dev
   ```

2. **Test basic conversation:**
   - Send a simple greeting: "Hello!"
   - Verify the bot responds in a personalized way

3. **Test personality integration:**
   - Ask about your interests: "What are your hobbies?"
   - Ask about your experience: "Tell me about your work"
   - Verify responses reflect your `aboutme.md` content

4. **Test conversation context:**
   - Have a multi-turn conversation
   - Verify the bot remembers previous messages

5. **Test error handling:**
   - Temporarily modify the API key to an invalid value
   - Verify you see a user-friendly error message
   - Restore the correct API key

## Troubleshooting

### Issue: "API key not configured" warning
**Solution:** Ensure the `.env` file exists in the `chatbot-ui` directory with the correct API key.

### Issue: "Failed to load aboutme.md"
**Solution:** Ensure `aboutme.md` is in the `chatbot-ui/public` directory (it should be in `chatbot-ui/aboutme.md` and will be served from the public folder).

### Issue: Responses are generic/not personalized
**Solution:** Fill out the `aboutme.md` file with detailed, authentic information about yourself.

### Issue: "API quota exceeded"
**Solution:** Check your Gemini API usage limits in the Google Cloud Console. You may need to wait or upgrade your plan.

### Issue: Network errors
**Solution:** Check your internet connection and ensure the Gemini API is accessible from your network.

## API Usage and Costs

The Gemini 1.5 Flash model is cost-effective:
- Free tier available with generous limits
- Pay-as-you-go pricing for higher usage
- Monitor usage in Google Cloud Console

## Next Steps

1. **Fill out `aboutme.md`** with your personal information
2. **Test the chatbot** to ensure it responds with your personality
3. **Customize the system prompt** in `geminiService.ts` if needed
4. **Adjust model parameters** for different response styles
5. **Add more features** like conversation export, voice input, etc.

## File Structure

```
chatbot-ui/
├── .env                              # API key (DO NOT COMMIT)
├── .env.example                      # Template for API key
├── aboutme.md                        # Your personality data
├── src/
│   ├── services/
│   │   └── geminiService.ts         # Gemini API integration
│   ├── hooks/
│   │   └── useChat.ts               # Chat logic with Gemini
│   ├── utils/
│   │   └── errorHandler.ts          # Error handling utilities
│   └── components/
│       └── ErrorBoundary.tsx        # React error boundary
```

## Support

If you encounter issues:
1. Check the browser console for detailed error messages
2. Verify your API key is correct
3. Ensure `aboutme.md` is filled out
4. Check your internet connection
5. Review the Gemini API documentation: https://ai.google.dev/docs

---

**Made with Bob** 🤖