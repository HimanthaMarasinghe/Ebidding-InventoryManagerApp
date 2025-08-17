import { useColorScheme as useDeviceColorScheme } from '@/hooks/useColorScheme';
import React, { createContext, useContext, useState } from "react";

type ThemePreference = "system" | "light" | "dark";

interface ThemeContextValue {
  theme: "light" | "dark";
  preference: ThemePreference;
  setPreference: (pref: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const deviceScheme = useDeviceColorScheme() ?? "light";
  const [preference, setPreference] = useState<ThemePreference>("system");

  // decide final theme
  const theme = preference === "system" ? deviceScheme : preference;

  return (
    <ThemeContext.Provider value={{ theme, preference, setPreference }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
