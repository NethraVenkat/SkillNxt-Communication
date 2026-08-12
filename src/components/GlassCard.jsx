import { motion } from "framer-motion";
import { cardHover } from "../lib/variants";

/**
 * GlassCard — shared translucent surface: soft blur, warm hairline border,
 * amber-coral-rose glow on hover. Used by GradeCard, ModuleRow, DetailBlock.
 */
export default function GlassCard({
  as = "div",
  className = "",
  hoverable = true,
  children,
  ...props
}) {
  const Comp = motion[as] || motion.div;

  return (
    <Comp
      className={[
        "relative rounded-2xl border border-charcoal-800/10 dark:border-cream-100/10",
        "bg-white/60 dark:bg-charcoal-900/60 backdrop-blur-xl",
        "shadow-[0_1px_0_rgba(255,255,255,0.4)_inset] dark:shadow-[0_1px_0_rgba(255,255,255,0.04)_inset]",
        hoverable && "hover:shadow-glow-lg transition-shadow duration-300",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      variants={hoverable ? cardHover : undefined}
      initial={hoverable ? "rest" : undefined}
      whileHover={hoverable ? "hover" : undefined}
      {...props}
    >
      {/* hairline gradient edge on hover */}
      {hoverable && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 [background:linear-gradient(115deg,rgba(242,169,59,0.5),rgba(255,107,74,0.5),rgba(240,70,111,0.5))] [mask:linear-gradient(#000,#000)_content-box,linear-gradient(#000,#000)] [mask-composite:exclude] p-px"
        />
      )}
      {children}
    </Comp>
  );
}
