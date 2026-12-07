import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 70, damping: 28, mass: 0.8 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-sky-gradient" style={{ scaleX }} />;
}






/** Grows from a smaller rounded card to full size as it scrolls into view. */
export function ScrollGrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const still = useReducedMotion();
  const scale = useTransform(scrollYProgress, [0, 1], [still ? 1 : 0.82, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [still ? 1 : 0.3, 1]);
  return <motion.div ref={ref} style={{ scale, opacity }} className={className}>{children}</motion.div>;
}
