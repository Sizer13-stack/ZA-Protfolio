"use client";
import { motion } from "framer-motion";

// The "0" of the 404: a wireframe image placeholder (a box with an X), like the ones in my sketches.
export default function WireframeZero() {
  return (
    <motion.span
      className="relative inline-block h-[0.74em] w-[0.58em] border-[0.035em] border-dashed border-ink"
      animate={{ rotate: [-3, 3, -3] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg className="absolute inset-0 h-full w-full text-ink/40" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
        <path d="M0 0L100 100M100 0L0 100" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute bottom-[0.06em] left-[0.1em] text-[0.065em] font-normal leading-none tracking-normal text-muted" style={{ fontFamily: "'Instrument Sans Variable', sans-serif" }}>image</span>
    </motion.span>
  );
}
