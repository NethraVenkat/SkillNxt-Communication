import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ListTree } from "lucide-react";
import ClassList from "../components/ClassList";
import { getModule } from "../data/curriculum";
import { pageTransition, fadeUp } from "../lib/variants";

export default function ModulePage() {
  const { gradeNumber, moduleIndex } = useParams();
  const { grade, module } = getModule(gradeNumber, moduleIndex);

  if (!grade || !module) {
    return <Navigate to={grade ? `/grade/${gradeNumber}` : "/"} replace />;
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
        to={`/grade/${grade.number}`}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal-700/60 dark:text-cream-100/50 hover:text-coral-600 dark:hover:text-amber-300 transition-colors"
      >
        <ArrowLeft size={13} />
        Back to Grade {grade.number}
      </Link>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="mt-8 mb-14"
      >
        <p className="eyebrow mb-3 flex items-center gap-2">
          <ListTree size={13} className="text-coral-500" />
          Grade {grade.number} · Module {Number(moduleIndex) + 1}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-medium leading-tight text-charcoal-900 dark:text-cream-100">
          <span className="text-gradient-signal italic">{module.title}</span>
        </h1>
        <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-charcoal-700/75 dark:text-cream-100/65">
          {module.overview}
        </p>
      </motion.div>

      <ClassList
        gradeNumber={grade.number}
        moduleIndex={Number(moduleIndex)}
        classes={module.classes}
      />
    </motion.main>
  );
}
