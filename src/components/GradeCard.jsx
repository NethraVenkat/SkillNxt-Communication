import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import GlassCard from "./GlassCard";

function HoverArrow() {
  return (
    <motion.span
      whileHover={{ x: 3, y: -3 }}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-charcoal-800/15 dark:border-cream-100/15 text-coral-600 dark:text-amber-300 transition-colors duration-300 group-hover:border-coral-500/50 group-hover:bg-coral-500/10"
    >
      <ArrowUpRight size={16} />
    </motion.span>
  );
}

/**
 * GradeCard — summary card for a single grade level.
 * Props: grade (object: number, title, ageRange, overview, modules)
 */
export default function GradeCard({ grade }) {
  return (
    <GlassCard as="div" className="group p-6 sm:p-7">
      <Link to={`/grade/${grade.number}`} className="block outline-none">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">{grade.ageRange}</p>
            <h3 className="font-display text-2xl font-medium text-charcoal-900 dark:text-cream-100">
              Grade {grade.number}
            </h3>
            <p className="text-gradient-signal font-display text-base font-medium">
              {grade.title}
            </p>
          </div>

          <HoverArrow />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-charcoal-700/75 dark:text-cream-100/65">
          {grade.overview}
        </p>

        <div className="mt-5 flex items-center gap-2 text-xs font-mono text-charcoal-700/60 dark:text-cream-100/50">
          <Layers size={14} className="text-coral-500" />
          {grade.modules.length} modules · {grade.modules.length * 4} classes
        </div>
      </Link>
    </GlassCard>
  );
}
