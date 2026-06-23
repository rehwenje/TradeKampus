import { View } from "react-native";

import { AppText } from "@/components/ui/AppText";

export default function ProfileScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background p-6">
      <AppText variant="title">Profile</AppText>
      <AppText className="mt-2 text-center" variant="caption">
        XP, streaks, and learner progress will appear here.
      </AppText>
    </View>
  );
}
