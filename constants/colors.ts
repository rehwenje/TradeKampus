export const colors = {
  brand: {
    campusIndigo: "#5B3BF6",
    marketBlue: "#4D8BFF",
    growthGreen: "#21C16B",
    signalAmber: "#FFC800",
    momentumOrange: "#FF8A00",
  },
  neutral: {
    ink: "#0D132B",
    state: "#6B7280",
    border: "#E5E7EB",
    surface: "#F6F7FB",
    background: "#FFFFFF",
  },
} as const;

export const brandColors = [
  { name: "Campus Indigo", value: colors.brand.campusIndigo },
  { name: "Market Blue", value: colors.brand.marketBlue },
  { name: "Growth Green", value: colors.brand.growthGreen },
  { name: "Signal Amber", value: colors.brand.signalAmber },
  { name: "Momentum Orange", value: colors.brand.momentumOrange },
] as const;

export const neutralColors = [
  { name: "Ink / Dark", value: colors.neutral.ink },
  { name: "State", value: colors.neutral.state },
  { name: "Border", value: colors.neutral.border },
  { name: "Surface", value: colors.neutral.surface },
  { name: "Background", value: colors.neutral.background },
] as const;
