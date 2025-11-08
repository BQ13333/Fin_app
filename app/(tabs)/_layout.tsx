import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { MatrixText } from '@components';
import { colors, spacing } from '@theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.background.primary,
          borderTopColor: colors.matrix.primary,
          borderTopWidth: 1,
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: colors.matrix.primary,
        tabBarInactiveTintColor: colors.text.muted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: 'Courier',
          fontWeight: 'bold',
          letterSpacing: 1,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'DASHBOARD',
          tabBarIcon: ({ color }) => (
            <MatrixText variant="h4" color={color}>
              ⬢
            </MatrixText>
          ),
        }}
      />
      <Tabs.Screen
        name="quant"
        options={{
          title: 'QUANT',
          tabBarIcon: ({ color }) => (
            <MatrixText variant="h4" color={color}>
              ∑
            </MatrixText>
          ),
        }}
      />
      <Tabs.Screen
        name="analysis"
        options={{
          title: 'ANALYSIS',
          tabBarIcon: ({ color }) => (
            <MatrixText variant="h4" color={color}>
              ⚡
            </MatrixText>
          ),
        }}
      />
      <Tabs.Screen
        name="news"
        options={{
          title: 'NEWS',
          tabBarIcon: ({ color }) => (
            <MatrixText variant="h4" color={color}>
              ◈
            </MatrixText>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: {
    fontSize: 24,
  },
});
