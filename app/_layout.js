/**
 * app/_layout.js — ルート
 * Root layout with auth redirect and StatusBar styling.
 */

import { Redirect, Stack, useSegments } from "expo-router";
import { LogBox, StatusBar } from "react-native";
import LoadingScreen from "../src/components/LoadingScreen";
import useAuth from "../src/hooks/useAuth";

LogBox.ignoreLogs(["Ended a touch event which was not counted in `trackedTouchCount`"]);

export default function RootLayout() {
  const { user, loading } = useAuth();
  const segments = useSegments();

  if (loading) {
    return <LoadingScreen message="Vérification de la session..." />;
  }

  const dansGroupeAuth = segments[0] === "(auth)";

  if (!user && !dansGroupeAuth) {
    return <Redirect href="/(auth)/login" />;
  }

  if (user && dansGroupeAuth) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F3EE" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
