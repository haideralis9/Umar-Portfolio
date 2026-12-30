import { Moon, Sun } from "./ThemeIcons.jsx";

export default function ThemeToggle({ mode, onToggle }) {
  const next = mode === "dark" ? "light" : "dark";
  return (
    <button type="button" className="theme-box" onClick={onToggle}
            aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {mode === "dark" ? <Sun /> : <Moon />}
    </button>
  );
}
