# Matrix Finance App

A cutting-edge financial mobile application with a futuristic Neo-Matrix aesthetic, featuring quantitative analysis, fundamental financial metrics, and real-time macro news.

## Features

### 🟢 Neo-Matrix UI/UX
- Futuristic green neon color scheme inspired by The Matrix
- Glowing text and card effects with custom shadows
- Animated background with floating particles and grid patterns
- Monospace typography for authentic terminal aesthetics
- Smooth transitions and visual feedback

### 📊 Dashboard
- **Portfolio Overview**: Real-time portfolio valuation with P&L tracking
- **Market Indices**: Live updates for S&P 500, NASDAQ, DOW, and VIX
- **Holdings Breakdown**: Detailed view of individual assets with metrics
- **Performance Analytics**: Track gains/losses across your portfolio

### 🔢 Quant Analysis
- **Technical Indicators**:
  - RSI (Relative Strength Index) with visual zones
  - MACD (Moving Average Convergence Divergence)
  - Simple Moving Averages (20, 50, 200-day)
  - Exponential Moving Averages (12, 26-day)
  - Bollinger Bands (Upper, Middle, Lower)
  - ATR (Average True Range) for volatility
- **Trading Signals**: AI-powered buy/sell/neutral signals with strength indicators
- **Multi-Symbol Support**: Quick switching between different stocks

### 📈 Financial Analysis
- **Fundamental Metrics**:
  - Valuation: P/E Ratio, EPS, Market Cap, Dividend Yield
  - Profitability: Gross/Operating/Net Margins, ROE, ROA
  - Liquidity: Current Ratio, Quick Ratio, Debt-to-Equity
- **Stock Screener**: Filter stocks by custom criteria
- **Top Gainers/Losers**: Real-time movers in the market

### 📰 Macro News Feed
- **Categorized News**: Macro, Markets, Crypto, Policy, Earnings
- **Sentiment Analysis**: Positive/Negative/Neutral classification
- **Relevance Scoring**: AI-powered relevance ratings
- **Market Summary**: Overall sentiment and volatility indicators
- **Breaking News Ticker**: Continuous updates on market events

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: Expo Router with tab-based navigation
- **UI Components**: Custom Matrix-themed component library
- **Animations**: React Native Reanimated
- **Gradients**: Expo Linear Gradient
- **Charts**: Victory Native (ready for integration)
- **Date Utils**: date-fns

## Project Structure

```
Fin_app/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── _layout.tsx    # Tab layout configuration
│   │   ├── index.tsx      # Dashboard (home)
│   │   ├── quant.tsx      # Quant Analysis
│   │   ├── analysis.tsx   # Financial Analysis
│   │   └── news.tsx       # News Feed
│   └── _layout.tsx        # Root layout
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── MatrixText.tsx
│   │   ├── MatrixCard.tsx
│   │   ├── MatrixButton.tsx
│   │   ├── MatrixBackground.tsx
│   │   ├── PriceDisplay.tsx
│   │   └── StockCard.tsx
│   ├── screens/           # Screen components
│   │   ├── DashboardScreen.tsx
│   │   ├── QuantScreen.tsx
│   │   ├── AnalysisScreen.tsx
│   │   └── NewsScreen.tsx
│   ├── theme/             # Design system
│   │   ├── colors.ts      # Matrix color palette
│   │   ├── typography.ts  # Font styles
│   │   ├── spacing.ts     # Spacing & shadows
│   │   └── index.ts       # Theme exports
│   ├── types/             # TypeScript definitions
│   │   └── index.ts
│   └── utils/             # Utilities
│       └── mockData.ts    # Sample data
├── assets/                # Images and icons
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
└── babel.config.js       # Babel configuration
```

## Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (macOS) or Android Studio (for Android)

### Setup

1. **Install dependencies**:
```bash
npm install
# or
yarn install
```

2. **Start the development server**:
```bash
npm start
# or
expo start
```

3. **Run on device/emulator**:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on physical device

## Usage

### Navigation
The app features a bottom tab bar with four main sections:
- **⬢ DASHBOARD**: Portfolio overview and market indices
- **∑ QUANT**: Technical analysis and trading signals
- **⚡ ANALYSIS**: Fundamental metrics and stock screener
- **◈ NEWS**: Real-time news feed with sentiment analysis

### Customization

#### Theme Colors
Edit `src/theme/colors.ts` to customize the color scheme:
```typescript
export const colors = {
  matrix: {
    primary: '#00FF41',    // Change primary neon green
    secondary: '#008F11',  // Adjust secondary green
    // ...
  }
}
```

#### Mock Data
Replace mock data in `src/utils/mockData.ts` with real API calls:
```typescript
// Example: Connect to real financial API
import axios from 'axios';

export const fetchPortfolio = async () => {
  const response = await axios.get('YOUR_API_ENDPOINT');
  return response.data;
};
```

## API Integration (Future)

This app uses mock data for demonstration. To connect real data:

1. **Market Data**: Alpha Vantage, IEX Cloud, Yahoo Finance API
2. **News Feed**: NewsAPI, Polygon.io, Benzinga
3. **Quant Calculations**: TA-Lib, Tulip Indicators
4. **Sentiment Analysis**: AWS Comprehend, Google NLP

## Performance Optimizations

- Lazy loading for heavy components
- Memoization with React.memo for list items
- Virtualized lists for long scrolling content
- Optimized re-renders with useMemo/useCallback
- Background gradient caching

## Design Philosophy

The Matrix Finance App embraces a cyberpunk aesthetic:
- **Monospace Fonts**: Courier for that terminal/hacker vibe
- **Neon Glow Effects**: Green shadows and highlights
- **Dark Theme**: Pure black backgrounds with green accents
- **Grid Patterns**: Subtle background grids for depth
- **Uppercase Text**: Headers in uppercase for impact
- **Technical Nomenclature**: Bracket-style labels like [MARKET_DATA]

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Roadmap

- [ ] Real-time WebSocket integration for live prices
- [ ] Interactive charts with pinch-to-zoom
- [ ] Push notifications for price alerts
- [ ] Watchlist management
- [ ] Historical portfolio performance graphs
- [ ] Advanced filtering and sorting
- [ ] Dark mode toggle (darker variant)
- [ ] Multi-language support
- [ ] Export data to CSV/PDF
- [ ] Social features and community signals

## Support

For issues, questions, or contributions, please open an issue on GitHub.

---

**Built with ❤️ and 🟢 by the Matrix Finance team**
