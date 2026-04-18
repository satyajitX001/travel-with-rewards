import React from "react";
import { NavigationContainer, DarkTheme, DefaultTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { RootNavigator } from "./src/navigation/RootNavigator";
import { AppProvider, useAppContext } from "./src/store/AppContext";

function AppShell() {
  const { theme, themeMode } = useAppContext();
  const base = themeMode === "dark" ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: {
      ...base.colors,
      background: theme.page,
      card: theme.surface,
      text: theme.textPrimary,
      primary: theme.accent,
      border: theme.border
    }
  };

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={themeMode === "dark" ? "light" : "dark"} />
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
