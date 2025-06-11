"use client"; // optional in pages/ directory, but good for safety

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() =>
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
      }
      className="flex items-center gap-2 p-2
       rounded-lg text-sm font-medium transition-colors 
               backdrop-blur-sm bg-gray-500/20 hover:bg-gray-500/30 cursor-pointer"
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}
