export const colors = {
  primary: "#1D4ED8",
  primaryForeground: "#FFFFFF",
  background: "#F4F6F9",
  surface: "#FFFFFF",
  textPrimary: "#0F172A",
  textSecondary: "#64748B",
  textMuted: "#94A3B8",
  border: "#E2E8F0",
  borderMuted: "#F1F5F9",
  tabActive: "#1D4ED8",
  tabInactive: "#94A3B8",
  tabBar: "#FFFFFF",
  successBg: "#ECFDF3",
  successText: "#047857",
  warningBg: "#FFFBEB",
  warningText: "#B45309",
  dangerBg: "#FEF2F2",
  dangerText: "#B91C1C",
  primarySoft: "#EFF6FF",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
} as const;

export const typography = {
  title: {
    fontSize: 28,
    fontWeight: "600" as const,
    lineHeight: 34,
    letterSpacing: -0.3,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: "400" as const,
    lineHeight: 24,
    color: colors.textSecondary,
  },
  label: {
    fontSize: 11,
    fontWeight: "500" as const,
    lineHeight: 13,
    letterSpacing: 0.2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    lineHeight: 24,
    color: colors.textPrimary,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  body: {
    fontSize: 15,
    fontWeight: "400" as const,
    lineHeight: 21,
    color: colors.textSecondary,
  },
  caption: {
    fontSize: 13,
    fontWeight: "400" as const,
    lineHeight: 18,
    color: colors.textMuted,
  },
} as const;

export const tabBar = {
  height: 56,
  iconSize: 24,
  labelSize: typography.label.fontSize,
} as const;