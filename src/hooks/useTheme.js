import { useEffect, useState } from "react";

// Light is the default (the original design). The visitor's choice is remembered.
export default function useTheme() {
  const [mode, setMode] = useState(() => document.documentElement.dataset.mode || "light");
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    try { localStorage.setItem("mode", mode); } catch { /* storage blocked */ }
  }, [mode]);
  return [mode, () => setMode((m) => (m === "dark" ? "light" : "dark"))];
}
