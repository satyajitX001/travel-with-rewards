import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet, View, ViewStyle } from "react-native";
import { useAppContext } from "../../store/AppContext";

interface Props {
  children: React.ReactNode;
  contentStyle?: ViewStyle;
}

export function ScreenContainer({ children, contentStyle }: Props) {
  const { theme } = useAppContext();

  return (
    <LinearGradient colors={theme.backgroundGradient} style={styles.gradient}>
      <View style={[styles.blob, styles.blobOne, { backgroundColor: theme.mode === "light" ? "#ffd9b7" : "#1b3a52" }]} />
      <View style={[styles.blob, styles.blobTwo, { backgroundColor: theme.mode === "light" ? "#c9ecff" : "#1f2f46" }]} />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={[styles.content, { borderTopColor: theme.border }, contentStyle]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1
  },
  safeArea: {
    flex: 1,
    backgroundColor: "transparent"
  },
  blob: {
    position: "absolute",
    borderRadius: 999,
    opacity: 0.34
  },
  blobOne: {
    width: 220,
    height: 220,
    top: -80,
    right: -50
  },
  blobTwo: {
    width: 180,
    height: 180,
    bottom: -50,
    left: -60
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 32,
    backgroundColor: "transparent"
  }
});
