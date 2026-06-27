import { useEffect, useState } from "react";

export function useDarkMode() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem("projecthub_theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("projecthub_theme", isDark ? "dark" : "light");
  }, [isDark]);

  return { isDark, setIsDark };
}

