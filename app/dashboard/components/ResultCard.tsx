"use client";
import { motion } from 'framer-motion';

export default function ResultCard() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-2xl border p-5 bg-white">
      <h3 className="text-lg font-semibold">Recent Diagnostics</h3>
      <p className="text-gray-700 mt-2">No recent items. Submit a query to see results here.</p>
    </motion.div>
  );
}
