import React from "react";
import { View, ScrollView, StyleSheet, Dimensions } from "react-native";
import { MatrixBackground, MatrixText, MatrixCard } from "@components";
import { colors, spacing } from "@theme";
import { mockPortfolio, mockMarketData } from "@utils/mockData";

const { width } = Dimensions.get("window");

export const DashboardScreen: React.FC = () => {
  const { totalValue, totalGain, totalGainPercent, assets } = mockPortfolio;
  const { indices } = mockMarketData;

  return (
    <MatrixBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <MatrixText variant="h1" glow>
            MATRIX FINANCE
          </MatrixText>
          <MatrixText variant="caption" color={colors.text.secondary}>
            NEURAL PORTFOLIO INTERFACE
          </MatrixText>
        </View>

        {/* Portfolio Value Card */}
        <MatrixCard style={styles.portfolioCard} glow variant="highlight">
          <MatrixText variant="caption" color={colors.text.tertiary}>
            TOTAL PORTFOLIO VALUE
          </MatrixText>
          <View style={styles.portfolioValue}>
            <MatrixText variant="h1" glow style={styles.valueText}>
              $
              {totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </MatrixText>
            <View style={styles.gainContainer}>
              <MatrixText
                variant="h4"
                color={
                  totalGain >= 0 ? colors.chart.positive : colors.chart.negative
                }
              >
                +$
                {totalGain.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </MatrixText>
              <MatrixText
                variant="body"
                color={
                  totalGain >= 0 ? colors.chart.positive : colors.chart.negative
                }
              >
                ({totalGainPercent.toFixed(2)}%)
              </MatrixText>
            </View>
          </View>
        </MatrixCard>

        {/* Market Indices */}
        <View style={styles.section}>
          <MatrixText variant="h3" glow style={styles.sectionTitle}>
            [MARKET_INDICES]
          </MatrixText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.indicesScroll}
          >
            {indices.map((index) => (
              <MatrixCard key={index.name} style={styles.indexCard}>
                <MatrixText variant="caption" color={colors.text.tertiary}>
                  {index.name}
                </MatrixText>
                <MatrixText variant="h4" glow style={styles.indexValue}>
                  {index.value.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </MatrixText>
                <MatrixText
                  variant="caption"
                  color={
                    index.change >= 0
                      ? colors.chart.positive
                      : colors.chart.negative
                  }
                >
                  {index.change >= 0 ? "+" : ""}
                  {index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)
                </MatrixText>
              </MatrixCard>
            ))}
          </ScrollView>
        </View>

        {/* Holdings */}
        <View style={styles.section}>
          <MatrixText variant="h3" glow style={styles.sectionTitle}>
            [PORTFOLIO_HOLDINGS]
          </MatrixText>
          {assets.map((asset) => (
            <View key={asset.symbol}>
              <MatrixCard style={styles.assetCard} glow>
                <View style={styles.assetHeader}>
                  <View>
                    <MatrixText variant="h4" glow>
                      {asset.symbol}
                    </MatrixText>
                    <MatrixText variant="caption" color={colors.text.secondary}>
                      {asset.name}
                    </MatrixText>
                  </View>
                  <View style={styles.assetPrice}>
                    <MatrixText variant="h4" glow>
                      ${asset.currentPrice.toFixed(2)}
                    </MatrixText>
                    <MatrixText
                      variant="caption"
                      color={
                        asset.gain >= 0
                          ? colors.chart.positive
                          : colors.chart.negative
                      }
                    >
                      {asset.gain >= 0 ? "+" : ""}${asset.gain.toFixed(2)} (
                      {asset.gainPercent.toFixed(2)}%)
                    </MatrixText>
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.assetMetrics}>
                  <View style={styles.metric}>
                    <MatrixText variant="caption" color={colors.text.tertiary}>
                      QUANTITY
                    </MatrixText>
                    <MatrixText variant="body" color={colors.text.secondary}>
                      {asset.quantity}
                    </MatrixText>
                  </View>
                  <View style={styles.metric}>
                    <MatrixText variant="caption" color={colors.text.tertiary}>
                      AVG PRICE
                    </MatrixText>
                    <MatrixText variant="body" color={colors.text.secondary}>
                      ${asset.avgPrice.toFixed(2)}
                    </MatrixText>
                  </View>
                  <View style={styles.metric}>
                    <MatrixText variant="caption" color={colors.text.tertiary}>
                      VALUE
                    </MatrixText>
                    <MatrixText variant="body" glow>
                      ${asset.value.toLocaleString()}
                    </MatrixText>
                  </View>
                </View>
              </MatrixCard>
            </View>
          ))}
        </View>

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
  portfolioCard: {
    marginBottom: spacing.lg,
  },
  portfolioValue: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  valueText: {
    fontSize: 36,
  },
  gainContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
  indicesScroll: {
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.md,
  },
  indexCard: {
    width: width * 0.4,
    marginRight: spacing.md,
  },
  indexValue: {
    marginVertical: spacing.xs,
  },
  assetCard: {
    marginBottom: spacing.md,
  },
  assetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  assetPrice: {
    alignItems: "flex-end",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(0, 255, 65, 0.2)",
    marginVertical: spacing.md,
  },
  assetMetrics: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metric: {
    gap: spacing.xs,
  },
  footer: {
    height: spacing.xl,
  },
});
