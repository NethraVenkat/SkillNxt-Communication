import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Plays the hero load-in: eyebrow -> display headline (char-split-free, just
 * a soft rise + gradient sweep) -> subcopy -> CTA row.
 * Expects refs: { eyebrow, heading, subcopy, actions }
 */
export function playHeroTimeline(refs) {
  if (prefersReducedMotion()) {
    Object.values(refs).forEach((el) => el && gsap.set(el, { opacity: 1, y: 0 }));
    return () => {};
  }

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  const { eyebrow, heading, subcopy, actions } = refs;

  gsap.set([eyebrow, heading, subcopy, actions], { opacity: 0, y: 24 });

  if (eyebrow) tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.5 });
  if (heading)
    tl.to(heading, { opacity: 1, y: 0, duration: 0.8 }, "-=0.25");
  if (subcopy) tl.to(subcopy, { opacity: 1, y: 0, duration: 0.6 }, "-=0.45");
  if (actions) tl.to(actions, { opacity: 1, y: 0, duration: 0.5 }, "-=0.35");

  return () => tl.kill();
}

/**
 * Registers a scroll-triggered reveal group: every direct child of
 * `container` matching `selector` rises + fades in as it enters the
 * viewport, staggered.
 */
export function revealOnScroll(container, selector = "[data-reveal]") {
  if (!container) return () => {};
  const targets = container.querySelectorAll(selector);
  if (!targets.length) return () => {};

  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return () => {};
  }

  const ctx = gsap.context(() => {
    gsap.set(targets, { opacity: 0, y: 32 });
    ScrollTrigger.batch(targets, {
      start: "top 85%",
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        }),
      once: true,
    });
  }, container);

  return () => ctx.revert();
}
