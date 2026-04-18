import React, { useEffect, useMemo, useRef } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Animated, StyleSheet, Text } from "react-native";
import { useAppContext } from "../../store/AppContext";
import { AppTheme } from "../../theme/tokens";

export function RewardToast({ points }: { points: number }) {
  const { theme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const slide = useRef(new Animated.Value(40)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(slide, { toValue: 0, duration: 220, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 220, useNativeDriver: true })
      ]),
      Animated.delay(1200),
      Animated.parallel([
        Animated.timing(slide, { toValue: 30, duration: 200, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 200, useNativeDriver: true })
      ])
    ]).start();
  }, [fade, slide]);

  return (
    <Animated.View style={[styles.toast, { opacity: fade, transform: [{ translateY: slide }] }]}> 
      <LinearGradient colors={[theme.accentStrong, theme.accent]} style={styles.gradient}>
        <Text style={styles.text}>Reward Unlocked +{points} pts</Text>
      </LinearGradient>
    </Animated.View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    toast: {
      position: "absolute",
      bottom: 18,
      left: 16,
      right: 16,
      borderRadius: 16,
      overflow: "hidden",
      zIndex: 30,
      borderWidth: 1,
      borderColor: theme.outline
    },
    gradient: {
      paddingVertical: 12,
      paddingHorizontal: 14
    },
    text: {
      color: "#fff",
      fontWeight: "800",
      textAlign: "center"
    }
  });
