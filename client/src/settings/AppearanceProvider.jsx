import { useEffect, useState } from "react";
import { AppearanceContext } from "./AppearanceContext.js";
import { accentOptions, sidebarOptions } from "./appearance-options.js";

const DEFAULT_APPEARANCE = {
  accent: accentOptions[0].id,
  sidebar: sidebarOptions[0].id,
};

export function AppearanceProvider({ children }) {
  const [appearance, setAppearance] = useState(() => {
    try {
      const saved = localStorage.getItem("injibara-appearance");

      return saved
        ? { ...DEFAULT_APPEARANCE, ...JSON.parse(saved) }
        : DEFAULT_APPEARANCE;
    } catch {
      return DEFAULT_APPEARANCE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "injibara-appearance",
        JSON.stringify(appearance)
      );
    } catch (error) {
      console.error("Could not save appearance settings:", error);
    }
  }, [appearance]);

  return (
    <AppearanceContext.Provider value={{ appearance, setAppearance }}>
      {children}
    </AppearanceContext.Provider>
  );
}
