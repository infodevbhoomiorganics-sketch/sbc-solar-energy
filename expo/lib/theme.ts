import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#f7faf8",
    foreground: "#17251f",
    card: "#ffffff",
    cardForeground: "#17251f",
    primary: "#126b45",
    primaryForeground: "#ffffff",
    secondary: "#eaf5ef",
    secondaryForeground: "#073b2a",
    muted: "#f0f5f1",
    mutedForeground: "#51685b",
    destructive: "#b22330",
    destructiveForeground: "#ffffff",
    border: "#dce6df",
    input: "#eaf1ec",
    forest: "#073b2a",
    solar: "#f9c846",
  },
  dark: {
    background: "#091c14",
    foreground: "#f4f9f5",
    card: "#112a1e",
    cardForeground: "#ffffff",
    primary: "#227f4f",
    primaryForeground: "#ffffff",
    secondary: "#193927",
    secondaryForeground: "#ffffff",
    muted: "#193927",
    mutedForeground: "#aec2b4",
    destructive: "#f56064",
    destructiveForeground: "#000000",
    border: "#324c3a",
    input: "#193927",
    forest: "#073b2a",
    solar: "#f9c846",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
