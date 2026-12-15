"use client";

import { useSyncExternalStore } from "react";
import { ThemeSelect, type Theme, type ThemeSelectProps } from "@torthu/jacketui-components";
import { themeStorageKey } from "./savedThemeScript";

const root = () => document.documentElement;

const readTheme = (): Theme => {
  const theme = root().dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "system";
};

const onThemeChange = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(root(), { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};

const chooseTheme = (theme: Theme) => {
  if (theme === "system") delete root().dataset.theme;
  else root().dataset.theme = theme;

  // Storage can be blocked, as in some private windows; the choice then lasts for this page.
  try {
    if (theme === "system") localStorage.removeItem(themeStorageKey);
    else localStorage.setItem(themeStorageKey, theme);
  } catch {}
};

export type ThemeSwitchProps = Omit<ThemeSelectProps, "theme" | "onChange">;

/** ThemeSwitch
 *
 * The reader's choice of a light, dark or system theme, kept as `data-theme` on `<html>` and in
 * `localStorage`. Pair it with {@link savedThemeScript} in the head so the choice holds on the
 * next page.
 *
 * @param variant (default: "compact") the {@link ThemeSelect} variant
 * @returns ReactNode
 *
 * @example
 *   <ThemeSwitch />
 */
export function ThemeSwitch({ variant = "compact", ...rest }: ThemeSwitchProps) {
  const theme = useSyncExternalStore(onThemeChange, readTheme, () => "system" as const);

  return <ThemeSelect variant={variant} theme={theme} onChange={chooseTheme} {...rest} />;
}
