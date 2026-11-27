import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import colors from "@/theme/colors";

export default function RootLayout() {
  return (
    <>
      {/* Light status bar text to sit on the blue header */}
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.brand.primary },
          headerTintColor: colors.content.inverse,
          headerTitleStyle: { color: colors.content.inverse },
          contentStyle: { backgroundColor: colors.surface.screen },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Posts" }} />
      </Stack>
    </>
  );
}
