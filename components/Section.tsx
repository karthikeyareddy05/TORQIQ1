"use client";
import { motion, useReducedMotion } from 'framer-motion';
import { clsx } from 'clsx';

export default function Section({ id, className, children, as: As = 'section', title }: { id?: string; className?: string; children: React.ReactNode; as?: any; title?: string; }) {
  const reduce = useReducedMotion();
  return (
    <As id={id} className={clsx('section py-16 md:py-24', className)} aria-label={title}>
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </As>
  );
}
