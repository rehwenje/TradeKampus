import "@/global.css";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { View } from "react-native";

import { theme } from "@/constants/theme";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    [theme.fonts.sansRegular]: require("../assets/fonts/Poppins-Regular.ttf"),
    [theme.fonts.sansSemiBold]: require("../assets/fonts/Poppins-SemiBold.ttf"),
    [theme.fonts.displayRegular]: require("../assets/fonts/PlayfairDisplay-Regular.ttf"),
    [theme.fonts.displaySemiBold]: require("../assets/fonts/PlayfairDisplay-SemiBold.ttf"),
  });

  if (!fontsLoaded) {
    return <View className="flex-1 bg-background" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="onboarding" />
    </Stack>
  );
}
