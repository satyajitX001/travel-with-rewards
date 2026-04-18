import React, { useMemo, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { LocationCard } from "../components/cards/LocationCard";
import { PostCard } from "../components/cards/PostCard";
import { ScreenContainer } from "../components/common/ScreenContainer";
import { SectionHeader } from "../components/common/SectionHeader";
import { BadgeUnlockModal } from "../components/rewards/BadgeUnlockModal";
import { RewardToast } from "../components/rewards/RewardToast";
import { searchNearbyPlaces } from "../services/placeSearch";
import { useAppContext } from "../store/AppContext";
import { AppTheme } from "../theme/tokens";

export function HomeScreen() {
  const {
    profile,
    locations,
    posts,
    challenge,
    checkIn,
    likePost,
    recentCheckInPoints,
    recentUnlockedBadgeName,
    theme
  } = useAppContext();

  const styles = useMemo(() => createStyles(theme), [theme]);
  const [toastVisible, setToastVisible] = useState(false);
  const [badgeVisible, setBadgeVisible] = useState(false);
  const [placeQuery, setPlaceQuery] = useState("");

  const visitedSet = useMemo(() => new Set(profile.visitedLocationIds), [profile.visitedLocationIds]);
  const filteredLocations = useMemo(() => searchNearbyPlaces(locations, placeQuery), [locations, placeQuery]);

  const handleCheckIn = (locationId: string) => {
    const result = checkIn(locationId);

    if (!result.ok) {
      Alert.alert("Check-in failed", result.reason ?? "Please retry.");
      return;
    }

    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 1700);

    if (result.unlockedBadge) {
      setBadgeVisible(true);
    }
  };

  return (
    <ScreenContainer>
      <LinearGradient colors={theme.heroGradient} style={styles.hero}>
        <Text style={styles.eyebrow}>TRAVEL REWARDS</Text>
        <Text style={styles.title}>Collect stories, not just stamps.</Text>
        <Text style={styles.points}>Current points: {profile.points}</Text>

        <View style={styles.pillRow}>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>{profile.visitedLocationIds.length}</Text>
            <Text style={styles.statLabel}>Visited</Text>
          </View>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>{profile.badges.length}</Text>
            <Text style={styles.statLabel}>Badges</Text>
          </View>
        </View>
      </LinearGradient>

      <LinearGradient colors={theme.panelGradient} style={styles.challengeCard}>
        <Text style={styles.challengeTitle}>{challenge.title}</Text>
        <Text style={styles.challengeDesc}>{challenge.description}</Text>
        <Text style={styles.challengePoints}>Bonus +{challenge.bonusPoints} pts</Text>
      </LinearGradient>

      <SectionHeader title="Nearby Places" subtitle="Verified check-ins only. Move in the real world to climb." />
      <View style={styles.searchWrap}>
        <TextInput
          value={placeQuery}
          onChangeText={setPlaceQuery}
          placeholder="Search nearby places, city, or category..."
          placeholderTextColor={theme.textTertiary}
          style={styles.searchInput}
        />
      </View>

      {filteredLocations.map((location) => (
        <LocationCard
          key={location.id}
          location={location}
          visited={visitedSet.has(location.id)}
          onCheckIn={() => handleCheckIn(location.id)}
        />
      ))}
      {filteredLocations.length === 0 ? (
        <Text style={styles.emptyResult}>No places found for "{placeQuery}". Try another keyword.</Text>
      ) : null}

      <SectionHeader title="Community Feed" subtitle="Like great uploads and discover where people are exploring." />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onLike={() => likePost(post.id)} />
      ))}

      {toastVisible ? <RewardToast points={recentCheckInPoints} /> : null}
      <BadgeUnlockModal visible={badgeVisible} badgeName={recentUnlockedBadgeName} onClose={() => setBadgeVisible(false)} />
    </ScreenContainer>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    hero: {
      borderRadius: 26,
      padding: 18,
      gap: 8
    },
    eyebrow: {
      color: "#d8f5ff",
      fontWeight: "800",
      fontSize: 12,
      letterSpacing: 0.7
    },
    title: {
      color: "#fff",
      fontSize: 29,
      lineHeight: 34,
      fontWeight: "900"
    },
    points: {
      marginTop: 6,
      color: "#f1fbff",
      fontWeight: "700"
    },
    pillRow: {
      marginTop: 8,
      flexDirection: "row",
      gap: 10
    },
    statPill: {
      backgroundColor: "rgba(255,255,255,0.2)",
      borderRadius: 14,
      paddingVertical: 9,
      paddingHorizontal: 12,
      minWidth: 92
    },
    statValue: {
      color: "#fff",
      fontWeight: "800",
      fontSize: 18
    },
    statLabel: {
      color: "#dbf5ff",
      fontWeight: "600",
      fontSize: 12
    },
    challengeCard: {
      borderRadius: 22,
      borderColor: theme.border,
      borderWidth: 1,
      padding: 16,
      gap: 8
    },
    challengeTitle: {
      color: theme.textPrimary,
      fontSize: 18,
      fontWeight: "800"
    },
    challengeDesc: {
      color: theme.textSecondary,
      lineHeight: 19
    },
    challengePoints: {
      color: theme.success,
      fontWeight: "800"
    },
    searchWrap: {
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface,
      paddingHorizontal: 12,
      paddingVertical: 2
    },
    searchInput: {
      color: theme.textPrimary,
      fontSize: 14,
      paddingVertical: 11
    },
    emptyResult: {
      color: theme.textSecondary,
      fontStyle: "italic"
    }
  });
