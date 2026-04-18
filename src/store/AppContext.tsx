import React, { createContext, useContext, useMemo, useState } from "react";
import {
  currentUserSeed,
  initialPosts,
  leaderboardCountrySeed,
  leaderboardGlobalSeed,
  leaderboardLocalSeed,
  locationFeed,
  weeklyChallenge
} from "../data/mockData";
import { runMockVerification } from "../services/verification";
import { AppTheme, themeByMode, ThemeMode } from "../theme/tokens";
import { computePoints, detectNewBadge } from "../utils/rewards";
import { CheckInResult, LeaderboardEntry, TravelPost, UserProfile } from "../types";

interface AppContextValue {
  themeMode: ThemeMode;
  theme: AppTheme;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  profile: UserProfile;
  locations: typeof locationFeed;
  posts: TravelPost[];
  localLeaderboard: LeaderboardEntry[];
  countryLeaderboard: LeaderboardEntry[];
  globalLeaderboard: LeaderboardEntry[];
  challenge: typeof weeklyChallenge;
  recentCheckInPoints: number;
  recentUnlockedBadgeName?: string;
  checkIn: (locationId: string) => CheckInResult;
  addUpload: (locationId: string, mediaType: "photo" | "video") => void;
  likePost: (postId: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function rankEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries]
    .sort((a, b) => b.points - a.points)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeMode] = useState<ThemeMode>("light");
  const [profile, setProfile] = useState<UserProfile>(currentUserSeed);
  const [posts, setPosts] = useState<TravelPost[]>(initialPosts);
  const [localLeaderboard, setLocalLeaderboard] = useState<LeaderboardEntry[]>(leaderboardLocalSeed);
  const [recentCheckInPoints, setRecentCheckInPoints] = useState(0);
  const [recentUnlockedBadgeName, setRecentUnlockedBadgeName] = useState<string>();
  const theme = themeByMode[themeMode];

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const checkIn = (locationId: string): CheckInResult => {
    const location = locationFeed.find((item) => item.id === locationId);
    if (!location) {
      return { ok: false, reason: "Location not found" };
    }

    const verification = runMockVerification({
      gpsDistanceMeters: Math.floor(30 + Math.random() * 90),
      mediaAttached: true,
      timestampSkewMinutes: 3
    });

    if (!verification.ok) {
      return { ok: false, reason: "Verification failed. Try a clearer upload." };
    }

    const isFirstVisit = !profile.visitedLocationIds.includes(locationId);
    const pointsEarned = computePoints(location, isFirstVisit, verification.qualityScore);
    const visitedLocationIds = isFirstVisit ? [...profile.visitedLocationIds, locationId] : profile.visitedLocationIds;

    const categoryVisits = visitedLocationIds.reduce<Record<string, number>>((acc, id) => {
      const item = locationFeed.find((loc) => loc.id === id);
      if (item) {
        acc[item.category] = (acc[item.category] ?? 0) + 1;
      }
      return acc;
    }, {});

    const newBadge = detectNewBadge(visitedLocationIds.length, categoryVisits, profile.badges);

    setProfile((prev) => ({
      ...prev,
      points: prev.points + pointsEarned,
      visitedLocationIds,
      badges: newBadge ? [...prev.badges, newBadge] : prev.badges
    }));

    setRecentCheckInPoints(pointsEarned);
    setRecentUnlockedBadgeName(newBadge?.name);

    const youInLeaderboard = localLeaderboard.some((entry) => entry.id === "u-you");
    const nextBoard = youInLeaderboard
      ? localLeaderboard.map((entry) =>
          entry.id === "u-you" ? { ...entry, points: entry.points + pointsEarned, city: profile.city, userName: profile.name } : entry
        )
      : [...localLeaderboard, { id: "u-you", userName: profile.name, city: profile.city, points: profile.points + pointsEarned, rank: 999 }];

    setLocalLeaderboard(rankEntries(nextBoard));

    return {
      ok: true,
      pointsEarned,
      unlockedBadge: newBadge
    };
  };

  const addUpload = (locationId: string, mediaType: "photo" | "video") => {
    const location = locationFeed.find((item) => item.id === locationId);
    if (!location) return;

    const post: TravelPost = {
      id: `post-${Date.now()}`,
      locationId,
      locationName: location.name,
      userName: profile.name,
      caption: mediaType === "video" ? "Motion check-in captured." : "New check-in unlocked.",
      mediaType,
      likes: 0,
      createdAt: "just now"
    };

    setPosts((prev) => [post, ...prev]);
  };

  const likePost = (postId: string) => {
    setPosts((prev) => prev.map((post) => (post.id === postId ? { ...post, likes: post.likes + 1 } : post)));
  };

  const value = useMemo(
    () => ({
      themeMode,
      theme,
      setThemeMode,
      toggleTheme,
      profile,
      locations: locationFeed,
      posts,
      localLeaderboard,
      countryLeaderboard: leaderboardCountrySeed,
      globalLeaderboard: leaderboardGlobalSeed,
      challenge: weeklyChallenge,
      recentCheckInPoints,
      recentUnlockedBadgeName,
      checkIn,
      addUpload,
      likePost
    }),
    [themeMode, theme, profile, posts, localLeaderboard, recentCheckInPoints, recentUnlockedBadgeName]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }

  return context;
}
