import { View } from "react-native";

import { AppText } from "@/components/ui/AppText";

export default function SignInScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background p-6">
      <AppText variant="title">Sign in</AppText>
      <AppText className="mt-2 text-center" variant="caption">
        TradeKampus authentication will use Clerk here.
      </AppText>
    </View>
  );
}
