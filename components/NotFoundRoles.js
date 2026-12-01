"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const lines = [
  ["Developer", "I checked the URL. It's not me, it's the address."],
  ["UI/UX designer", "The empty space is intentional. Very minimal."],
  ["Product thinker", "Let's find out where you actually wanted to go."],
];

export default function NotFoundRoles() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % lines.length), 3200);
    return () => clearInterval(t);
  }, [reduce]);

  if (reduce) {
    return (
      <ul className="space-y-2 text-[15px]">
        {lines.map(([r, t]) => (<li key={r}><span className="text-accent">{r}:</span> {t}</li>))}
      </ul>
    );
  }
  const [role, text] = lines[i];
  return (
    <div className="min-h-[3.2rem]" aria-live="off">
      <AnimatePresence mode="wait">
        <motion.p key={role} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="text-[15px]">
          <span className="text-accent">{role}:</span> {text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
