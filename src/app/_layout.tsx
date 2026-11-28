import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AppBootstrap } from "@/components/AppBootstrap";
import colors from "@/theme/colors";

export default function RootLayout() {
  // AppBootstrap loads required libraries for the app
  return (
    <AppBootstrap>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.brand.primary },
          headerTintColor: colors.content.inverse,
          headerTitleStyle: {
            color: colors.content.inverse,
            fontFamily: "DMSans_600SemiBold",
          },
          contentStyle: { backgroundColor: colors.surface.screen },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Posts" }} />
        <Stack.Screen
          name="posts/[id]"
          options={{ title: "Post", headerBackButtonDisplayMode: "minimal" }}
        />
      </Stack>
    </AppBootstrap>
  );
}
