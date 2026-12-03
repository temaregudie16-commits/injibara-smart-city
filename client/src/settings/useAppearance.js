import { useContext } from "react";
import { AppearanceContext } from "./AppearanceContext.js";

export function useAppearance() {
  const value = useContext(AppearanceContext);
  if (!value) throw new Error("useAppearance must be used inside AppearanceProvider.");
  return value;
}
