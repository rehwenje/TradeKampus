import { StatusBar } from "expo-status-bar";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BrandSection } from "@/components/home/BrandSection";
import { ColorSystemSection } from "@/components/home/ColorSystemSection";
import { MoodSection } from "@/components/home/MoodSection";
import { colors } from "@/constants/colors";

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.neutral.surface }}>
      <ScrollView
        contentContainerStyle={{
          gap: 18,
          padding: 20,
          paddingBottom: 36,
        }}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <BrandSection />
        <MoodSection />
        <ColorSystemSection />
      </ScrollView>
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}
