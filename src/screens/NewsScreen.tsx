import React, { useState } from "react";
import { View, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import {
  MatrixBackground,
  MatrixText,
  MatrixCard,
  MatrixButton,
} from "@components";
import { colors, spacing } from "@theme";
import { mockNews } from "@utils/mockData";
import { NewsItem } from "@types";
import { formatDistanceToNow } from "date-fns";

export const NewsScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    "all",
    "macro",
    "markets",
    "crypto",
    "policy",
    "earnings",
  ];

  const filteredNews =
    selectedCategory === "all"
      ? mockNews
      : mockNews.filter((item) => item.category === selectedCategory);

  const getSentimentColor = (
    sentiment: "positive" | "negative" | "neutral",
  ) => {
    switch (sentiment) {
      case "positive":
        return colors.chart.positive;
      case "negative":
        return colors.chart.negative;
      default:
        return colors.chart.neutral;
    }
  };

  const renderNewsCard = (item: NewsItem) => {
    const timeAgo = formatDistanceToNow(new Date(item.publishedAt), {
      addSuffix: true,
    });

    return (
      <TouchableOpacity key={item.id} activeOpacity={0.8}>
        <MatrixCard style={styles.newsCard} glow>
          <View style={styles.newsHeader}>
            <View style={styles.newsMeta}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                [{item.category.toUpperCase()}]
              </MatrixText>
              <View style={styles.dot} />
              <MatrixText variant="caption" color={colors.text.tertiary}>
                {timeAgo}
              </MatrixText>
            </View>
            <View
              style={[
                styles.sentimentBadge,
                { borderColor: getSentimentColor(item.sentiment) },
              ]}
            >
              <MatrixText
                variant="caption"
                color={getSentimentColor(item.sentiment)}
              >
                {item.sentiment.toUpperCase()}
              </MatrixText>
            </View>
          </View>

          <MatrixText variant="h4" glow style={styles.newsTitle}>
            {item.title}
          </MatrixText>

          <MatrixText
            variant="body"
            color={colors.text.secondary}
            style={styles.newsSummary}
          >
            {item.summary}
          </MatrixText>

          <View style={styles.newsFooter}>
            <MatrixText variant="caption" color={colors.text.tertiary}>
              SOURCE: {item.source}
            </MatrixText>
            <View style={styles.relevanceContainer}>
              <View style={styles.relevanceBar}>
                <View
                  style={[
                    styles.relevanceFill,
                    {
                      width: `${item.relevance}%`,
                      backgroundColor:
                        item.relevance > 80
                          ? colors.chart.positive
                          : item.relevance > 50
                            ? colors.chart.neutral
                            : colors.text.tertiary,
                    },
                  ]}
                />
              </View>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                {item.relevance}% RELEVANCE
              </MatrixText>
            </View>
          </View>
        </MatrixCard>
      </TouchableOpacity>
    );
  };

  return (
    <MatrixBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <MatrixText variant="h2" glow>
            [MACRO_NEWS_FEED]
          </MatrixText>
          <MatrixText variant="caption" color={colors.text.secondary}>
            REAL-TIME MARKET INTELLIGENCE
          </MatrixText>
        </View>

        {/* Category Filter */}
        <View style={styles.categoryFilter}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <MatrixButton
                key={category}
                title={category.toUpperCase()}
                onPress={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "primary" : "outline"}
                size="small"
                style={styles.categoryButton}
              />
            ))}
          </ScrollView>
        </View>

        {/* Market Summary Card */}
        <MatrixCard style={styles.summaryCard} glow variant="highlight">
          <MatrixText variant="h3" glow style={styles.cardTitle}>
            {">"} MARKET_SUMMARY
          </MatrixText>
          <View style={styles.summaryContent}>
            <View style={styles.summaryRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                SENTIMENT
              </MatrixText>
              <MatrixText variant="body" color={colors.chart.positive} glow>
                BULLISH
              </MatrixText>
            </View>
            <View style={styles.summaryRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                VOLATILITY
              </MatrixText>
              <MatrixText variant="body" color={colors.chart.neutral}>
                MODERATE
              </MatrixText>
            </View>
            <View style={styles.summaryRow}>
              <MatrixText variant="caption" color={colors.text.tertiary}>
                ACTIVE STORIES
              </MatrixText>
              <MatrixText variant="body" glow>
                {filteredNews.length}
              </MatrixText>
            </View>
          </View>
        </MatrixCard>

        {/* News Feed */}
        <View style={styles.newsFeed}>
          <MatrixText variant="h3" glow style={styles.sectionTitle}>
            {">"} LATEST_UPDATES
          </MatrixText>
          {filteredNews.map((item) => renderNewsCard(item))}
        </View>

        {/* Breaking News Ticker */}
        <MatrixCard style={styles.tickerCard} glow>
          <MatrixText variant="h4" glow style={styles.tickerTitle}>
            {">"} BREAKING_NEWS_TICKER
          </MatrixText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.ticker}
          >
            <MatrixText variant="body" color={colors.matrix.primary}>
              • Fed signals rate cuts in 2024 • Tech stocks surge on AI demand •
              Oil prices stabilize • Global markets rally • Inflation cooling
              faster than expected • Corporate earnings beat estimates •
            </MatrixText>
          </ScrollView>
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
  categoryFilter: {
    marginBottom: spacing.lg,
  },
  categoryButton: {
    marginRight: spacing.sm,
  },
  summaryCard: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    marginBottom: spacing.md,
  },
  summaryContent: {
    gap: spacing.md,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  newsFeed: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
  newsCard: {
    marginBottom: spacing.md,
  },
  newsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  newsMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.text.tertiary,
  },
  sentimentBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderWidth: 1,
    borderRadius: spacing.xs,
  },
  newsTitle: {
    marginBottom: spacing.sm,
    lineHeight: 24,
  },
  newsSummary: {
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  newsFooter: {
    gap: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: "rgba(0, 255, 65, 0.1)",
  },
  relevanceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  relevanceBar: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(0, 255, 65, 0.1)",
    borderRadius: 2,
    overflow: "hidden",
  },
  relevanceFill: {
    height: "100%",
    borderRadius: 2,
  },
  tickerCard: {
    marginBottom: spacing.lg,
  },
  tickerTitle: {
    marginBottom: spacing.md,
  },
  ticker: {
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.md,
  },
  footer: {
    height: spacing.xl,
  },
});
