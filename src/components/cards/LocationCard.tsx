import React, { useMemo } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppContext } from "../../store/AppContext";
import { AppTheme } from "../../theme/tokens";
import { ExploreLocation } from "../../types";

interface Props {
  location: ExploreLocation;
  visited: boolean;
  onCheckIn: () => void;
}

export function LocationCard({ location, visited, onCheckIn }: Props) {
  const { theme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <View style={styles.headRow}>
        <Text style={styles.name}>{location.name}</Text>
        <Text style={styles.reward}>+{location.reward}</Text>
      </View>

      <Text style={styles.meta}>{location.city} · {location.distanceKm} km · {location.category}</Text>

      <View style={styles.bottomRow}>
        <Text style={styles.tag}>{location.isRare ? "Rare Drop" : "Hot Spot"}</Text>
        <Pressable onPress={onCheckIn} style={styles.buttonWrap}>
          <LinearGradient
            colors={visited ? [theme.accentStrong, theme.accent] : [theme.accent, theme.accentWarm]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>{visited ? "Re-check" : "Check in"}</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.surface,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 15,
      gap: 10,
      shadowColor: "#0b1520",
      shadowOpacity: theme.mode === "dark" ? 0.3 : 0.08,
      shadowRadius: 12,
      elevation: 2
    },
    headRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center"
    },
    name: {
      color: theme.textPrimary,
      fontSize: 16,
      fontWeight: "800",
      flex: 1,
      marginRight: 10
    },
    reward: {
      color: theme.success,
      fontWeight: "800",
      fontSize: 15
    },
    meta: {
      color: theme.textSecondary,
      fontSize: 13,
      lineHeight: 18
    },
    bottomRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center"
    },
    tag: {
      backgroundColor: theme.chipBg,
      color: theme.chipText,
      paddingHorizontal: 11,
      paddingVertical: 7,
      borderRadius: 999,
      overflow: "hidden",
      fontSize: 12,
      fontWeight: "700"
    },
    buttonWrap: {
      borderRadius: 12,
      overflow: "hidden"
    },
    button: {
      borderRadius: 12,
      paddingVertical: 9,
      paddingHorizontal: 15
    },
    buttonText: {
      color: "#fff",
      fontWeight: "800",
      letterSpacing: 0.2
    }
  });
