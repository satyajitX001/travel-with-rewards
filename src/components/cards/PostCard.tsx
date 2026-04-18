import React, { useMemo } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppContext } from "../../store/AppContext";
import { AppTheme } from "../../theme/tokens";
import { TravelPost } from "../../types";

interface Props {
  post: TravelPost;
  onLike: () => void;
}

export function PostCard({ post, onLike }: Props) {
  const { theme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.user}>{post.userName}</Text>
        <Text style={styles.meta}>{post.createdAt}</Text>
      </View>

      <Text style={styles.location}>{post.locationName}</Text>

      <LinearGradient colors={theme.panelGradient} style={styles.mediaStub}>
        <Text style={styles.mediaLabel}>{post.mediaType === "video" ? "Video Proof" : "Photo Proof"}</Text>
      </LinearGradient>

      <Text style={styles.caption}>{post.caption}</Text>

      <View style={styles.footer}>
        <Pressable onPress={onLike} style={styles.likeButton}>
          <Text style={styles.likeText}>Upvote</Text>
        </Pressable>
        <Text style={styles.likes}>{post.likes} likes</Text>
      </View>
    </View>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    card: {
      borderRadius: 20,
      backgroundColor: theme.surface,
      borderColor: theme.border,
      borderWidth: 1,
      padding: 14,
      gap: 9
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between"
    },
    user: {
      fontWeight: "800",
      color: theme.textPrimary
    },
    meta: {
      color: theme.textTertiary,
      fontSize: 12
    },
    location: {
      color: theme.accentStrong,
      fontWeight: "700"
    },
    mediaStub: {
      borderRadius: 16,
      height: 138,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.outline
    },
    mediaLabel: {
      color: theme.accentStrong,
      fontWeight: "800",
      letterSpacing: 0.3
    },
    caption: {
      color: theme.textPrimary,
      lineHeight: 20
    },
    footer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center"
    },
    likeButton: {
      borderColor: theme.outline,
      borderWidth: 1,
      borderRadius: 999,
      paddingHorizontal: 12,
      paddingVertical: 6,
      backgroundColor: theme.surfaceMuted
    },
    likeText: {
      color: theme.accentStrong,
      fontWeight: "700"
    },
    likes: {
      color: theme.textSecondary,
      fontSize: 12
    }
  });
