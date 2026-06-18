# Personal AI Chatbot

A modern, personality-based chatbot built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 Beautiful, modern UI with dark/light mode
- 💬 Real-time chat interface with smooth animations
- 🤖 Personality-based responses (ready for customization)
- 📱 Fully responsive design
- ⚡ Fast and lightweight
- 🎯 TypeScript for type safety
- 🎭 Framer Motion animations

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd chatbot-ui
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Customization

### Adding Your Personality Data

Edit the `src/data/about-me.json` file with your personal information:

```json
{
  "name": "Your Name",
  "bio": "Your bio",
  "interests": ["Interest 1", "Interest 2"],
  "skills": ["Skill 1", "Skill 2"],
  "experience": ["Experience 1", "Experience 2"],
  "personality_traits": ["Trait 1", "Trait 2"]
}
```

### Enhancing Bot Responses

The current bot uses placeholder responses. To make it truly personality-based:

1. **Option 1: Simple Rule-Based**
   - Edit `src/hooks/useChat.ts`
   - Modify the `generateBotResponse` function
   - Add keyword matching based on your personality data

2. **Option 2: AI-Powered (Recommended)**
   - Integrate OpenAI API or similar
   - Create a prompt that includes your personality data
   - Generate contextual responses based on your information

Example integration with OpenAI:

```typescript
// In src/hooks/useChat.ts
import personalityData from '../data/about-me.json';

async function generateBotResponse(userMessage: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are ${personalityData.name}. ${personalityData.bio}. 
                   Your interests include: ${personalityData.interests.join(', ')}.
                   Your skills are: ${personalityData.skills.join(', ')}.
                   Respond as if you are this person, using their personality and experiences.`
        },
        {
          role: 'user',
          content: userMessage
        }
      ]
    })
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
}
```

## Project Structure

```
chatbot-ui/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # App header with theme toggle
│   │   ├── ChatInterface.tsx # Main chat display area
│   │   ├── MessageBubble.tsx # Individual message component
│   │   ├── TypingIndicator.tsx # Bot typing animation
│   │   └── InputArea.tsx    # Message input field
│   ├── hooks/
│   │   └── useChat.ts       # Chat logic and state management
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   ├── data/
│   │   └── about-me.json    # Your personality data
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization Tips

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

### Animations
Modify animation settings in `tailwind.config.js` or component files using Framer Motion.

### Layout
Adjust component layouts in their respective files under `src/components/`.

## Next Steps

1. ✅ UI is complete and functional
2. 📝 Add your personal information to `about-me.json`
3. 🤖 Integrate AI API for intelligent responses (optional)
4. 🚀 Deploy to Vercel, Netlify, or your preferred platform

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the 'dist' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Deploy the 'dist' folder
```

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
