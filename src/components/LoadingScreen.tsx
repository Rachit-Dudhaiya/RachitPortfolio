import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  label?: string;
  inline?: boolean;
  durationMs?: number;
}

/** Animated editorial loading screen used for initial mount, route transitions, and async page loads. */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  label = 'Loading Experience',
  inline = false,
  durationMs = 600,
}) => {
  const reduceMotion = useReducedMotion();

  const content = (
    <div className="flex flex-col items-center gap-6 px-6 select-none">
      {/* Orbital Rings + RD Monogram */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        <motion.span
          aria-hidden="true"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 2.2, ease: 'linear', repeat: Infinity }}
          className="absolute inset-0 rounded-full border border-dashed border-ink/25"
        />
        <motion.span
          aria-hidden="true"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 1.4, ease: 'linear', repeat: Infinity }}
          className="absolute inset-1.5 rounded-full border-2 border-transparent border-t-vermillion border-r-vermillion/40"
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="w-11 h-11 rounded-full bg-paper-deep border border-rule flex items-center justify-center shadow-xs"
        >
          <span className="font-sans font-extrabold text-sm tracking-tight text-ink">
            RD<span className="text-vermillion">.</span>
          </span>
        </motion.div>
      </div>

      {/* Label + Animated Progress Bar */}
      <div className="w-44 space-y-2.5 text-center">
        <div className="flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-pencil">
          <span className="w-1.5 h-1.5 rounded-full bg-vermillion animate-pulse" />
          <span>{label}</span>
        </div>

        <div className="w-full h-[3px] rounded-full bg-rule overflow-hidden">
          {inline ? (
            <motion.div
              initial={{ x: '-100%' }}
              animate={reduceMotion ? { x: '0%' } : { x: ['-100%', '100%'] }}
              transition={{ duration: 1.1, ease: 'easeInOut', repeat: Infinity }}
              className="h-full w-1/2 rounded-full bg-vermillion"
            />
          ) : (
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: reduceMotion ? 0.05 : Math.max(0.25, durationMs / 1000),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full rounded-full bg-vermillion"
            />
          )}
        </div>
      </div>
    </div>
  );

  if (inline) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={label}
        className="min-h-[70vh] w-full flex items-center justify-center"
      >
        {content}
      </div>
    );
  }

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={label}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
      transition={{ duration: reduceMotion ? 0.05 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-paper text-ink flex items-center justify-center pointer-events-auto"
    >
      {content}
    </motion.div>
  );
};

export default LoadingScreen;
