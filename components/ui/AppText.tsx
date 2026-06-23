import { Text, type TextProps } from "react-native";

import { cn } from "@/lib/cn";

type AppTextVariant = "label" | "title" | "subtitle" | "body" | "caption";

type AppTextProps = TextProps & {
  variant?: AppTextVariant;
};

const variantClasses: Record<AppTextVariant, string> = {
  label: "font-sans-semibold text-xs uppercase tracking-[1px] text-campus-indigo",
  title: "font-sans-semibold text-[28px] leading-[34px] text-ink",
  subtitle: "font-sans text-xs uppercase tracking-[3px] text-state",
  body: "font-sans text-sm leading-5 text-ink",
  caption: "font-sans text-xs leading-4 text-state",
};

export function AppText({
  variant = "body",
  className,
  ...props
}: AppTextProps) {
  return <Text className={cn(variantClasses[variant], className)} {...props} />;
}
