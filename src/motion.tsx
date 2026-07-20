import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ---------- Reveal: fade + slide up when scrolled into view ---------- */

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Slide direction offset override, e.g. { x: -40, y: 0 } for slide-in-from-left */
  offset?: { x?: number; y?: number };
}

export function Reveal({ children, className, delay = 0, offset }: RevealProps) {
  const variants: Variants = offset
    ? {
        hidden: { opacity: 0, x: offset.x ?? 0, y: offset.y ?? 0 },
        visible: { opacity: 1, x: 0, y: 0 },
      }
    : revealVariants;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{ duration: 0.65, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- StaggerGrid / StaggerItem: cascading children reveal ---------- */

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

export function StaggerGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: easeOut },
  },
};

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
