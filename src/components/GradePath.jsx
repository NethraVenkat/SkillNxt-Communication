import { motion } from "framer-motion";
import { staggerContainer, fadeUp, slideInRight } from "../lib/variants";
import GradeCard from "./GradeCard";

/**
 * GradePath — vertical, alternating left/right timeline of grade cards
 * (desktop), collapsing to a single column with a left spine on mobile.
 * Props: grades (array)
 */
export default function GradePath({ grades }) {
  return (
    <motion.ol
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="relative list-none"
    >
      {/* connecting spine: centered on desktop, left-aligned on mobile */}
      <div
        aria-hidden="true"
        className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 md:translate-x-0 bg-gradient-to-b from-amber-400/60 via-coral-500/40 to-rose-500/30"
      />

      <div className="space-y-10 md:space-y-16">
        {grades.map((grade, i) => {
          const isRight = i % 2 === 1;
          return (
            <li key={grade.number} className="relative">
              {/* dot marker on the spine */}
              <span
                aria-hidden="true"
                className="absolute left-5 md:left-1/2 top-8 h-3 w-3 -translate-x-1/2 rounded-full bg-signal shadow-glow ring-4 ring-cream-50 dark:ring-charcoal-950"
              />

              {/* mobile: single column, always left of the spine */}
              <div className="pl-14 md:hidden">
                <motion.div variants={fadeUp} custom={i}>
                  <GradeCard grade={grade} />
                </motion.div>
              </div>

              {/* desktop: alternating two-column layout */}
              <div className="hidden md:grid md:grid-cols-2 md:gap-10">
                <div className={isRight ? "" : "flex justify-end"}>
                  {!isRight && (
                    <motion.div
                      variants={fadeUp}
                      custom={i}
                      className="w-full"
                    >
                      <GradeCard grade={grade} />
                    </motion.div>
                  )}
                </div>
                <div>
                  {isRight && (
                    <motion.div
                      variants={slideInRight}
                      custom={i}
                      className="w-full"
                    >
                      <GradeCard grade={grade} />
                    </motion.div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </div>
    </motion.ol>
  );
}
