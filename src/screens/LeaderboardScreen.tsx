import React, { useMemo, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ScreenContainer } from "../components/common/ScreenContainer";
import { SectionHeader } from "../components/common/SectionHeader";
import { useAppContext } from "../store/AppContext";
import { AppTheme } from "../theme/tokens";
import { LeaderboardEntry } from "../types";

type Scope = "local" | "country" | "global";

export function LeaderboardScreen() {
  const { localLeaderboard, countryLeaderboard, globalLeaderboard, theme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [scope, setScope] = useState<Scope>("local");

  const entries = useMemo<LeaderboardEntry[]>(() => {
    if (scope === "country") return countryLeaderboard;
    if (scope === "global") return globalLeaderboard;
    return localLeaderboard;
  }, [countryLeaderboard, globalLeaderboard, localLeaderboard, scope]);

  return (
    <ScreenContainer>
      <LinearGradient colors={theme.heroGradient} style={styles.hero}>
        <Text style={styles.heroTitle}>Leaderboard</Text>
        <Text style={styles.heroText}>Compete locally, nationally, and globally every week.</Text>
      </LinearGradient>

      <SectionHeader title="Ranking Scope" subtitle="Switch views to compare performance across regions." />

      <View style={styles.switcher}>
        {(["local", "country", "global"] as Scope[]).map((item) => (
          <Pressable key={item} onPress={() => setScope(item)} style={[styles.scopeBtn, scope === item && styles.scopeBtnActive]}>
            <Text style={[styles.scopeLabel, scope === item && styles.scopeLabelActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      {entries.map((entry, index) => (
        <View key={entry.id} style={[styles.row, index === 0 && styles.topRow]}>
          <Text style={styles.rank}>#{entry.rank}</Text>
          <View style={styles.userBlock}>
            <Text style={styles.user}>{entry.userName}</Text>
            <Text style={styles.city}>{entry.city}</Text>
          </View>
          <Text style={styles.points}>{entry.points}</Text>
        </View>
      ))}
    </ScreenContainer>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    hero: {
      borderRadius: 24,
      padding: 16,
      gap: 6
    },
    heroTitle: {
      color: "#fff",
      fontSize: 25,
      fontWeight: "900"
    },
    heroText: {
      color: "#e8f8ff",
      fontWeight: "600"
    },
    switcher: {
      flexDirection: "row",
      gap: 8
    },
    scopeBtn: {
      paddingVertical: 8,
      paddingHorizontal: 13,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface
    },
    scopeBtnActive: {
      borderColor: theme.accentStrong,
      backgroundColor: theme.accentSoft
    },
    scopeLabel: {
      textTransform: "capitalize",
      color: theme.textSecondary,
      fontWeight: "600"
    },
    scopeLabelActive: {
      color: theme.accentStrong,
      fontWeight: "800"
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface,
      padding: 12,
      gap: 10
    },
    topRow: {
      backgroundColor: theme.surfaceElevated,
      borderColor: theme.accentWarm
    },
    rank: {
      width: 40,
      color: theme.accentStrong,
      fontWeight: "900"
    },
    userBlock: {
      flex: 1
    },
    user: {
      color: theme.textPrimary,
      fontWeight: "800"
    },
    city: {
      color: theme.textSecondary,
      fontSize: 12
    },
    points: {
      color: theme.success,
      fontWeight: "900"
    }
  });
