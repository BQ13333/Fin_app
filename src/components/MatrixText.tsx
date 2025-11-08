import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { colors, typography } from '@theme';

interface MatrixTextProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'code';
  color?: string;
  glow?: boolean;
  style?: TextStyle;
}

export const MatrixText: React.FC<MatrixTextProps> = ({
  children,
  variant = 'body',
  color = colors.text.primary,
  glow = false,
  style,
}) => {
  return (
    <Text
      style={[
        typography[variant],
        { color },
        glow && styles.glow,
        style,
      ]}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  glow: {
    textShadowColor: colors.effects.glow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});
