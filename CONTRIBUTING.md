# Contributing to Matrix Finance

Thank you for helping improve Matrix Finance. The project welcomes focused fixes, accessibility improvements, documentation, tests, and well-scoped feature work.

## Local setup

1. Fork and clone the repository.
2. Install Node.js 20 or newer.
3. Run `npm ci`.
4. Run `npm start` for the Expo development server.

## Before opening a pull request

Run the full validation suite:

```bash
npm run validate
```

Keep pull requests focused, explain the user-facing effect, and include screenshots for visual changes. Do not commit API keys, credentials, private financial data, generated build output, or `.env` files.

## Data and financial claims

The repository currently uses mock financial data. Clearly label new sample data and simulated signals. Features that introduce live data must document the provider, licensing constraints, rate limits, failure behavior, and secure credential setup. Nothing in the app should be described as financial advice.
