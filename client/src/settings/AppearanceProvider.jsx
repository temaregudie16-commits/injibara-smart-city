import { useEffect, useMemo, useState } from "react";
import { AppearanceContext } from "./AppearanceContext.js";
import {
  accentOptions,
  sidebarOptions,
} from "./appearance-options.js";

const DEFAULTS = {
  accent: "ocean",
  density: "comfortable",
  colorMode: "light",
  sidebarColor: "white",
};

function getInitialSettings() {
  try {
    const stored = JSON.parse(
      localStorage.getItem("injibara_appearance") || "null"
    );

    if (!stored) return DEFAULTS;

    return {
      accent: accentOptions.some((option) => option.id === stored.accent)
        ? stored.accent
        : DEFAULTS.accent,
      density: stored.density === "compact" ? "compact" : "comfortable",
      colorMode: stored.colorMode === "dark" ? "dark" : "light",
      sidebarColor: sidebarOptions.some(
        (option) => option.id === stored.sidebarColor
      )
        ? stored.sidebarColor
        : DEFAULTS.sidebarColor,
    };
  } catch {
    return DEFAULTS;
  }
}

export function AppearanceProvider({ children }) {
  const [settings, setSettings] = useState(getInitialSettings);

  useEffect(() => {
    const accent =
      accentOptions.find((option) => option.id === settings.accent) ||
      accentOptions[0];

    const root = document.documentElement;

    root.style.setProperty("--blue", accent.value);
    root.style.setProperty("--blue-dark", accent.dark);
    root.dataset.theme = settings.colorMode;
    root.dataset.density = settings.density;
    root.dataset.sidebarColor = settings.sidebarColor;

    try {
      localStorage.setItem("injibara_appearance", JSON.stringify(settings));
    } catch (error) {
      console.error("Could not save appearance settings:", error);
    }
  }, [settings]);

  const value = useMemo(
    () => ({
      settings,

      saveSettings(next) {
        const safe = {
          accent: accentOptions.some((option) => option.id === next.accent)
            ? next.accent
            : DEFAULTS.accent,
          density: next.density === "compact" ? "compact" : "comfortable",
          colorMode: next.colorMode === "dark" ? "dark" : "light",
          sidebarColor: sidebarOptions.some(
            (option) => option.id === next.sidebarColor
          )
            ? next.sidebarColor
            : DEFAULTS.sidebarColor,
        };

        setSettings(safe);
        return safe;
      },

      resetSettings() {
        setSettings(DEFAULTS);
      },
    }),
    [settings]
  );

  return (
    <AppearanceContext.Provider value={value}>
      {children}
    </AppearanceContext.Provider>
  );
}
