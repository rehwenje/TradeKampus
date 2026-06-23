import { View } from "react-native";

import { AppText } from "@/components/ui/AppText";

export default function SignUpScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background p-6">
      <AppText variant="title">Create account</AppText>
      <AppText className="mt-2 text-center" variant="caption">
        New TradeKampus learners will create an account here.
      </AppText>
    </View>
  );
}
