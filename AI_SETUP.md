# 🤖 AI Integration Setup Guide

SkinSmart now includes real AI-powered skincare recommendations using OpenRouter! Here's how to set it up:

## 🚀 Quick Setup

### 1. Get Your OpenRouter API Key
1. Go to [OpenRouter](https://openrouter.ai/keys)
2. Create an account (free)
3. Generate an API key
4. Copy your API key

### 2. Configure Your App
1. Create a `.env` file in your project root (if it doesn't exist)
2. Add your API key:
   ```
   EXPO_PUBLIC_OPENROUTER_API_KEY=your_api_key_here
   ```
3. Restart your development server

### 3. Test the Integration
1. Run your app: `npm start`
2. Go through the symptoms selection
3. Check the results screen for AI insights

## 🤖 Model Selection

### Free Models (Recommended)
- **DeepSeek Chat v3**: `deepseek/deepseek-chat-v3-0324:free`
- **Llama 3.1 8B**: `meta-llama/llama-3.1-8b-instruct:free`
- **Mistral 7B**: `mistralai/mistral-7b-instruct:free`

### Paid Models (Higher Quality)
- **Claude 3.5 Sonnet**: `anthropic/claude-3.5-sonnet`
- **GPT-4**: `openai/gpt-4`

### Change Model
Edit `config/ai.ts` and change the `MODEL` value to your preferred model.

## 🔧 How It Works

### AI Features
- **Personalized Analysis**: AI analyzes your skin concerns and provides custom insights
- **Smart Product Selection**: AI helps choose the best products for your specific needs
- **Expert Tips**: AI-generated skincare advice based on your concerns
- **Fallback System**: If AI is unavailable, the app uses intelligent mock data

### AI Models Used
- **Primary**: DeepSeek Chat v3 (free via OpenRouter)
- **Alternative Free Models**: Llama 3.1 8B Instruct, Mistral 7B
- **Paid Options**: Claude 3.5 Sonnet, GPT-4
- **Fallback**: Intelligent mock recommendations

### What the AI Analyzes
- Skin concerns and symptoms
- Budget constraints
- Additional user notes
- Product compatibility
- Ingredient recommendations

## 💡 AI Capabilities

### Smart Recommendations
- **Symptom Matching**: AI matches products to specific skin concerns
- **Budget Optimization**: Suggests products within your price range
- **Ingredient Analysis**: Recommends beneficial ingredients and warns about irritants
- **Routine Optimization**: Creates balanced morning and evening routines

### Personalized Insights
- **Skin Analysis**: Brief analysis of your specific concerns
- **Key Ingredients**: What to look for in products
- **Avoid List**: Ingredients that might irritate your skin
- **Custom Tips**: Personalized advice for your skin type

## 🔒 Privacy & Security

- **No Data Storage**: Your skin concerns are not stored permanently
- **Secure API**: All communication with OpenRouter is encrypted
- **Local Processing**: Sensitive data stays on your device
- **Optional AI**: You can use the app without AI (mock data mode)

## 🛠️ Troubleshooting

### AI Not Working?
1. **Check API Key**: Ensure your OpenRouter API key is correct
2. **Environment Variables**: Make sure `.env` file is in the project root
3. **Restart Server**: Restart your development server after adding the key
4. **Check Console**: Look for error messages in the console

### Fallback Mode
If AI is unavailable, the app automatically uses intelligent mock data that:
- Matches products to symptoms
- Respects budget constraints
- Provides helpful tips
- Maintains the same user experience

## 📊 Cost Considerations

### OpenRouter Pricing
- **Free Models**: Unlimited requests (DeepSeek, Llama, Mistral)
- **Paid Models**: Claude 3.5 Sonnet, GPT-4 (pay-per-use)
- **Free Tier**: 10,000 requests/month for paid models

### Estimated Costs
- **Development**: $0/month (using free models)
- **Production**: $0/month (using free models)
- **Paid Models**: ~$0.001-0.005 per recommendation

## 🎯 Next Steps

1. **Test the Integration**: Try different skin concerns and budgets
2. **Monitor Usage**: Check your OpenRouter dashboard for usage stats
3. **Optimize Prompts**: Fine-tune the AI prompts in `services/ai.ts`
4. **Add More Products**: Expand the product database with more options

## 📞 Support

If you need help with the AI integration:
1. Check the console for error messages
2. Verify your API key is working
3. Test with the OpenRouter dashboard
4. Review the AI service code in `services/ai.ts`

---

**Note**: The AI integration is designed to be robust and user-friendly. Even if AI is unavailable, users will still get helpful, personalized recommendations! 