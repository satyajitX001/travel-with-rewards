export type ThemeMode = "light" | "dark";

export interface AppTheme {
  mode: ThemeMode;
  page: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  accentWarm: string;
  success: string;
  danger: string;
  border: string;
  outline: string;
  overlay: string;
  chipBg: string;
  chipText: string;
  tabInactive: string;
  backgroundGradient: [string, string, string];
  heroGradient: [string, string, string];
  panelGradient: [string, string];
}

export const lightTheme: AppTheme = {
  mode: "light",
  page: "#f6f8ff",
  surface: "#ffffff",
  surfaceElevated: "#fdf4e9",
  surfaceMuted: "#edf3ff",
  textPrimary: "#12233a",
  textSecondary: "#4e637b",
  textTertiary: "#6d7f95",
  accent: "#1aa7e0",
  accentStrong: "#0c6fa5",
  accentSoft: "#dbf3ff",
  accentWarm: "#ff9f4f",
  success: "#1ea46a",
  danger: "#db4757",
  border: "#d8e3f2",
  outline: "#b8c8db",
  overlay: "rgba(6, 14, 29, 0.45)",
  chipBg: "#e6f5ff",
  chipText: "#0c6fa5",
  tabInactive: "#6f86a0",
  backgroundGradient: ["#f8fbff", "#fff4e8", "#ebf2ff"],
  heroGradient: ["#0e4c7f", "#1495ca", "#45c5da"],
  panelGradient: ["#fff8f0", "#edf5ff"]
};

export const darkTheme: AppTheme = {
  mode: "dark",
  page: "#071423",
  surface: "#0e1e30",
  surfaceElevated: "#162d45",
  surfaceMuted: "#1a324e",
  textPrimary: "#eef5ff",
  textSecondary: "#bfd0e7",
  textTertiary: "#98adc8",
  accent: "#34c9f5",
  accentStrong: "#19a0d6",
  accentSoft: "#143349",
  accentWarm: "#fdb56f",
  success: "#52d995",
  danger: "#ff7183",
  border: "#29435f",
  outline: "#3c5877",
  overlay: "rgba(2, 7, 15, 0.76)",
  chipBg: "#1f3a58",
  chipText: "#d7ecff",
  tabInactive: "#84a0bf",
  backgroundGradient: ["#061220", "#0c1f35", "#112b46"],
  heroGradient: ["#11466f", "#1e88b5", "#2fb6a1"],
  panelGradient: ["#1a3048", "#12263d"]
};

export const themeByMode: Record<ThemeMode, AppTheme> = {
  light: lightTheme,
  dark: darkTheme
};
