"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function GlassCard({ children, className, delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={clsx(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl",
        "before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-br before:from-white/15 before:via-transparent before:to-white/5",
        "after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:border after:border-white/10",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
