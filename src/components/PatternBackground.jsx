import { useEffect, useRef } from "react";

/**
 * PatternBackground — "Signal Field"
 *
 * A low-opacity canvas of drifting nodes wired together like a live audio
 * network. Nodes gently repel from the pointer and brighten the connecting
 * lines nearby, echoing a voice/signal visualizer — a nod to the
 * communication-curriculum subject matter. Pure canvas + rAF, no deps.
 *
 * Sits behind all content (-z-10), ignores pointer events on real UI,
 * and collapses to a slow, static-feeling ambient drift when the user
 * has requested reduced motion. Reads the active theme live off
 * `document.documentElement` every frame (see colors()) rather than via a
 * React prop, so toggling dark/light recolors the field instantly without
 * ever needing to remount the canvas or reload the page.
 */
export default function PatternBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let raf = null;
    let pointer = { x: -9999, y: -9999, active: false };

    const isDark = () => document.documentElement.classList.contains("dark");

    function colors() {
      // Warm signal palette; light mode uses deeper-saturated lines on cream.
      return isDark()
        ? {
            node: "rgba(245, 236, 223, 0.55)",
            lineBase: "rgba(242, 169, 59, 0.10)",
            lineNear: "rgba(255, 107, 74, 0.55)",
            ring: "rgba(240, 70, 111, 0.35)",
          }
        : {
            node: "rgba(40, 33, 26, 0.35)",
            lineBase: "rgba(226, 146, 31, 0.12)",
            lineNear: "rgba(232, 84, 54, 0.45)",
            ring: "rgba(210, 47, 88, 0.28)",
          };
    }

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = reduceMotion ? 18000 : 11000;
      const count = Math.max(24, Math.floor((width * height) / density));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (reduceMotion ? 0.05 : 0.18),
        vy: (Math.random() - 0.5) * (reduceMotion ? 0.05 : 0.18),
        r: 1 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function step(t) {
      const c = colors();
      ctx.clearRect(0, 0, width, height);

      // Drift + pointer repulsion
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist2 = dx * dx + dy * dy;
          const radius = 140;
          if (dist2 < radius * radius) {
            const dist = Math.sqrt(dist2) || 1;
            const force = (1 - dist / radius) * 0.6;
            n.x += (dx / dist) * force;
            n.y += (dy / dist) * force;
          }
        }

        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;
      }

      // Connective lines (only within a link radius, brighter near pointer)
      const linkDist = 120;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            const midX = (a.x + b.x) / 2;
            const midY = (a.y + b.y) / 2;
            const pdx = midX - pointer.x;
            const pdy = midY - pointer.y;
            const nearPointer =
              pointer.active && pdx * pdx + pdy * pdy < 200 * 200;
            ctx.strokeStyle = nearPointer ? c.lineNear : c.lineBase;
            ctx.lineWidth = nearPointer ? 1 : 0.6;
            ctx.globalAlpha = 1 - dist / linkDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // Nodes
      for (const n of nodes) {
        const pulse = reduceMotion
          ? 1
          : 1 + Math.sin(t / 900 + n.phase) * 0.25;
        ctx.beginPath();
        ctx.fillStyle = c.node;
        ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pointer "listening" ring — a soft transmission pulse
      if (pointer.active && !reduceMotion) {
        const pulse = (t % 1400) / 1400;
        ctx.beginPath();
        ctx.strokeStyle = c.ring;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 1 - pulse;
        ctx.arc(pointer.x, pointer.y, 24 + pulse * 60, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      raf = requestAnimationFrame(step);
    }

    function handlePointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }
    function handlePointerLeave() {
      pointer.active = false;
    }

    resize();
    raf = requestAnimationFrame(step);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
    // Re-init is unnecessary on theme change; colors() reads the DOM live.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Ambient gradient wash beneath the canvas, echoing the old blob approach */}
      <div className="absolute inset-0 bg-cream-50 dark:bg-charcoal-950 transition-colors duration-500" />
      <div className="absolute -top-1/4 -left-1/4 h-[60vh] w-[60vh] rounded-full bg-amber-400/10 dark:bg-amber-400/[0.08] blur-[120px]" />
      <div className="absolute top-1/3 -right-1/4 h-[55vh] w-[55vh] rounded-full bg-rose-500/10 dark:bg-rose-500/[0.08] blur-[130px]" />
      <div className="absolute bottom-0 left-1/3 h-[45vh] w-[45vh] rounded-full bg-coral-500/10 dark:bg-coral-500/[0.07] blur-[110px]" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-70 dark:opacity-60"
        aria-hidden="true"
      />
    </div>
  );
}
