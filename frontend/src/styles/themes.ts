import { DefaultTheme } from "styled-components"

/**
 * Estrutura de tema no mesmo espirito do `default-theme.ts` do nota-flow-app-main
 * (colors / text / shadow / radius / gradients), porem com suporte a dark mode.
 */
export type ThemeMode = "light" | "dark"

const shared = {
  text: {
    xxlarge: "28px",
    xlarge: "24px",
    large: "20px",
    regular: "16px",
    small: "14px",
    xsmall: "12px",
    xxsmall: "10px",
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    pill: "999px",
  },
  breakpoints: {
    mobile: 620,
    tablet: 992,
    desktop: 1440,
  },
}

export const lightTheme: DefaultTheme = {
  mode: "light",
  colors: {
    primary: "#338BF2",
    primaryStrong: "#2067BB",
    primarySoft: "#EAF3FE",
    income: "#16A34A",
    incomeSoft: "#E7F6EC",
    expense: "#EF4444",
    expenseSoft: "#FCEBEB",
    warning: "#F59E0B",
    info: "#6366F1",

    bg: "#F5F7FB",
    surface: "#FFFFFF",
    surfaceAlt: "#F9FAFC",
    surfaceHover: "#F1F4F9",
    border: "#E7EAF0",

    text: "#1F2733",
    textSoft: "#5B6675",
    textFaint: "#9AA4B2",

    sidebar: "#0F172A",
    sidebarText: "#94A3B8",
    sidebarActive: "#FFFFFF",

    overlay: "rgba(15, 23, 42, 0.45)",
  },
  shadow: {
    sm: "0 1px 2px rgba(16, 24, 40, 0.06)",
    md: "0 6px 18px rgba(16, 24, 40, 0.08)",
    lg: "0 24px 48px rgba(16, 24, 40, 0.12)",
  },
  gradients: {
    primary: "linear-gradient(135deg, #338BF2 0%, #6366F1 100%)",
    income: "linear-gradient(135deg, #16A34A 0%, #4ADE80 100%)",
    expense: "linear-gradient(135deg, #EF4444 0%, #F97316 100%)",
  },
  ...shared,
}

export const darkTheme: DefaultTheme = {
  mode: "dark",
  colors: {
    primary: "#4F9BF5",
    primaryStrong: "#7FB6F8",
    primarySoft: "#16233A",
    income: "#34D399",
    incomeSoft: "#12271F",
    expense: "#F87171",
    expenseSoft: "#2A1717",
    warning: "#FBBF24",
    info: "#818CF8",

    bg: "#0B1120",
    surface: "#131B2E",
    surfaceAlt: "#1A2338",
    surfaceHover: "#1F2A42",
    border: "#26314A",

    text: "#EAF0F8",
    textSoft: "#9FB0C7",
    textFaint: "#6B7A93",

    sidebar: "#0A0F1C",
    sidebarText: "#8492A8",
    sidebarActive: "#FFFFFF",

    overlay: "rgba(0, 0, 0, 0.6)",
  },
  shadow: {
    sm: "0 1px 2px rgba(0, 0, 0, 0.4)",
    md: "0 6px 18px rgba(0, 0, 0, 0.45)",
    lg: "0 24px 48px rgba(0, 0, 0, 0.55)",
  },
  gradients: {
    primary: "linear-gradient(135deg, #4F9BF5 0%, #818CF8 100%)",
    income: "linear-gradient(135deg, #34D399 0%, #6EE7B7 100%)",
    expense: "linear-gradient(135deg, #F87171 0%, #FB923C 100%)",
  },
  ...shared,
}

export const themes: Record<ThemeMode, DefaultTheme> = {
  light: lightTheme,
  dark: darkTheme,
}
