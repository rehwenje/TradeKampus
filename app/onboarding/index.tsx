import { View } from "react-native";

import { AppText } from "@/components/ui/AppText";

export default function OnboardingScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background p-6">
      <AppText variant="title">Welcome to TradeKampus</AppText>
      <AppText className="mt-2 text-center" variant="caption">
        Onboarding will help learners choose their trading education path.
      </AppText>
    </View>
  );
}
