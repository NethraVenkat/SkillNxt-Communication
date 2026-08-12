import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import GlassCard from "./GlassCard";
import { fadeUp } from "../lib/variants";

/**
 * ModuleRow — one row in a grade's ModuleList timeline.
 * Clicking it navigates into that module's class list.
 * Props: gradeNumber (number), module (object), index (number)
 */
export default function ModuleRow({ gradeNumber, module, index }) {
  return (
    <motion.li
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="relative list-none pl-[52px]"
    >
      {/* numbered circular badge, sits on the module spine */}
      <div className="absolute left-0 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-signal font-mono text-sm font-semibold text-charcoal-950 shadow-glow">
        {String(index + 1).padStart(2, "0")}
      </div>

      <GlassCard as="div" className="group overflow-hidden">
        <Link
          to={`/grade/${gradeNumber}/module/${index}`}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <div className="min-w-0">
            <p className="eyebrow mb-1">
              Grade {gradeNumber} · Module {index + 1}
            </p>
            <h3 className="truncate font-display text-lg font-medium text-charcoal-900 dark:text-cream-100">
              {module.title}
            </h3>
            <p className="mt-0.5 truncate text-sm text-charcoal-700/70 dark:text-cream-100/60">
              {module.overview}
            </p>
          </div>

          <motion.span
            whileHover={{ x: 3 }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-charcoal-800/15 dark:border-cream-100/15 text-coral-600 dark:text-amber-300 transition-colors duration-300 group-hover:border-coral-500/50 group-hover:bg-coral-500/10"
          >
            <ArrowRight size={16} />
          </motion.span>
        </Link>
      </GlassCard>
    </motion.li>
  );
}
