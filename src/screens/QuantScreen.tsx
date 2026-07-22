import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import {
  MatrixBackground,
  MatrixText,
  MatrixCard,
  MatrixButton,
} from "@components";
import { colors, spacing } from "@theme";
import { mockQuantData } from "@utils/mockData";

export const QuantScreen: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL");
  const { rsi, macd, sma, ema, bollingerBands, atr, volume, signals } =
    mockQuantData;

  const getSignalColor = (signal: "buy" | "sell" | "neutral") => {
    switch (signal) {
      case "buy":
        return colors.chart.positive;
      case "sell":
        return colors.chart.negative;
      default:
        return colors.chart.neutral;
    }
  };

  const getSignalStrengthBar = (strength: number) => {
    return (
      <View style={styles.strengthBar}>
        <View
          style={[
            styles.strengthFill,
            {
              width: `${strength}%`,
              backgroundColor:
                strength > 70
                  ? colors.chart.positive
                  : strength > 40
                    ? colors.chart.neutral
                    : colors.chart.negative,
            },
          ]}
        />
      </View>
    );
  };

  return (
    <MatrixBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <MatrixText variant="h2" glow>
            [QUANT_ANALYSIS]
          </MatrixText>
          <MatrixText variant="caption" color={colors.text.secondary}>
            ALGORITHMIC TRADING SIGNALS
          </MatrixText>
        </View>

        {/* Symbol Selector */}
        <View style={styles.symbolSelector}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {["AAPL", "TSLA", "NVDA", "MSFT", "AMD"].map((symbol) => (
              <MatrixButton
                key={symbol}
                title={symbol}
                onPress={() => setSelectedSymbol(symbol)}
                variant={selectedSymbol === symbol ? "primary" : "outline"}
                size="small"
                style={styles.symbolButton}
              />
            ))}
          </ScrollView>
        </View>

        {/* Trading Signals Overview */}
        <MatrixCard style={styles.card} glow variant="highlight">
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} TRADING_SIGNALS
          </MatrixText>
          {signals.map((signal, index) => (
            <View key={index} style={styles.signalRow}>
              <View style={styles.signalInfo}>
                <MatrixText variant="body" color={colors.text.primary}>
                  {signal.name}
                </MatrixText>
                <MatrixText
                  variant="caption"
                  color={getSignalColor(signal.signal)}
                  style={styles.signalLabel}
                >
                  [{signal.signal.toUpperCase()}]
                </MatrixText>
              </View>
              <View style={styles.signalStrength}>
                {getSignalStrengthBar(signal.strength)}
                <MatrixText variant="caption" color={colors.text.secondary}>
                  {signal.strength}%
                </MatrixText>
              </View>
            </View>
          ))}
        </MatrixCard>

        {/* RSI Indicator */}
        <MatrixCard style={styles.card} glow>
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} RSI_INDICATOR
          </MatrixText>
          <View style={styles.indicatorValue}>
            <MatrixText variant="h1" glow style={styles.largeValue}>
              {rsi.toFixed(2)}
            </MatrixText>
            <View style={styles.rsiBar}>
              <View style={styles.rsiZones}>
                <View style={[styles.zone, styles.oversoldZone]} />
                <View style={[styles.zone, styles.neutralZone]} />
                <View style={[styles.zone, styles.overboughtZone]} />
              </View>
              <View style={[styles.rsiMarker, { left: `${rsi}%` }]} />
            </View>
            <View style={styles.rsiLabels}>
              <MatrixText variant="caption" color={colors.chart.negative}>
                OVERSOLD (30)
              </MatrixText>
              <MatrixText variant="caption" color={colors.chart.neutral}>
                NEUTRAL (50)
              </MatrixText>
              <MatrixText variant="caption" color={colors.chart.positive}>
                OVERBOUGHT (70)
              </MatrixText>
            </View>
          </View>
        </MatrixCard>

        {/* MACD */}
        <MatrixCard style={styles.card} glow>
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} MACD_INDICATOR
          </MatrixText>
          <View style={styles.macdContainer}>
            <View style={styles.macdRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                MACD LINE
              </MatrixText>
              <MatrixText variant="h4" glow>
                {macd.value.toFixed(2)}
              </MatrixText>
            </View>
            <View style={styles.macdRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                SIGNAL LINE
              </MatrixText>
              <MatrixText variant="h4" color={colors.text.secondary}>
                {macd.signal.toFixed(2)}
              </MatrixText>
            </View>
            <View style={styles.macdRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                HISTOGRAM
              </MatrixText>
              <MatrixText
                variant="h4"
                color={
                  macd.histogram >= 0
                    ? colors.chart.positive
                    : colors.chart.negative
                }
              >
                {macd.histogram.toFixed(2)}
              </MatrixText>
            </View>
          </View>
        </MatrixCard>

        {/* Moving Averages */}
        <MatrixCard style={styles.card} glow>
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} MOVING_AVERAGES
          </MatrixText>
          <View style={styles.maContainer}>
            <View style={styles.maSection}>
              <MatrixText
                variant="body"
                color={colors.text.secondary}
                style={styles.maLabel}
              >
                SIMPLE (SMA)
              </MatrixText>
              {sma.map((item, index) => (
                <View key={index} style={styles.maRow}>
                  <MatrixText variant="caption" color={colors.text.tertiary}>
                    {item.period}-DAY
                  </MatrixText>
                  <MatrixText variant="body" glow>
                    ${item.value.toFixed(2)}
                  </MatrixText>
                </View>
              ))}
            </View>
            <View style={styles.maSection}>
              <MatrixText
                variant="body"
                color={colors.text.secondary}
                style={styles.maLabel}
              >
                EXPONENTIAL (EMA)
              </MatrixText>
              {ema.map((item, index) => (
                <View key={index} style={styles.maRow}>
                  <MatrixText variant="caption" color={colors.text.tertiary}>
                    {item.period}-DAY
                  </MatrixText>
                  <MatrixText variant="body" glow>
                    ${item.value.toFixed(2)}
                  </MatrixText>
                </View>
              ))}
            </View>
          </View>
        </MatrixCard>

        {/* Bollinger Bands */}
        <MatrixCard style={styles.card} glow>
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} BOLLINGER_BANDS
          </MatrixText>
          <View style={styles.bbContainer}>
            <View style={styles.bbRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                UPPER BAND
              </MatrixText>
              <MatrixText variant="h4" color={colors.chart.positive}>
                ${bollingerBands.upper.toFixed(2)}
              </MatrixText>
            </View>
            <View style={styles.bbRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                MIDDLE BAND
              </MatrixText>
              <MatrixText variant="h4" glow>
                ${bollingerBands.middle.toFixed(2)}
              </MatrixText>
            </View>
            <View style={styles.bbRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                LOWER BAND
              </MatrixText>
              <MatrixText variant="h4" color={colors.chart.negative}>
                ${bollingerBands.lower.toFixed(2)}
              </MatrixText>
            </View>
          </View>
        </MatrixCard>

        {/* Additional Metrics */}
        <MatrixCard style={styles.card} glow>
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} VOLATILITY_&_VOLUME
          </MatrixText>
          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                ATR (VOLATILITY)
              </MatrixText>
              <MatrixText variant="h3" glow>
                {atr.toFixed(2)}
              </MatrixText>
            </View>
            <View style={styles.metricItem}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                VOLUME
              </MatrixText>
              <MatrixText variant="h3" glow>
                {(volume / 1000000).toFixed(1)}M
              </MatrixText>
            </View>
          </View>
        </MatrixCard>

        <View style={styles.footer} />
      </ScrollView>
    </MatrixBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
  },
  header: {
    paddingVertical: spacing.xl,
    alignItems: "center",
    gap: spacing.xs,
  },
  symbolSelector: {
    marginBottom: spacing.lg,
  },
  symbolButton: {
    marginRight: spacing.sm,
  },
  card: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    marginBottom: spacing.md,
  },
  signalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 255, 65, 0.1)",
  },
  signalInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    flex: 1,
  },
  signalLabel: {
    fontWeight: "bold",
  },
  signalStrength: {
    alignItems: "flex-end",
    gap: spacing.xs,
    width: 100,
  },
  strengthBar: {
    width: "100%",
    height: 6,
    backgroundColor: "rgba(0, 255, 65, 0.1)",
    borderRadius: 3,
    overflow: "hidden",
  },
  strengthFill: {
    height: "100%",
    borderRadius: 3,
  },
  indicatorValue: {
    alignItems: "center",
    gap: spacing.lg,
  },
  largeValue: {
    fontSize: 48,
  },
  rsiBar: {
    width: "100%",
    height: 40,
    position: "relative",
  },
  rsiZones: {
    flexDirection: "row",
    height: "100%",
  },
  zone: {
    flex: 1,
    opacity: 0.3,
  },
  oversoldZone: {
    backgroundColor: colors.chart.negative,
  },
  neutralZone: {
    backgroundColor: colors.chart.neutral,
  },
  overboughtZone: {
    backgroundColor: colors.chart.positive,
  },
  rsiMarker: {
    position: "absolute",
    top: 0,
    width: 4,
    height: "100%",
    backgroundColor: colors.matrix.primary,
    shadowColor: colors.effects.glow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  rsiLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  macdContainer: {
    gap: spacing.md,
  },
  macdRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  maContainer: {
    flexDirection: "row",
    gap: spacing.lg,
  },
  maSection: {
    flex: 1,
    gap: spacing.sm,
  },
  maLabel: {
    marginBottom: spacing.xs,
  },
  maRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bbContainer: {
    gap: spacing.md,
  },
  bbRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metricsGrid: {
    flexDirection: "row",
    gap: spacing.lg,
  },
  metricItem: {
    flex: 1,
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: "rgba(0, 255, 65, 0.05)",
    borderRadius: spacing.sm,
  },
  footer: {
    height: spacing.xl,
  },
});
