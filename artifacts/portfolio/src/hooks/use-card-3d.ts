import { useRef } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

export function useCard3D(strength = 12) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);
  const scale = useSpring(1, { stiffness: 280, damping: 22 });

  const x = useSpring(rawX, { stiffness: 200, damping: 22 });
  const y = useSpring(rawY, { stiffness: 200, damping: 22 });

  const rotateX = useTransform(y, [-0.5, 0.5], [`${strength}deg`, `-${strength}deg`]);
  const rotateY = useTransform(x, [-0.5, 0.5], [`-${strength}deg`, `${strength}deg`]);

  const shineBackground = useTransform(
    [shineX, shineY],
    ([sx, sy]) =>
      `radial-gradient(ellipse at ${sx}% ${sy}%, rgba(168,85,247,0.07) 0%, rgba(99,102,241,0.03) 45%, transparent 65%)`
  );

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    shineX.set(((e.clientX - rect.left) / rect.width) * 100);
    shineY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function onMouseLeave() {
    rawX.set(0); rawY.set(0);
    shineX.set(50); shineY.set(50);
    scale.set(1);
  }

  function onMouseEnter() {
    scale.set(1.04);
  }

  return { ref, rotateX, rotateY, scale, shineBackground, onMouseMove, onMouseLeave, onMouseEnter };
}
