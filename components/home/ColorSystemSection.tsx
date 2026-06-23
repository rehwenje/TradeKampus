import { View } from "react-native";

import { AppCard } from "@/components/ui/AppCard";
import { AppText } from "@/components/ui/AppText";
import { ColorSwatch } from "@/components/ui/ColorSwatch";
import { brandColors, neutralColors } from "@/constants/colors";

export function ColorSystemSection() {
  return (
    <AppCard title="3. COLOR SYSTEM">
      <AppText className="font-sans-semibold uppercase text-ink" variant="caption">
        Brand Colors
      </AppText>
      <View className="mt-4 flex-row flex-wrap gap-4">
        {brandColors.map((color) => (
          <ColorSwatch key={color.name} name={color.name} value={color.value} />
        ))}
      </View>

      <AppText
        className="mt-6 font-sans-semibold uppercase text-ink"
        variant="caption"
      >
        Neutrals
      </AppText>
      <View className="mt-4 flex-row flex-wrap gap-4">
        {neutralColors.map((color) => (
          <ColorSwatch key={color.name} name={color.name} value={color.value} />
        ))}
      </View>
    </AppCard>
  );
}
