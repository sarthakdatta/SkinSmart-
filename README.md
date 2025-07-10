# 🧴 SkinSmart - AI-Powered Skincare Routine Generator

A Snapchat-style mobile app that helps users build personalized, affordable skincare routines using AI recommendations based on skin concerns, budget, and face analysis.

## ✨ Features

- **Snapchat-style Camera Interface** - Opens directly to camera for instant skin analysis
- **AI-Powered Recommendations** - Personalized skincare routines based on symptoms and budget
- **Affiliate Marketing Integration** - Product recommendations with affiliate links
- **Dark Theme UI** - Rich black background with purple highlights
- **Haptic Feedback** - Smooth, responsive interactions
- **No Sign-up Required** - Instant access to skincare recommendations

## 🎯 Target Audience

- Ages 13–28 (Gen Z and young millennials)
- Struggling with acne, breakouts, texture, oiliness, dryness, dark spots
- Beauty/self-care aware, active on TikTok/Instagram
- Wants instant, trusted skincare help without dermatologist visits

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SkinSmart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your phone

## 📱 App Flow

1. **Camera Screen** - Snapchat-style interface opens immediately
2. **Photo Capture** - Take 3 photos (forehead, side profile, breakouts)
3. **Symptom Selection** - Choose skin concerns with pill-style buttons
4. **Budget Input** - Select budget range ($10-$50, $50-$100, $100+)
5. **AI Analysis** - Get personalized morning & evening routines
6. **Results** - View products with affiliate links, save/share routines

## 🛠 Tech Stack

- **Frontend**: React Native (Expo)
- **Navigation**: Expo Router
- **AI Integration**: OpenRouter API (Claude 3.5 Sonnet)
- **Styling**: React Native StyleSheet
- **Icons**: Expo Vector Icons (Ionicons)
- **Haptics**: Expo Haptics
- **Camera**: Expo Camera (planned)

## 🎨 Design System

- **Colors**: Dark theme with purple (#8B5CF6) accents
- **Typography**: Inter/SF Pro Text
- **Spacing**: 12-16px minimum between elements
- **Animations**: Subtle fades and slide-ins
- **Haptics**: Enabled for all interactions

## 💰 Monetization

- **Affiliate Marketing**: Amazon, Ulta, Rakuten affiliate programs
- **Product Recommendations**: Each product includes affiliate link
- **Revenue**: Generated from product clicks/purchases

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

### Rate Limiting & API Issues

The app includes built-in protection against OpenRouter API rate limiting:

- **Automatic Fallback**: When API calls fail (429/408 errors), the app automatically uses mock data
- **Rate Limiting**: Built-in rate limiting (5 calls per minute) to prevent API abuse
- **User Control**: Toggle in Settings to enable/disable real AI recommendations
- **Mock Data**: High-quality mock recommendations when AI is unavailable

To enable real AI:
1. Set `USE_REAL_AI: true` in `config/ai.ts`
2. Add your OpenRouter API key to `.env`
3. Be aware of rate limits (429 errors) - the app will handle them gracefully

### OpenRouter API Setup

1. Sign up at [OpenRouter](https://openrouter.ai/)
2. Get your API key
3. Add to environment variables
4. Update `services/ai.ts` to use real API calls

## 📁 Project Structure

```
SkinSmart/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Camera screen (main)
│   │   └── _layout.tsx    # Tab layout
│   ├── symptoms.tsx       # Symptom selection
│   └── results.tsx        # AI recommendations
├── components/            # Reusable components
├── services/              # Business logic
│   └── ai.ts             # AI service
├── constants/             # App constants
│   └── Colors.ts         # Color scheme
└── hooks/                # Custom hooks
```

## 🚧 MVP Status

### ✅ Completed
- [x] Snapchat-style camera interface
- [x] Symptom selection with pill buttons
- [x] Budget input
- [x] AI service with mock data
- [x] Results screen with product cards
- [x] Rate limiting protection for OpenRouter API
- [x] Fallback to mock data when API fails
- [x] Affiliate link integration
- [x] Dark theme UI
- [x] Haptic feedback
- [x] Navigation flow

### 🔄 In Progress
- [ ] Real camera integration
- [ ] OpenRouter API integration
- [ ] Image analysis
- [ ] Routine saving
- [ ] Sharing functionality

### 📋 Planned
- [ ] User accounts
- [ ] Progress tracking
- [ ] Dermatologist chat bot
- [ ] Product reviews
- [ ] Routine history

## 🧪 Testing

### Manual Testing Flow

1. **Camera Screen**
   - Tap capture button 3 times
   - Verify haptic feedback
   - Check progress dots update

2. **Symptoms Screen**
   - Select multiple symptoms
   - Choose budget range
   - Verify "Generate Routine" button enables

3. **Results Screen**
   - Check loading state
   - Verify product cards display
   - Test affiliate link buttons
   - Test save/share buttons

## 📊 Success Metrics

- Time-to-first-result (<60 seconds)
- Daily scans completed
- Product link click-through rate
- Number of saved routines
- AI chat usage
- Referral/sharing rate

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## ⚠️ Disclaimer

This app provides skincare recommendations for informational purposes only. It is not a substitute for professional medical advice. For serious skin conditions, consult a licensed dermatologist.

## 🆘 Support

For support, email support@skinsmart.app or create an issue in this repository.

---

**Built with ❤️ for the skincare community**
