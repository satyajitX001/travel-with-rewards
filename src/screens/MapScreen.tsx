import React, { useMemo } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { ScreenContainer } from "../components/common/ScreenContainer";
import { SectionHeader } from "../components/common/SectionHeader";
import { useAppContext } from "../store/AppContext";
import { AppTheme } from "../theme/tokens";

export function MapScreen() {
  const { locations, profile, theme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const completed = locations.filter((l) => profile.visitedLocationIds.includes(l.id));
  const unexplored = locations.length - completed.length;

  return (
    <ScreenContainer>
      <SectionHeader title="Explorer Map" subtitle="See where activity is hot and where rewards are still untouched." />

      <LinearGradient colors={theme.panelGradient} style={styles.mapFrame}>
        <Text style={styles.mapText}>Live Reward Zones</Text>
        <View style={styles.route} />
        <View style={styles.pinRow}>
          {["#7ed9ff", "#2cb6eb", "#1a8ec7", "#ffb46d"].map((color) => (
            <View key={color} style={[styles.heatDot, { backgroundColor: color }]} />
          ))}
        </View>
      </LinearGradient>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{completed.length}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{unexplored}</Text>
          <Text style={styles.statLabel}>Unexplored</Text>
        </View>
      </View>

      <SectionHeader title="Nearby Pins" subtitle="Tap a location for photos, popularity, and reward potential." />
      {locations.slice(0, 4).map((location) => (
        <View key={location.id} style={styles.pinCard}>
          <View style={styles.pinBullet} />
          <View style={styles.pinTextWrap}>
            <Text style={styles.pinName}>{location.name}</Text>
            <Text style={styles.pinMeta}>{location.distanceKm} km · +{location.reward} points · {location.city}</Text>
          </View>
        </View>
      ))}
    </ScreenContainer>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    mapFrame: {
      borderRadius: 24,
      minHeight: 240,
      borderColor: theme.border,
      borderWidth: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: 16,
      padding: 16
    },
    mapText: {
      color: theme.textPrimary,
      fontWeight: "900",
      fontSize: 18
    },
    route: {
      width: "88%",
      borderTopWidth: 3,
      borderStyle: "dashed",
      borderColor: theme.accentStrong,
      opacity: 0.8
    },
    pinRow: {
      flexDirection: "row",
      gap: 12
    },
    heatDot: {
      width: 22,
      height: 22,
      borderRadius: 999
    },
    statsGrid: {
      flexDirection: "row",
      gap: 10
    },
    statCard: {
      flex: 1,
      borderRadius: 16,
      backgroundColor: theme.surface,
      borderColor: theme.border,
      borderWidth: 1,
      padding: 14,
      alignItems: "center"
    },
    statValue: {
      fontSize: 28,
      fontWeight: "900",
      color: theme.textPrimary
    },
    statLabel: {
      color: theme.textSecondary,
      fontWeight: "600"
    },
    pinCard: {
      borderRadius: 16,
      backgroundColor: theme.surface,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 14,
      gap: 8,
      flexDirection: "row"
    },
    pinBullet: {
      width: 10,
      height: 10,
      borderRadius: 999,
      marginTop: 6,
      backgroundColor: theme.accentWarm
    },
    pinTextWrap: {
      flex: 1
    },
    pinName: {
      color: theme.textPrimary,
      fontWeight: "800"
    },
    pinMeta: {
      color: theme.textSecondary,
      marginTop: 4,
      lineHeight: 18
    }
  });
