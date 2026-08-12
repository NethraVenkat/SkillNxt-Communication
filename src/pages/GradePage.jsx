import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Mic2 } from "lucide-react";
import ModuleList from "../components/ModuleList";
import { getGradeByNumber } from "../data/curriculum";
import { pageTransition, fadeUp } from "../lib/variants";

export default function GradePage() {
  const { gradeNumber } = useParams();
  const grade = getGradeByNumber(gradeNumber);

  if (!grade) {
    return <Navigate to="/" replace />;
  }

  return (
    <motion.main
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto max-w-4xl px-6 pt-16 pb-32"
    >
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal-700/60 dark:text-cream-100/50 hover:text-coral-600 dark:hover:text-amber-300 transition-colors"
      >
        <ArrowLeft size={13} />
        Back to the path
      </Link>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="mt-8 mb-14"
      >
        <p className="eyebrow mb-3 flex items-center gap-2">
          <Mic2 size={13} className="text-coral-500" />
          {grade.ageRange}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-medium leading-tight text-charcoal-900 dark:text-cream-100">
          Grade {grade.number}
          <span className="block text-gradient-signal italic text-2xl sm:text-4xl mt-1">
            {grade.title}
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-charcoal-700/75 dark:text-cream-100/65">
          {grade.overview}
        </p>
      </motion.div>

      <ModuleList gradeNumber={grade.number} modules={grade.modules} />
    </motion.main>
  );
}
