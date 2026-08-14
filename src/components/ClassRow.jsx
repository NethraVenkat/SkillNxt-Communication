import { useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import ClassModal from "./Classmodal.jsx";
import Button from "./Button";
import { fadeUp } from "../lib/variants";

/**
 * ClassRow — one row in a module's ClassList timeline.
 * Shows the class title + a one-line objective preview; clicking "View"
 * (or the row itself) opens ClassModal with the full activity/task detail.
 * Props: gradeNumber (number), moduleIndex (number), classItem (object), index (number)
 */
export default function ClassRow({ classItem, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.li
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="relative list-none pl-[52px]"
    >
      <div className="absolute left-0 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-signal font-mono text-sm font-semibold text-charcoal-950 shadow-glow">
        {String(index + 1).padStart(2, "0")}
      </div>

      <GlassCard as="div" className="flex items-center justify-between gap-4 px-5 py-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="min-w-0 flex-1 text-left"
        >
          <p className="eyebrow mb-1">Class {index + 1}</p>
          <h3 className="truncate font-display text-lg font-medium text-charcoal-900 dark:text-cream-100">
            {classItem.title}
          </h3>
          <p className="mt-0.5 truncate text-sm text-charcoal-700/70 dark:text-cream-100/60">
            {classItem.objective}
          </p>
        </button>

        <Button
          type="button"
          variant="primary"
          className="!px-4 !py-2 shrink-0"
          onClick={() => setOpen(true)}
        >
          View
        </Button>
      </GlassCard>

      {open && (
        <ClassModal
          classItem={classItem}
          index={index}
          onClose={() => setOpen(false)}
        />
      )}
    </motion.li>
  );
}