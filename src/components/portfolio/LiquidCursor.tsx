import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, select, label";

const LiquidCursor = () => {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Crisp inner dot + silky spring outer glass ring
  const dotX = useSpring(rawX, { stiffness: 750, damping: 42 });
  const dotY = useSpring(rawY, { stiffness: 750, damping: 42 });
  const ringX = useSpring(rawX, { stiffness: 220, damping: 26 });
  const ringY = useSpring(rawY, { stiffness: 220, damping: 26 });

  useEffect(() => {
    if (reduced || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [reduced, rawX, rawY]);

  if (!enabled || reduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Trailing Liquid Glass Halo Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : hovering ? 1.55 : 1,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="-ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-primary/50 bg-primary/[0.06] shadow-[0_0_20px_rgba(96,165,250,0.22)] backdrop-blur-[2px]"
      />

      {/* Crisp Center Accent Dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible ? (hovering ? 0.45 : 0.95) : 0,
          scale: pressed ? 0.7 : hovering ? 0.6 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(96,165,250,0.8)]"
      />
    </div>
  );
};

export default LiquidCursor;
