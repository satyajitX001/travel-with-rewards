import React, { useMemo } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { ScreenContainer } from "../components/common/ScreenContainer";
import { SectionHeader } from "../components/common/SectionHeader";
import { useAppContext } from "../store/AppContext";
import { AppTheme } from "../theme/tokens";

export function ProfileScreen() {
  const { profile, posts, theme, themeMode, setThemeMode, toggleTheme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const myPosts = posts.filter((post) => post.userName === profile.name);
  const howToSteps = [
    {
      title: "Scout",
      marker: "🧭",
      markerColor: "#7fb3ef",
      description: "Open Map, pick a spot, and walk there like a movie hero. Your sofa may file a complaint. 🧭"
    },
    {
      title: "Snap",
      marker: "📸",
      markerColor: "#c7a2f8",
      description: "Use Upload for photo/video proof. Clear shots win points, blurry mystery art does not. 📸"
    },
    {
      title: "Claim",
      marker: "🏆",
      markerColor: "#f4a1d5",
      description: "Check in, collect points, unlock badges, and do a tiny victory dance. Keep it classy. 🏆"
    },
    {
      title: "Flex",
      marker: "🗺️",
      markerColor: "#73dea5",
      description: "Post your adventure, climb leaderboard ranks, and become the local legend. No evil laugh. 🚀"
    }
  ] as const;

  return (
    <ScreenContainer>
      <LinearGradient colors={theme.heroGradient} style={styles.profileHero}>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.city}>{profile.city}</Text>
        <Text style={styles.points}>{profile.points} points</Text>
        <Text style={styles.follow}>{profile.followers} followers · {profile.following} following</Text>
      </LinearGradient>

      <SectionHeader title="Travel Stats" />
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{profile.visitedLocationIds.length}</Text>
          <Text style={styles.statLabel}>Places</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{profile.badges.length}</Text>
          <Text style={styles.statLabel}>Badges</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{myPosts.length}</Text>
          <Text style={styles.statLabel}>Uploads</Text>
        </View>
      </View>

      <SectionHeader title="Appearance" subtitle="Choose the vibe you prefer while exploring." />
      <View style={styles.appearanceCard}>
        <View>
          <Text style={styles.appearanceTitle}>Light / Dark Mode</Text>
          <Text style={styles.appearanceMeta}>Current: {themeMode}</Text>
        </View>
        <Switch
          value={themeMode === "dark"}
          onValueChange={(value) => setThemeMode(value ? "dark" : "light")}
          trackColor={{ false: theme.outline, true: theme.accentStrong }}
          thumbColor={themeMode === "dark" ? "#f4fbff" : "#ffffff"}
        />
      </View>
      <Pressable style={styles.quickToggle} onPress={toggleTheme}>
        <Text style={styles.quickToggleText}>Quick Toggle</Text>
      </Pressable>

      <SectionHeader title="How To Use The App" subtitle="Follow this treasure route and loot points along the way." />
      <View style={styles.mapBoard}>
        <Text style={styles.mapTitle}>Treasure Route</Text>
        <View style={styles.routeLine} />
        <View style={styles.howToWrap}>
          {howToSteps.map((step, index) => (
            <View key={step.title} style={[styles.stepItem, index % 2 === 1 ? styles.stepItemOffset : undefined]}>
              <View style={[styles.mapPin, { borderColor: step.markerColor, backgroundColor: step.markerColor }]}>
                <Text style={styles.mapPinEmoji}>{step.marker}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            </View>
          ))}
        </View>
        <Text style={styles.mapFooter}>X marks the leaderboard. Happy hunting, captain. 🏴‍☠️</Text>
      </View>

      <SectionHeader title="Badge Collection" subtitle="Keep visiting to unlock themed sets." />
      <View style={styles.badgesWrap}>
        {profile.badges.length === 0 ? <Text style={styles.empty}>No badges yet. Your next check-in can unlock Explorer.</Text> : null}
        {profile.badges.map((badge) => (
          <Text key={badge.id} style={styles.badgeChip}>{badge.name}</Text>
        ))}
      </View>

      <SectionHeader title="My Gallery" />
      {myPosts.length === 0 ? <Text style={styles.empty}>Upload your first verified travel proof.</Text> : null}
      {myPosts.map((post) => (
        <View key={post.id} style={styles.galleryCard}>
          <Text style={styles.galleryTitle}>{post.locationName}</Text>
          <Text style={styles.galleryMeta}>{post.mediaType} · {post.createdAt}</Text>
          <Text style={styles.galleryCaption}>{post.caption}</Text>
        </View>
      ))}
    </ScreenContainer>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    profileHero: {
      borderRadius: 24,
      padding: 16,
      gap: 4
    },
    name: {
      color: "#fff",
      fontWeight: "900",
      fontSize: 24
    },
    city: {
      color: "#d6f3ff",
      fontWeight: "600"
    },
    points: {
      marginTop: 6,
      color: "#ffe4be",
      fontWeight: "800"
    },
    follow: {
      marginTop: 3,
      color: "#d9efff"
    },
    statsRow: {
      flexDirection: "row",
      gap: 8
    },
    statCard: {
      flex: 1,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface,
      paddingVertical: 14,
      alignItems: "center"
    },
    statValue: {
      color: theme.textPrimary,
      fontWeight: "900",
      fontSize: 21
    },
    statLabel: {
      color: theme.textSecondary,
      fontSize: 12,
      fontWeight: "600"
    },
    appearanceCard: {
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface,
      padding: 14,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center"
    },
    appearanceTitle: {
      color: theme.textPrimary,
      fontWeight: "800"
    },
    appearanceMeta: {
      color: theme.textSecondary,
      marginTop: 2,
      textTransform: "capitalize"
    },
    quickToggle: {
      marginTop: -8,
      alignSelf: "flex-start",
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.outline,
      backgroundColor: theme.surfaceMuted
    },
    quickToggleText: {
      color: theme.accentStrong,
      fontWeight: "700",
      fontSize: 12
    },
    howToWrap: {
      gap: 12
    },
    mapBoard: {
      borderRadius: 20,
      borderWidth: 2,
      borderStyle: "dashed",
      borderColor: theme.mode === "light" ? "#8f7c54" : "#6e8dac",
      backgroundColor: theme.mode === "light" ? "#f6edd8" : "#13283d",
      padding: 14,
      gap: 10,
      position: "relative"
    },
    mapTitle: {
      color: theme.mode === "light" ? "#3a2f1a" : "#e1edfb",
      fontSize: 18,
      fontWeight: "900",
      letterSpacing: 0.3
    },
    routeLine: {
      position: "absolute",
      left: 35,
      top: 54,
      bottom: 48,
      borderLeftWidth: 2,
      borderStyle: "dashed",
      borderColor: theme.mode === "light" ? "#705e39" : "#88a8c8",
      opacity: 0.75
    },
    stepItem: {
      flexDirection: "row",
      gap: 10
    },
    stepItemOffset: {
      marginLeft: 20
    },
    mapPin: {
      width: 42,
      height: 42,
      borderRadius: 999,
      borderWidth: 2,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 4
    },
    mapPinEmoji: {
      fontSize: 18
    },
    stepContent: {
      flex: 1,
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: 14,
      borderWidth: 1.5,
      borderStyle: "dashed",
      borderColor: theme.mode === "light" ? "#8f7c54" : "#6e8dac",
      backgroundColor: theme.mode === "light" ? "#fff9ea" : "#1a334b",
      gap: 4
    },
    stepTitle: {
      color: theme.mode === "light" ? "#352a15" : "#edf6ff",
      fontSize: 24,
      lineHeight: 26,
      fontWeight: "900"
    },
    stepDescription: {
      color: theme.mode === "light" ? "#524327" : "#c8d9ed",
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "500"
    },
    mapFooter: {
      color: theme.mode === "light" ? "#51442b" : "#bfd0e6",
      fontSize: 12,
      fontStyle: "italic",
      marginTop: 2
    },
    badgesWrap: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    },
    badgeChip: {
      borderRadius: 999,
      paddingHorizontal: 11,
      paddingVertical: 7,
      backgroundColor: theme.chipBg,
      color: theme.chipText,
      fontWeight: "800"
    },
    empty: {
      color: theme.textSecondary,
      lineHeight: 18
    },
    galleryCard: {
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface,
      padding: 12,
      gap: 5
    },
    galleryTitle: {
      color: theme.textPrimary,
      fontWeight: "800"
    },
    galleryMeta: {
      color: theme.textSecondary,
      fontSize: 12
    },
    galleryCaption: {
      color: theme.textPrimary
    }
  });
