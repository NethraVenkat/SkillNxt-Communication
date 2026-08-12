import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Radio, Sparkles } from "lucide-react";
import GradePath from "../components/GradePath";
import { grades } from "../data/curriculum";
import { pageTransition, fadeUp } from "../lib/variants";
import { playHeroTimeline, revealOnScroll } from "../lib/gsapTimelines";

export default function Home() {
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const subcopyRef = useRef(null);
  const actionsRef = useRef(null);
  const pathSectionRef = useRef(null);

  useEffect(() => {
    const cleanup = playHeroTimeline({
      eyebrow: eyebrowRef.current,
      heading: headingRef.current,
      subcopy: subcopyRef.current,
      actions: actionsRef.current,
    });
    const cleanupScroll = revealOnScroll(pathSectionRef.current);
    return () => {
      cleanup?.();
      cleanupScroll?.();
    };
  }, []);

  return (
    <motion.main
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative"
    >
      {/* HERO */}
      <section className="mx-auto max-w-5xl px-6 pt-24 pb-20 sm:pt-32 sm:pb-28 text-center">
        <p ref={eyebrowRef} className="eyebrow mb-5 flex items-center justify-center gap-2">
          <Radio size={13} className="text-coral-500" />
          SkillNxt · Communication Learning Path
        </p>
        <h1
          ref={headingRef}
          className="font-display text-4xl sm:text-6xl font-medium leading-[1.05] text-charcoal-900 dark:text-cream-100"
        >
          Seven grades.{" "}
          <span className="text-gradient-signal italic">One voice,</span>
          <br className="hidden sm:block" /> getting stronger every year.
        </h1>
        <p
          ref={subcopyRef}
          className="mx-auto mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-charcoal-700/75 dark:text-cream-100/65"
        >
          From a first polite greeting in Grade 3 to a defended capstone
          keynote in Grade 9 — a class-by-class path through public
          speaking, debate, and leadership communication.
        </p>
        <div ref={actionsRef} className="mt-9 flex items-center justify-center gap-3">
          <a
            href="#path"
            className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-mono text-sm font-medium text-charcoal-950 shadow-glow transition-shadow hover:shadow-glow-lg"
          >
            <Sparkles size={15} />
            View the path
          </a>
        </div>
      </section>

      {/* GRADE PATH */}
      <section
        id="path"
        ref={pathSectionRef}
        className="mx-auto max-w-5xl px-6 pb-32"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 text-center"
          data-reveal
        >
          <p className="eyebrow mb-2">The Path</p>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-charcoal-900 dark:text-cream-100">
            Pick a grade to see what's inside
          </h2>
        </motion.div>

        <GradePath grades={grades} />
      </section>
    </motion.main>
  );
}
