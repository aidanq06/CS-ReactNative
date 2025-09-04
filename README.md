# ChartSense - Real-Time Stock Sentiment Dashboard

A premium mobile application that combines real-time stock market data with AI-powered sentiment analysis to help investors make informed decisions.

## 🚀 Features

### MVP Functionality
1. **Authentication** - Secure user authentication with Supabase
2. **Stock Search** - Real-time stock search and discovery
3. **Stock Details** - Comprehensive stock information with charts
4. **Watchlist** - Personalized stock watchlist management
5. **AI Sentiment Analysis** - Advanced sentiment scoring using GPT/FinBERT
6. **Push Notifications** - Real-time alerts for price and sentiment changes

### Premium UI/UX
- **Dark Theme First** - Sophisticated dark interface inspired by Robinhood, CashApp, and OKX
- **Glass Morphism** - Modern glass effects and blur overlays
- **Smooth Animations** - Fluid transitions and micro-interactions
- **Gradient Accents** - Premium gradient color schemes
- **Haptic Feedback** - Tactile responses for better user experience

## 🛠 Tech Stack

- **Frontend**: React Native (Expo) with TypeScript
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **State Management**: Zustand
- **Navigation**: React Navigation v6
- **Charts**: React Native Chart Kit
- **AI/ML**: OpenAI GPT-3.5/4 or Hugging Face FinBERT
- **Stock Data**: Alpha Vantage, Finnhub, Polygon.io
- **News**: News API
- **Notifications**: Expo Notifications

## 📱 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd ChartSense
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env
# Edit .env with your API keys
```

4. Set up Supabase:
   - Create a new Supabase project
   - Run the SQL migrations in `supabase/migrations/`
   - Update `.env` with your Supabase credentials

5. Start the development server:
```bash
npm start
# or
expo start
```

6. Run on your device:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

## 🗂 Project Structure

```
src/
├── components/       # Reusable UI components
├── config/          # App configuration (theme, constants)
├── navigation/      # Navigation structure
├── screens/         # Screen components
│   ├── Auth/       # Authentication screens
│   ├── Home/       # Dashboard screen
│   ├── Search/     # Stock search
│   ├── StockDetail/# Stock details with charts
│   ├── Watchlist/  # User watchlist
│   ├── Alerts/     # Notifications center
│   └── Profile/    # User profile
├── services/        # API services
│   ├── supabase.ts # Database & auth
│   ├── stockApi.ts # Stock market data
│   └── sentimentAnalysis.ts # AI sentiment
├── store/          # State management
├── types/          # TypeScript definitions
└── utils/          # Utility functions
```

## 🎨 Design System

### Color Palette
- **Primary**: #00D4AA (Mint Green)
- **Accent**: #FF6B6B (Coral Red)
- **Background**: #0A0E1A (Deep Navy)
- **Surface**: rgba(255, 255, 255, 0.05)

### Typography
- **Headings**: System font, Bold
- **Body**: System font, Regular
- **Captions**: System font, Medium

## 🔑 API Keys Required

1. **Supabase**: Database and authentication
2. **Alpha Vantage**: Stock market data
3. **Finnhub**: Real-time quotes
4. **Polygon.io**: Historical data
5. **News API**: Financial news
6. **OpenAI/Hugging Face**: Sentiment analysis

## 📊 Database Schema

### Tables
- `profiles` - User profiles and settings
- `watchlists` - User stock watchlists
- `sentiment_history` - Historical sentiment data
- `notifications` - User notifications
- `notification_settings` - Notification preferences

## 🚧 Development Roadmap

### Phase 1: MVP (Current)
- [x] Project setup and architecture
- [x] Authentication flow
- [x] Basic navigation
- [ ] Stock search implementation
- [ ] Stock detail view with charts
- [ ] Watchlist functionality
- [ ] Basic sentiment analysis

### Phase 2: Enhanced Features
- [ ] Real-time price updates
- [ ] Advanced charting (candlestick, indicators)
- [ ] Social sentiment from Twitter/Reddit
- [ ] Portfolio tracking
- [ ] News aggregation

### Phase 3: Premium Features
- [ ] AI-powered insights
- [ ] Custom alerts and strategies
- [ ] Social features (follow traders)
- [ ] Advanced analytics
- [ ] Export reports

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from Robinhood, CashApp, and OKX
- Sentiment analysis powered by OpenAI/Hugging Face
- Market data provided by various financial APIs
