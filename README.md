# Matrix Finance

An open-source Expo and React Native reference app for exploring portfolio, quantitative-analysis, fundamental-metrics, and market-news interfaces through a Neo-Matrix visual system.

> [!IMPORTANT]
> Matrix Finance is an early-stage UI prototype. It currently uses deterministic mock data and simulated signals; it does not provide live market data, AI-generated investment advice, or trading functionality.

## Features

### 🟢 Neo-Matrix UI/UX

- Futuristic green neon color scheme inspired by The Matrix
- Glowing text and card effects with custom shadows
- Animated background with floating particles and grid patterns
- Monospace typography for authentic terminal aesthetics
- Smooth transitions and visual feedback

### 📊 Dashboard

- **Portfolio Overview**: Sample portfolio valuation with P&L presentation
- **Market Indices**: Mock data for S&P 500, NASDAQ, DOW, and VIX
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
- **Trading Signals**: Demonstration buy/sell/neutral signals with strength indicators
- **Multi-Symbol Support**: Quick switching between different stocks

### 📈 Financial Analysis

- **Fundamental Metrics**:
  - Valuation: P/E Ratio, EPS, Market Cap, Dividend Yield
  - Profitability: Gross/Operating/Net Margins, ROE, ROA
  - Liquidity: Current Ratio, Quick Ratio, Debt-to-Equity
- **Stock Screener**: Filter stocks by custom criteria
- **Top Gainers/Losers**: Sample market-mover presentation

### 📰 Macro News Feed

- **Categorized News**: Macro, Markets, Crypto, Policy, Earnings
- **Sentiment Analysis**: Positive/Negative/Neutral classification
- **Relevance Scoring**: Simulated relevance ratings
- **Market Summary**: Overall sentiment and volatility indicators
- **Breaking News Ticker**: Demonstration ticker for market events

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

- Node.js 20+
- npm
- iOS Simulator (macOS) or Android Studio (for Android)

### Setup

1. **Install dependencies**:

```bash
npm ci
```

2. **Start the development server**:

```bash
npm start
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
- **◈ NEWS**: Mock news feed with sentiment presentation

## Quality checks

Run the same validation used by continuous integration:

```bash
npm run validate
```

This checks formatting, TypeScript, ESLint, and a production web export.

### Customization

#### Theme Colors

Edit `src/theme/colors.ts` to customize the color scheme:

```typescript
export const colors = {
  matrix: {
    primary: "#00FF41", // Change primary neon green
    secondary: "#008F11", // Adjust secondary green
    // ...
  },
};
```

#### Mock Data

Replace mock data in `src/utils/mockData.ts` with real API calls:

```typescript
// Example: Connect to real financial API
import axios from "axios";

export const fetchPortfolio = async () => {
  const response = await axios.get("YOUR_API_ENDPOINT");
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

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, validation, and pull-request guidance.

## License

This project is available under the [MIT License](LICENSE).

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

For sensitive security reports, follow [SECURITY.md](SECURITY.md).

---

**Built with ❤️ and 🟢 by the Matrix Finance team**
