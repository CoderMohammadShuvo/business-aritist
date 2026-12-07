import { useEffect, useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

export function useMedia(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return match;
}

/** True when big scroll-pinned effects should run: desktop width and motion allowed. */
export function useCinematic() {
  const desktop = useMedia("(min-width: 1024px)");
  const reduce = useReducedMotion();
  return desktop && !reduce;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${dark ? "text-primary-glow" : "text-primary"}`}>
      <span className={`h-px w-10 ${dark ? "bg-primary-glow" : "bg-primary"}`} />{children}
    </p>
  );
}

/** Headline whose words rise into place when scrolled into view. */
export function Title({ text, className = "", accent = [] }: { text: string; className?: string; accent?: string[] }) {
  const words = text.split(" ");
  return (
    <motion.h2 className={`font-semibold leading-[0.98] ${className}`} aria-label={text}
      initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.05 }}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className={`inline-block ${accent.includes(w) ? "text-sky-gradient" : ""}`}
            variants={{ hide: { y: "105%" }, show: { y: 0 } }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

/** Pulls its child slightly toward the pointer. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };
  return <motion.div ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ x, y }} className="inline-block">{children}</motion.div>;
}

/** Card that tilts in 3D toward the pointer. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-9, 9]), { stiffness: 150, damping: 18 });
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { px.set(0.5); py.set(0.5); };
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div onPointerMove={move} onPointerLeave={leave} style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}
