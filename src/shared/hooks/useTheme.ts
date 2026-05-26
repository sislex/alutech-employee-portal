import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { updateSettings } from "../../features/settings/settingsSlice";
import type { ThemeMode } from "../types";

export function useTheme() {
  const theme = useAppSelector((s) => s.settings.theme);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const root = document.documentElement;
    const apply = (mode: ThemeMode) => {
      const resolved =
        mode === "system"
          ? window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : mode;
      root.classList.toggle("dark", resolved === "dark");
    };
    apply(theme);
    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => apply("system");
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
  }, [theme]);

  return {
    theme,
    setTheme: (mode: ThemeMode) => dispatch(updateSettings({ theme: mode })),
    toggle: () => dispatch(updateSettings({ theme: theme === "dark" ? "light" : "dark" })),
  };
}
