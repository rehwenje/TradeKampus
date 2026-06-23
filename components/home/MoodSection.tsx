import { View } from "react-native";

import { AppCard } from "@/components/ui/AppCard";
import { AppText } from "@/components/ui/AppText";
import type { MoodItem } from "@/types";

const moodItems: MoodItem[] = ["Smart", "Calm", "Premium", "Focused", "Modern"];

export function MoodSection() {
  return (
    <AppCard title="2. MOOD & FEEL">
      <View className="flex-row flex-wrap gap-4">
        {moodItems.map((item) => (
          <View className="w-[88px] items-center gap-3" key={item}>
            <View className="h-12 w-12 items-center justify-center rounded-full border border-campus-indigo/20 bg-surface">
              <View className="h-5 w-5 rounded-full border-2 border-campus-indigo" />
            </View>
            <AppText className="text-center" variant="body">
              {item}
            </AppText>
          </View>
        ))}
      </View>
    </AppCard>
  );
}
