import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus } from "lucide-react";
import DetailBlock from "./DetailBlock";

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const panelVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: 16,
    scale: 0.97,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

/**
 * ClassModal — popup shown when a ClassRow is clicked. Shows the class
 * objective up top, then separate Activity and Task cards, each with its
 * own "More detail" toggle that reveals extra context (deliverable info).
 * Props: classItem (object), index (number), onClose (fn)
 */
export default function ClassModal({ classItem, index, onClose }) {
  const [activityMore, setActivityMore] = useState(false);
  const [taskMore, setTaskMore] = useState(false);

  // Close on Escape, lock background scroll while open
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="overlay"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-charcoal-950/60 backdrop-blur-sm px-4 py-10 sm:py-16"
      >
        <motion.div
          key="panel"
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`Class ${index + 1}: ${classItem.title}`}
          className="relative w-full max-w-lg rounded-3xl border border-charcoal-800/10 dark:border-cream-100/10 bg-cream-50/95 dark:bg-charcoal-900/95 backdrop-blur-xl p-6 sm:p-8 shadow-glow-lg"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow">Class Overview</p>
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 rounded-full border border-charcoal-800/15 dark:border-cream-100/15 px-3.5 py-1.5 font-mono text-xs text-charcoal-700/70 dark:text-cream-100/60 hover:border-coral-500/50 hover:text-coral-600 dark:hover:text-amber-300 transition-colors"
            >
              <X size={13} />
              Close
            </button>
          </div>

          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-medium leading-snug text-charcoal-900 dark:text-cream-100">
            Class {index + 1}: {classItem.title}
          </h2>

          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-charcoal-700/80 dark:text-cream-100/70">
            {classItem.objective}
          </p>

          <div className="mt-6 space-y-4">
            {/* Activity card */}
            <div className="rounded-2xl border border-charcoal-800/10 dark:border-cream-100/10 bg-white/70 dark:bg-charcoal-950/40 p-5">
              <p className="font-display text-base font-medium text-charcoal-900 dark:text-cream-100 mb-1.5">
                Activity
              </p>
              <p className="text-sm leading-relaxed text-charcoal-700/80 dark:text-cream-100/70">
                {classItem.activity}
              </p>

              <button
                type="button"
                onClick={() => setActivityMore((v) => !v)}
                aria-expanded={activityMore}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-signal px-4 py-2 font-mono text-xs font-medium text-charcoal-950 shadow-glow hover:shadow-glow-lg transition-shadow"
              >
                {activityMore ? <Minus size={12} /> : <Plus size={12} />}
                More detail
              </button>

              <AnimatePresence initial={false}>
                {activityMore && (
                  <DetailBlock label="Deliverable" text={classItem.deliverable} />
                )}
              </AnimatePresence>
            </div>

            {/* Task card */}
            <div className="rounded-2xl border border-charcoal-800/10 dark:border-cream-100/10 bg-white/70 dark:bg-charcoal-950/40 p-5">
              <p className="font-display text-base font-medium text-charcoal-900 dark:text-cream-100 mb-1.5">
                Task
              </p>
              <p className="text-sm leading-relaxed text-charcoal-700/80 dark:text-cream-100/70">
                {classItem.task}
              </p>

              <button
                type="button"
                onClick={() => setTaskMore((v) => !v)}
                aria-expanded={taskMore}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-signal px-4 py-2 font-mono text-xs font-medium text-charcoal-950 shadow-glow hover:shadow-glow-lg transition-shadow"
              >
                {taskMore ? <Minus size={12} /> : <Plus size={12} />}
                More detail
              </button>

              <AnimatePresence initial={false}>
                {taskMore && (
                  <DetailBlock label="Deliverable" text={classItem.deliverable1} />
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}