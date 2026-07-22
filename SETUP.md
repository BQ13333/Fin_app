# Matrix Finance - Quick Setup Guide

## Getting Started in 5 Minutes

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
```

This will open Expo DevTools in your browser.

### 3. Run on Device

**Option A: Physical Device**

1. Install "Expo Go" app from App Store (iOS) or Google Play (Android)
2. Scan the QR code from the terminal or DevTools
3. The app will load on your device

**Option B: Simulator/Emulator**

- **iOS**: Press `i` (requires Xcode on macOS)
- **Android**: Press `a` (requires Android Studio)
- **Web**: Press `w` (opens in browser)

## What You'll See

The app has 4 main sections accessible via bottom tabs:

### ⬢ DASHBOARD

- Your portfolio value and performance
- Market indices (S&P 500, NASDAQ, etc.)
- Individual stock holdings with metrics

### ∑ QUANT

- Technical indicators (RSI, MACD, Moving Averages)
- Bollinger Bands visualization
- Trading signals with strength indicators
- Volatility metrics (ATR)

### ⚡ ANALYSIS

- Fundamental metrics (P/E, EPS, ROE, etc.)
- Profitability analysis
- Liquidity ratios
- Stock screener with filters
- Top gainers and losers

### ◈ NEWS

- Categorized news feed (Macro, Markets, Crypto, Policy)
- Sentiment analysis on articles
- Relevance scoring
- Breaking news ticker

## Customization

### Change the Color Scheme

Edit `src/theme/colors.ts`:

```typescript
export const colors = {
  matrix: {
    primary: "#00FF41", // Your primary color
    secondary: "#008F11", // Your secondary color
  },
};
```

### Add Real Data

The app currently uses mock data from `src/utils/mockData.ts`. To integrate real APIs:

1. **For Market Data**: Use Alpha Vantage, IEX Cloud, or Yahoo Finance API
2. **For News**: Use NewsAPI, Polygon.io, or Benzinga
3. **For Calculations**: Implement TA-Lib or similar libraries

Example API integration:

```typescript
// src/services/marketData.ts
import axios from "axios";

export const fetchStockPrice = async (symbol: string) => {
  const response = await axios.get(`https://api.example.com/stock/${symbol}`);
  return response.data;
};
```

### Modify UI Components

All custom components are in `src/components/`:

- `MatrixText.tsx` - Styled text with glow effects
- `MatrixCard.tsx` - Cards with borders and gradients
- `MatrixButton.tsx` - Interactive buttons
- `MatrixBackground.tsx` - Animated background
- `PriceDisplay.tsx` - Price formatting with colors
- `StockCard.tsx` - Stock information cards

## Troubleshooting

### TypeScript Errors

```bash
npm run type-check
```

### Clear Cache

```bash
expo start -c
```

### Module Resolution Issues

```bash
rm -rf node_modules
npm install
```

### iOS Build Issues

```bash
cd ios && pod install && cd ..
```

## Project Structure Quick Reference

```
app/              → Navigation and routing
src/components/   → Reusable UI components
src/screens/      → Main screen components
src/theme/        → Colors, typography, spacing
src/types/        → TypeScript definitions
src/utils/        → Helper functions and mock data
```

## Key Files

- `app.json` - Expo configuration
- `tsconfig.json` - TypeScript settings
- `babel.config.js` - Babel configuration
- `package.json` - Dependencies and scripts

## Next Steps

1. Replace mock data with real API calls
2. Add authentication (if needed)
3. Implement data persistence (AsyncStorage)
4. Add push notifications for price alerts
5. Create custom splash screen and app icon
6. Build for production:
   ```bash
   expo build:ios
   expo build:android
   ```

## Need Help?

- Check the main README.md for detailed documentation
- Review the code comments in each file
- Check Expo documentation: https://docs.expo.dev
- React Native docs: https://reactnavigation.org

---

Enjoy building with Matrix Finance! 🟢
