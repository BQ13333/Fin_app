import { TextStyle } from "react-native";

export const fonts = {
  // Use monospace for matrix effect
  mono: {
    regular: "Courier",
    bold: "Courier-Bold",
  },
};

export const typography: Record<string, TextStyle> = {
  h1: {
    fontFamily: fonts.mono.bold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  h2: {
    fontFamily: fonts.mono.bold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  h3: {
    fontFamily: fonts.mono.bold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: 1,
  },
  h4: {
    fontFamily: fonts.mono.regular,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0.5,
  },
  body: {
    fontFamily: fonts.mono.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.25,
  },
  caption: {
    fontFamily: fonts.mono.regular,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.4,
  },
  code: {
    fontFamily: fonts.mono.regular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
  },
};
