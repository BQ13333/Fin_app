import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "@theme";

const { width, height } = Dimensions.get("window");

export const MatrixBackground: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [floatAnim]);

  const translateY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20],
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#000000", "#001a00", "#000000"]}
        style={StyleSheet.absoluteFill}
      />

      {/* Floating matrix particles */}
      <Animated.View style={[styles.particle, { transform: [{ translateY }] }]}>
        <View style={styles.particleDot} />
      </Animated.View>

      <Animated.View
        style={[
          styles.particle,
          {
            left: width * 0.7,
            top: height * 0.3,
            transform: [{ translateY: Animated.multiply(translateY, -1) }],
          },
        ]}
      >
        <View style={styles.particleDot} />
      </Animated.View>

      {/* Grid lines */}
      <View style={styles.gridContainer}>
        {[...Array(20)].map((_, i) => (
          <View
            key={`h-${i}`}
            style={[
              styles.gridLine,
              styles.horizontalLine,
              { top: (height / 20) * i },
            ]}
          />
        ))}
        {[...Array(10)].map((_, i) => (
          <View
            key={`v-${i}`}
            style={[
              styles.gridLine,
              styles.verticalLine,
              { left: (width / 10) * i },
            ]}
          />
        ))}
      </View>

      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
    zIndex: 10,
  },
  gridContainer: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.1,
  },
  gridLine: {
    position: "absolute",
    backgroundColor: colors.matrix.primary,
  },
  horizontalLine: {
    width: "100%",
    height: 1,
  },
  verticalLine: {
    height: "100%",
    width: 1,
  },
  particle: {
    position: "absolute",
    left: width * 0.2,
    top: height * 0.6,
  },
  particleDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.matrix.primary,
    shadowColor: colors.effects.glow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
});
