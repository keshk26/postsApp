import "../global.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import colors from "@/theme/colors";

// Created once, outside the component, so the cache survives re-renders.
const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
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
        <Stack.Screen name="posts/[id]" options={{ title: "Post" }} />
      </Stack>
    </QueryClientProvider>
  );
}
