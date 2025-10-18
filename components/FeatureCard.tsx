"use client";
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

export default function FeatureCard({ title, desc, icon, className }: { title: string; desc: string; icon?: React.ReactNode; className?: string; }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className={clsx('rounded-2xl border p-6 bg-white shadow-sm', className)}>
      <div className="flex items-start gap-3">
        {icon}
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-gray-700 mt-1 text-sm leading-6">{desc}</p>
        </div>
      </div>
    </motion.div>
  );
}
