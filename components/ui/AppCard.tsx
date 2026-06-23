import { View, type ViewProps } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { cn } from "@/lib/cn";

type AppCardProps = ViewProps & {
  title: string;
};

export function AppCard({ title, className, children, ...props }: AppCardProps) {
  return (
    <View className={cn("tk-section p-6", className)} {...props}>
      <AppText variant="label">{title}</AppText>
      <View className="mt-6">{children}</View>
    </View>
  );
}
