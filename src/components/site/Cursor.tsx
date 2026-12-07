import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const INTERACTIVE = "a,button,[role=tab],input,select,textarea,label,summary";

/** Custom dot-and-ring cursor for mouse users. Off on touch devices and with reduced motion. */
export function Cursor() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target instanceof Element ? e.target : null;
      setHover(!!t?.closest(INTERACTIVE));
    };
    const press = () => setDown(true), release = () => setDown(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, [reduce, x, y]);

  if (!on) return null;
  const size = hover ? 64 : 34;
  return (
    <>
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-primary"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }} />
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full border border-primary mix-blend-multiply"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size, scale: down ? 0.8 : 1, backgroundColor: hover ? "color-mix(in oklab, var(--primary) 18%, transparent)" : "color-mix(in oklab, var(--primary) 0%, transparent)" }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }} />
    </>
  );
}
