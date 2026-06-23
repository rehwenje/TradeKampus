import { View } from "react-native";

import { AppText } from "@/components/ui/AppText";

export default function LessonsScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background p-6">
      <AppText variant="title">Lessons</AppText>
      <AppText className="mt-2 text-center" variant="caption">
        Trading education lessons will live here.
      </AppText>
    </View>
  );
}
