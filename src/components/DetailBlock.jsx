import { motion } from "framer-motion";
import { drawerVariants, fadeUp } from "../lib/variants";

/**
 * DetailBlock — a single labeled "more detail" reveal panel, used inside
 * ClassModal beneath the Activity and Task cards.
 * Props: label (string), text (string)
 */
export default function DetailBlock({ label, text }) {
  return (
    <motion.div
      variants={drawerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="overflow-hidden"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="mt-3 rounded-xl border border-charcoal-800/10 dark:border-cream-100/10 bg-cream-50/70 dark:bg-charcoal-950/50 p-4"
      >
        <p className="eyebrow mb-1">{label}</p>
        <p className="text-[13px] leading-relaxed text-charcoal-700/80 dark:text-cream-100/70">
          {text}
        </p>
      </motion.div>
    </motion.div>
  );
}