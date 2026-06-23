import { View } from "react-native";

import { AppText } from "@/components/ui/AppText";

export default function MentorScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background p-6">
      <AppText variant="title">Mentor</AppText>
      <AppText className="mt-2 text-center" variant="caption">
        The AI trading mentor will stay educational and risk-aware.
      </AppText>
    </View>
  );
}
