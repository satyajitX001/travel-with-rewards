import React, { useMemo, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ScreenContainer } from "../components/common/ScreenContainer";
import { SectionHeader } from "../components/common/SectionHeader";
import { runMockVerification } from "../services/verification";
import { useAppContext } from "../store/AppContext";
import { AppTheme } from "../theme/tokens";

export function UploadScreen() {
  const { locations, addUpload, theme } = useAppContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [mediaType, setMediaType] = useState<"photo" | "video">("photo");
  const [selectedLocationId, setSelectedLocationId] = useState(locations[0]?.id ?? "");
  const [lastResult, setLastResult] = useState<ReturnType<typeof runMockVerification>>();

  const handleUpload = () => {
    const result = runMockVerification({
      gpsDistanceMeters: 55,
      mediaAttached: true,
      timestampSkewMinutes: 2
    });

    setLastResult(result);

    if (result.ok) {
      addUpload(selectedLocationId, mediaType);
    }
  };

  return (
    <ScreenContainer>
      <LinearGradient colors={theme.heroGradient} style={styles.hero}>
        <Text style={styles.heroTitle}>Upload and Verify</Text>
        <Text style={styles.heroText}>Real places. Real proof. Real rewards.</Text>
      </LinearGradient>

      <SectionHeader title="Proof Setup" subtitle="Attach media and run verification checks before reward approval." />

      <View style={styles.mediaPanel}>
        <Text style={styles.panelTitle}>Media Type</Text>
        <View style={styles.row}>
          {["photo", "video"].map((item) => (
            <Pressable key={item} style={[styles.choice, mediaType === item && styles.choiceActive]} onPress={() => setMediaType(item as "photo" | "video")}>
              <Text style={[styles.choiceText, mediaType === item && styles.choiceTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.mediaPanel}>
        <Text style={styles.panelTitle}>Select Location</Text>
        <View style={styles.column}>
          {locations.map((location) => (
            <Pressable
              key={location.id}
              onPress={() => setSelectedLocationId(location.id)}
              style={[styles.locationChoice, selectedLocationId === location.id && styles.choiceActive]}
            >
              <Text style={[styles.choiceText, selectedLocationId === location.id && styles.choiceTextActive]}>{location.name}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Pressable style={styles.uploadBtnWrap} onPress={handleUpload}>
        <LinearGradient colors={[theme.accentStrong, theme.accent]} style={styles.uploadBtn}>
          <Text style={styles.uploadBtnText}>Run Verification + Upload</Text>
        </LinearGradient>
      </Pressable>

      {lastResult ? (
        <View style={styles.checklist}>
          <Text style={styles.panelTitle}>Verification Result</Text>
          <Text style={styles.checkItem}>GPS check: {lastResult.checks.gps ? "pass" : "fail"}</Text>
          <Text style={styles.checkItem}>Metadata timestamp: {lastResult.checks.timestamp ? "pass" : "fail"}</Text>
          <Text style={styles.checkItem}>Landmark visual check: {lastResult.checks.visual ? "pass" : "fail"}</Text>
          <Text style={styles.checkItem}>Quality score: {lastResult.qualityScore}</Text>
          <Text style={[styles.final, { color: lastResult.ok ? theme.success : theme.danger }]}>
            {lastResult.ok ? "Approved: reward unlocked" : "Rejected: upload clearer media"}
          </Text>
        </View>
      ) : null}
    </ScreenContainer>
  );
}

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    hero: {
      borderRadius: 24,
      padding: 16,
      gap: 5
    },
    heroTitle: {
      color: "#fff",
      fontSize: 24,
      fontWeight: "900"
    },
    heroText: {
      color: "#eaf7ff",
      fontWeight: "600"
    },
    mediaPanel: {
      backgroundColor: theme.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 14,
      gap: 10
    },
    panelTitle: {
      color: theme.textPrimary,
      fontWeight: "800"
    },
    row: {
      flexDirection: "row",
      gap: 10
    },
    column: {
      gap: 8
    },
    choice: {
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.surface,
      borderRadius: 999,
      paddingVertical: 8,
      paddingHorizontal: 14
    },
    locationChoice: {
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
      paddingVertical: 10,
      paddingHorizontal: 12,
      backgroundColor: theme.surfaceMuted
    },
    choiceActive: {
      borderColor: theme.accentStrong,
      backgroundColor: theme.accentSoft
    },
    choiceText: {
      color: theme.textSecondary,
      textTransform: "capitalize"
    },
    choiceTextActive: {
      color: theme.accentStrong,
      fontWeight: "800"
    },
    uploadBtnWrap: {
      borderRadius: 14,
      overflow: "hidden"
    },
    uploadBtn: {
      borderRadius: 14,
      paddingVertical: 13,
      alignItems: "center"
    },
    uploadBtnText: {
      color: "#fff",
      fontWeight: "900",
      letterSpacing: 0.2
    },
    checklist: {
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 16,
      backgroundColor: theme.surface,
      padding: 14,
      gap: 6
    },
    checkItem: {
      color: theme.textSecondary
    },
    final: {
      marginTop: 4,
      fontWeight: "900"
    }
  });
