import { View } from "react-native";

import { AppText } from "@/components/ui/AppText";

function Candle({ height, offsetTop }: { height: number; offsetTop: number }) {
  return (
    <View className="items-center" style={{ paddingTop: offsetTop }}>
      <View className="h-16 w-1 rounded-full bg-ink" />
      <View
        className="absolute top-4 w-5 rounded-[4px] bg-ink"
        style={{ height }}
      />
    </View>
  );
}

export function BrandLogo() {
  return (
    <View className="flex-row items-center gap-5">
      <View className="h-20 w-20 flex-row items-center justify-center gap-2 rounded-2xl bg-surface">
        <Candle height={40} offsetTop={10} />
        <Candle height={58} offsetTop={0} />
        <Candle height={48} offsetTop={20} />
      </View>
      <View className="flex-1">
        <AppText variant="title">TradeKampus</AppText>
        <AppText variant="subtitle" className="mt-2">
          LEARN. PRACTICE. TRADE SMART.
        </AppText>
      </View>
    </View>
  );
}
