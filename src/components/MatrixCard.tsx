import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '@theme';

interface MatrixCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  glow?: boolean;
  variant?: 'default' | 'highlight';
}

export const MatrixCard: React.FC<MatrixCardProps> = ({
  children,
  style,
  glow = false,
  variant = 'default',
}) => {
  return (
    <View style={[styles.container, glow && styles.glowContainer, style]}>
      <LinearGradient
        colors={
          variant === 'highlight'
            ? ['rgba(0, 255, 65, 0.15)', 'rgba(0, 255, 65, 0.05)']
            : ['rgba(0, 255, 65, 0.08)', 'rgba(0, 255, 65, 0.02)']
        }
        style={styles.gradient}
      >
        <View style={styles.border}>
          <View style={styles.content}>{children}</View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  glowContainer: {
    shadowColor: colors.effects.glow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 8,
  },
  gradient: {
    borderRadius: borderRadius.lg,
  },
  border: {
    borderWidth: 1,
    borderColor: colors.matrix.primary,
    borderRadius: borderRadius.lg,
    padding: 1,
  },
  content: {
    padding: spacing.md,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: borderRadius.lg - 1,
  },
});
