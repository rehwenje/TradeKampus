import { colors } from "@/constants/colors";

export const fonts = {
  sansRegular: "Poppins-Regular",
  sansSemiBold: "Poppins-SemiBold",
  displayRegular: "PlayfairDisplay-Regular",
  displaySemiBold: "PlayfairDisplay-SemiBold",
} as const;

export const theme = {
  colors,
  fonts,
  spacing: {
    screen: 20,
    card: 24,
  },
  radius: {
    card: 22,
    swatch: 12,
  },
} as const;
