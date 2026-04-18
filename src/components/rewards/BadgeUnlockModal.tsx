import React, { useEffect, useMemo, useRef } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Animated, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useAppContext } from "../../store/AppContext";
import { AppTheme } from "../../theme/tokens";

interface Props {
  visible: boolean;
  badgeName?: string;
  onClose: () => void;
}

export function BadgeUnlockModal({ visible, badgeName, onClose }: Props) {
  const { theme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true
      }).start();
    }
  }, [scale, visible]);

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <Animated.View style={[styles.panel, { transform: [{ scale }] }]}> 
          <LinearGradient colors={[theme.accent, theme.accentWarm]} style={styles.spark}>
            <Text style={styles.sparkText}>New Unlock</Text>
          </LinearGradient>
          <Text style={styles.title}>Badge Claimed</Text>
          <Text style={styles.badge}>{badgeName ?? "New Badge"}</Text>
          <Text style={styles.subtitle}>Your verified visit pushed you higher on the explorer ladder.</Text>
          <Pressable style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Keep Exploring</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: theme.overlay,
      justifyContent: "center",
      alignItems: "center",
      padding: 20
    },
    panel: {
      width: "100%",
      backgroundColor: theme.surface,
      borderRadius: 22,
      padding: 20,
      gap: 12,
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.border
    },
    spark: {
      borderRadius: 999,
      paddingHorizontal: 12,
      paddingVertical: 6
    },
    sparkText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 12
    },
    title: {
      color: theme.textPrimary,
      fontSize: 24,
      fontWeight: "900"
    },
    badge: {
      color: theme.accentStrong,
      fontSize: 19,
      fontWeight: "800"
    },
    subtitle: {
      textAlign: "center",
      color: theme.textSecondary,
      lineHeight: 20
    },
    button: {
      marginTop: 4,
      backgroundColor: theme.accentStrong,
      paddingHorizontal: 20,
      paddingVertical: 11,
      borderRadius: 12
    },
    buttonText: {
      color: "#fff",
      fontWeight: "800"
    }
  });
