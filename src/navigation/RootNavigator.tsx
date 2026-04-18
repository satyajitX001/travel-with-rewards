import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { HomeScreen } from "../screens/HomeScreen";
import { MapScreen } from "../screens/MapScreen";
import { UploadScreen } from "../screens/UploadScreen";
import { LeaderboardScreen } from "../screens/LeaderboardScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { useAppContext } from "../store/AppContext";

export type RootTabParamList = {
  Home: undefined;
  Map: undefined;
  Upload: undefined;
  Leaderboard: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const iconByRoute: Record<keyof RootTabParamList, keyof typeof Ionicons.glyphMap> = {
  Home: "home",
  Map: "map",
  Upload: "add-circle",
  Leaderboard: "trophy",
  Profile: "person"
};

export function RootNavigator() {
  const { theme } = useAppContext();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.accentStrong,
        tabBarInactiveTintColor: theme.tabInactive,
        tabBarStyle: {
          height: 74,
          paddingBottom: 10,
          paddingTop: 8,
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: 1
        },
        tabBarLabelStyle: {
          fontWeight: "600",
          fontSize: 12
        },
        tabBarIcon: ({ size, color }) => <Ionicons name={iconByRoute[route.name as keyof RootTabParamList]} size={size} color={color} />
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Upload" component={UploadScreen} />
      <Tab.Screen name="Leaderboard" component={LeaderboardScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
