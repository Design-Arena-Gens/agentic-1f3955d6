"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="text-2xl sm:text-3xl font-semibold gradient-text mb-8">Experience</h2>
      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.role}
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="glass p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-lg font-semibold">{exp.role} ? {exp.company}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{exp.period}</div>
            </div>
            <ul className="mt-4 list-disc pl-6 text-sm space-y-2 text-slate-700 dark:text-slate-300">
              {exp.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
