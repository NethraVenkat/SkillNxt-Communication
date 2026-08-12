import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RadioTower } from "lucide-react";
import Button from "../components/Button";
import { pageTransition, fadeIn } from "../lib/variants";

export default function NotFound() {
  return (
    <motion.main
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-6 text-center"
    >
      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <RadioTower size={34} className="mx-auto mb-6 text-coral-500" />
        <p className="eyebrow mb-3">Signal lost</p>
        <h1 className="font-display text-3xl font-medium text-charcoal-900 dark:text-cream-100">
          Nothing broadcasting on this frequency.
        </h1>
        <p className="mt-4 text-sm text-charcoal-700/70 dark:text-cream-100/60">
          That page doesn't exist. Let's get you back on the path.
        </p>
        <div className="mt-8">
          <Button to="/" variant="primary">
            Back to the path
          </Button>
        </div>
      </motion.div>
    </motion.main>
  );
}
