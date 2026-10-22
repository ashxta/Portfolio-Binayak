import { useEffect, useState, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { rise } from "@/lib/motion";

/** 3D tilt toward the pointer with a spring, plus a light-following glare. */
export const TiltCard = ({ children, className }: { children: ReactNode; className?: string }) => {
  const x = useMotionValue(0.5), y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 200, damping: 20 }), sy = useSpring(y, { stiffness: 200, damping: 20 });
  const rY = useTransform(sx, [0, 1], [-8, 8]), rX = useTransform(sy, [0, 1], [8, -8]);
  const px = useTransform(sx, (v) => v * 100), py = useTransform(sy, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${px}% ${py}%, hsl(271 91% 65% / 0.16), transparent 60%)`;
  return (
    <motion.div
      variants={rise}
      style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width); y.set((e.clientY - r.top) / r.height); }}
      onPointerLeave={() => { x.set(0.5); y.set(0.5); }}
      className={`relative ${className ?? ""}`}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glare }} />
      {children}
    </motion.div>
  );
};

/** Pulls its child toward the pointer. */
export const Magnetic = ({ children }: { children: ReactNode }) => {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 });
  return (
    <motion.div
      style={{ x: sx, y: sy }} className="inline-block"
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.35); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
};

/** Glowing ring that trails the pointer; fine pointers only, native cursor stays. */
export const CursorFollower = () => {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 }), sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [on, setOn] = useState(false), [big, setBig] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOn(true);
    const mv = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); setBig(!!(e.target as HTMLElement).closest("a,button")); };
    window.addEventListener("pointermove", mv, { passive: true });
    return () => window.removeEventListener("pointermove", mv);
  }, [x, y]);
  if (!on) return null;
  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[70]">
      <motion.div animate={{ scale: big ? 1.8 : 1 }} className="-ml-4 -mt-4 h-8 w-8 rounded-full border border-accent/70 shadow-[0_0_18px_hsl(271_91%_65%/0.6)]" />
    </motion.div>
  );
};
