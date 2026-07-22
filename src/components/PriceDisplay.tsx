import React from "react";
import { View, StyleSheet } from "react-native";
import { MatrixText } from "./MatrixText";
import { colors, spacing } from "@theme";

interface PriceDisplayProps {
  price: number;
  change: number;
  changePercent: number;
  size?: "small" | "medium" | "large";
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  change,
  changePercent,
  size = "medium",
}) => {
  const isPositive = change >= 0;
  const color = isPositive ? colors.chart.positive : colors.chart.negative;
  const symbol = isPositive ? "+" : "";

  const getPriceSize = () => {
    switch (size) {
      case "small":
        return 16;
      case "large":
        return 32;
      default:
        return 24;
    }
  };

  const getChangeSize = () => {
    switch (size) {
      case "small":
        return 12;
      case "large":
        return 16;
      default:
        return 14;
    }
  };

  return (
    <View style={styles.container}>
      <MatrixText variant="h3" glow style={{ fontSize: getPriceSize() }}>
        $
        {price.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </MatrixText>
      <View style={styles.changeContainer}>
        <MatrixText
          variant="body"
          color={color}
          style={{ fontSize: getChangeSize() }}
        >
          {symbol}${Math.abs(change).toFixed(2)}
        </MatrixText>
        <MatrixText
          variant="body"
          color={color}
          style={[styles.percent, { fontSize: getChangeSize() }]}
        >
          ({symbol}
          {changePercent.toFixed(2)}%)
        </MatrixText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  changeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  percent: {
    opacity: 0.8,
  },
});
