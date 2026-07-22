import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import {
  MatrixBackground,
  MatrixText,
  MatrixCard,
  MatrixButton,
} from "@components";
import { colors, spacing } from "@theme";
import { mockFinancialMetrics, mockMarketData } from "@utils/mockData";

export const AnalysisScreen: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState("AAPL");
  const metrics = mockFinancialMetrics;
  const { topGainers, topLosers } = mockMarketData;

  const renderMetricRow = (
    label: string,
    value: string | number,
    highlight = false,
  ) => (
    <View style={styles.metricRow}>
      <MatrixText variant="caption" color={colors.text.tertiary}>
        {label}
      </MatrixText>
      <MatrixText
        variant="body"
        color={highlight ? colors.matrix.primary : colors.text.secondary}
        glow={highlight}
      >
        {value}
      </MatrixText>
    </View>
  );

  return (
    <MatrixBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <MatrixText variant="h2" glow>
            [FINANCIAL_ANALYSIS]
          </MatrixText>
          <MatrixText variant="caption" color={colors.text.secondary}>
            FUNDAMENTAL METRICS & SCREENER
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

        {/* Valuation Metrics */}
        <MatrixCard style={styles.card} glow variant="highlight">
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} VALUATION_METRICS
          </MatrixText>
          <View style={styles.metricsContainer}>
            {renderMetricRow("P/E RATIO", metrics.pe.toFixed(2), true)}
            {renderMetricRow("EPS", `$${metrics.eps.toFixed(2)}`, true)}
            {renderMetricRow(
              "MARKET CAP",
              `$${(metrics.marketCap / 1000000000).toFixed(2)}B`,
            )}
            {renderMetricRow(
              "DIVIDEND YIELD",
              `${metrics.dividendYield.toFixed(2)}%`,
            )}
          </View>
        </MatrixCard>

        {/* Profitability */}
        <MatrixCard style={styles.card} glow>
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} PROFITABILITY
          </MatrixText>
          <View style={styles.metricsContainer}>
            {renderMetricRow(
              "GROSS MARGIN",
              `${metrics.grossMargin.toFixed(2)}%`,
              true,
            )}
            {renderMetricRow(
              "OPERATING MARGIN",
              `${metrics.operatingMargin.toFixed(2)}%`,
              true,
            )}
            {renderMetricRow(
              "NET MARGIN",
              `${metrics.netMargin.toFixed(2)}%`,
              true,
            )}
            {renderMetricRow("ROE", `${metrics.roe.toFixed(2)}%`, true)}
            {renderMetricRow("ROA", `${metrics.roa.toFixed(2)}%`)}
          </View>
        </MatrixCard>

        {/* Liquidity & Solvency */}
        <MatrixCard style={styles.card} glow>
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} LIQUIDITY_&_SOLVENCY
          </MatrixText>
          <View style={styles.metricsContainer}>
            {renderMetricRow("CURRENT RATIO", metrics.currentRatio.toFixed(2))}
            {renderMetricRow("QUICK RATIO", metrics.quickRatio.toFixed(2))}
            {renderMetricRow("DEBT/EQUITY", metrics.debtToEquity.toFixed(2))}
          </View>
        </MatrixCard>

        {/* Stock Screener */}
        <View style={styles.section}>
          <MatrixText variant="h3" glow style={styles.sectionTitle}>
            [STOCK_SCREENER]
          </MatrixText>

          {/* Top Gainers */}
          <MatrixCard style={styles.card} glow>
            <MatrixText variant="h4" glow style={styles.cardSubtitle}>
              {">"} TOP_GAINERS
            </MatrixText>
            {topGainers.map((stock, index) => (
              <View key={index} style={styles.stockRow}>
                <View style={styles.stockInfo}>
                  <MatrixText variant="body" glow>
                    {stock.symbol}
                  </MatrixText>
                  <MatrixText variant="caption" color={colors.text.tertiary}>
                    {stock.name}
                  </MatrixText>
                </View>
                <View style={styles.stockPrice}>
                  <MatrixText variant="body" color={colors.text.secondary}>
                    ${stock.price.toFixed(2)}
                  </MatrixText>
                  <MatrixText variant="caption" color={colors.chart.positive}>
                    +{stock.changePercent.toFixed(2)}%
                  </MatrixText>
                </View>
              </View>
            ))}
          </MatrixCard>

          {/* Top Losers */}
          <MatrixCard style={styles.card} glow>
            <MatrixText variant="h4" glow style={styles.cardSubtitle}>
              {">"} TOP_LOSERS
            </MatrixText>
            {topLosers.map((stock, index) => (
              <View key={index} style={styles.stockRow}>
                <View style={styles.stockInfo}>
                  <MatrixText variant="body" glow>
                    {stock.symbol}
                  </MatrixText>
                  <MatrixText variant="caption" color={colors.text.tertiary}>
                    {stock.name}
                  </MatrixText>
                </View>
                <View style={styles.stockPrice}>
                  <MatrixText variant="body" color={colors.text.secondary}>
                    ${stock.price.toFixed(2)}
                  </MatrixText>
                  <MatrixText variant="caption" color={colors.chart.negative}>
                    {stock.changePercent.toFixed(2)}%
                  </MatrixText>
                </View>
              </View>
            ))}
          </MatrixCard>
        </View>

        {/* Screening Filters */}
        <MatrixCard style={styles.card} glow variant="highlight">
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} SCREENING_FILTERS
          </MatrixText>
          <View style={styles.filtersContainer}>
            <MatrixText variant="caption" color={colors.text.secondary}>
              FILTER CRITERIA
            </MatrixText>
            <View style={styles.filterRow}>
              <MatrixText variant="body" color={colors.text.tertiary}>
                • P/E Ratio {"<"} 30
              </MatrixText>
            </View>
            <View style={styles.filterRow}>
              <MatrixText variant="body" color={colors.text.tertiary}>
                • Market Cap {">"} $100B
              </MatrixText>
            </View>
            <View style={styles.filterRow}>
              <MatrixText variant="body" color={colors.text.tertiary}>
                • ROE {">"} 20%
              </MatrixText>
            </View>
            <View style={styles.filterRow}>
              <MatrixText variant="body" color={colors.text.tertiary}>
                • Debt/Equity {"<"} 2.0
              </MatrixText>
            </View>
            <MatrixButton
              title="RUN SCREEN"
              onPress={() => {}}
              variant="primary"
              style={styles.screenButton}
            />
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
  cardSubtitle: {
    marginBottom: spacing.md,
  },
  metricsContainer: {
    gap: spacing.md,
  },
  metricRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.xs,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
  stockRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 255, 65, 0.1)",
  },
  stockInfo: {
    gap: spacing.xs,
  },
  stockPrice: {
    alignItems: "flex-end",
    gap: spacing.xs,
  },
  filtersContainer: {
    gap: spacing.md,
  },
  filterRow: {
    paddingVertical: spacing.xs,
  },
  screenButton: {
    marginTop: spacing.md,
  },
  footer: {
    height: spacing.xl,
  },
});
