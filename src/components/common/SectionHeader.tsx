import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppContext } from "../../store/AppContext";
import { AppTheme } from "../../theme/tokens";

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const { theme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View>
      <View style={styles.row}>
        <View style={styles.dot} />
        <Text style={styles.kicker}>Explore</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginBottom: 4
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 999,
      backgroundColor: theme.accentWarm
    },
    kicker: {
      color: theme.textTertiary,
      fontWeight: "600",
      fontSize: 12,
      letterSpacing: 0.2
    },
    title: {
      color: theme.textPrimary,
      fontSize: 22,
      fontWeight: "800"
    },
    subtitle: {
      marginTop: 5,
      color: theme.textSecondary,
      fontSize: 13,
      lineHeight: 18
    }
  });
