import { View } from "react-native";

import { AppText } from "@/components/ui/AppText";

type ColorSwatchProps = {
  name: string;
  value: string;
};

export function ColorSwatch({ name, value }: ColorSwatchProps) {
  const isWhite = value.toUpperCase() === "#FFFFFF";

  return (
    <View className="w-[92px]">
      <View
        className={
          isWhite
            ? "h-16 rounded-xl border border-border"
            : "h-16 rounded-xl"
        }
        style={{ backgroundColor: value }}
      />
      <AppText className="mt-2" variant="caption">
        {name}
      </AppText>
      <AppText className="uppercase" variant="caption">
        {value}
      </AppText>
    </View>
  );
}
