// AI Configuration for SkinSmart
// Set your OpenRouter API key here to enable real AI recommendations

export const AI_CONFIG = {
  // Get your API key from: https://openrouter.ai/keys
  OPENROUTER_API_KEY: process.env.EXPO_PUBLIC_OPENROUTER_API_KEY || '',
  
  // AI Model to use (free options available)
  // Free models: deepseek/deepseek-chat-v3-0324:free, meta-llama/llama-3.1-8b-instruct:free
  // Paid models: anthropic/claude-3.5-sonnet, openai/gpt-4
  MODEL: 'deepseek/deepseek-chat-v3-0324:free',
  
  // Enable/disable real AI (set to false to use mock data)
  // Set to false to avoid rate limiting issues
  USE_REAL_AI: false, // Temporarily disabled due to rate limiting
  
  // Rate limiting settings
  RATE_LIMIT_WINDOW: 60000, // 1 minute in milliseconds
  MAX_CALLS_PER_WINDOW: 5, // Reduced from 10 to 5 to be more conservative
  
  // API settings
  MAX_TOKENS: 1000,
  TEMPERATURE: 0.7,
  TOP_P: 0.9,
};

// Instructions for setting up OpenRouter:
// 1. Go to https://openrouter.ai/keys
// 2. Create an account and get your API key
// 3. Add the key to your .env file: EXPO_PUBLIC_OPENROUTER_API_KEY=your_key_here
// 4. Restart your development server 