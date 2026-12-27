'use client';

import { motion } from 'framer-motion';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* Fast architectural top-to-bottom reveal veil on route navigation */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[120] pointer-events-none origin-top bg-ink"
      />

      {/* Smooth page glide entrance */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
