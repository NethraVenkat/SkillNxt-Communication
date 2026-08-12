import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-mono text-sm tracking-wide transition-all duration-300 focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary:
    "bg-signal text-charcoal-950 px-6 py-3 shadow-glow hover:shadow-glow-lg font-medium",
  ghost:
    "border border-charcoal-800/15 dark:border-cream-100/15 text-charcoal-800 dark:text-cream-100 px-6 py-3 hover:border-coral-500/50 hover:bg-coral-500/5",
  subtle:
    "text-coral-600 dark:text-amber-300 px-3 py-1.5 hover:bg-coral-500/10",
};

/**
 * Button — used both as an in-app router Link (pass `to`) and as a plain
 * button (pass `onClick`/`type`). Keeps the same variant API across the app.
 */
export default function Button({
  as,
  to,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const classes = [base, variants[variant] || variants.primary, className]
    .filter(Boolean)
    .join(" ");

  const MotionComp = to ? motion(Link) : motion.button;

  return (
    <MotionComp
      to={to}
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </MotionComp>
  );
}
