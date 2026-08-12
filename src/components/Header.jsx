import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Waves, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 border-b border-charcoal-800/10 dark:border-cream-100/10 bg-cream-50/70 dark:bg-charcoal-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <Waves size={18} className="text-coral-500" />
          <span className="font-display text-base font-medium text-charcoal-900 dark:text-cream-100">
            SkillNxt
          </span>
        </Link>

        <motion.button
          type="button"
          onClick={toggleTheme}
          whileTap={{ scale: 0.9 }}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal-800/15 dark:border-cream-100/15 text-coral-600 dark:text-amber-300 hover:border-coral-500/50 hover:bg-coral-500/10 transition-colors"
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </motion.button>
      </div>
    </header>
  );
}
