import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { MatrixCard } from './MatrixCard';
import { MatrixText } from './MatrixText';
import { PriceDisplay } from './PriceDisplay';
import { Stock } from '@types';
import { spacing, colors } from '@theme';

interface StockCardProps {
  stock: Stock;
  onPress?: () => void;
}

export const StockCard: React.FC<StockCardProps> = ({ stock, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <MatrixCard style={styles.card} glow>
        <View style={styles.header}>
          <View style={styles.symbolContainer}>
            <MatrixText variant="h4" glow>
              {stock.symbol}
            </MatrixText>
            <MatrixText variant="caption" color={colors.text.secondary}>
              {stock.name}
            </MatrixText>
          </View>
          <PriceDisplay
            price={stock.price}
            change={stock.change}
            changePercent={stock.changePercent}
            size="small"
          />
        </View>

        <View style={styles.metrics}>
          <View style={styles.metric}>
            <MatrixText variant="caption" color={colors.text.tertiary}>
              VOLUME
            </MatrixText>
            <MatrixText variant="body" color={colors.text.secondary}>
              {(stock.volume / 1000000).toFixed(2)}M
            </MatrixText>
          </View>
          <View style={styles.metric}>
            <MatrixText variant="caption" color={colors.text.tertiary}>
              MKT CAP
            </MatrixText>
            <MatrixText variant="body" color={colors.text.secondary}>
              ${(stock.marketCap / 1000000000).toFixed(2)}B
            </MatrixText>
          </View>
        </View>
      </MatrixCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  symbolContainer: {
    gap: spacing.xs,
  },
  metrics: {
    flexDirection: 'row',
    gap: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 255, 65, 0.2)',
  },
  metric: {
    gap: spacing.xs,
  },
});
