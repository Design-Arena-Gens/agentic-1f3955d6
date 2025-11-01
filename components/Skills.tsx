"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export function Skills() {
  const groups = [
    { label: "Frontend", items: skills.frontend },
    { label: "Backend", items: skills.backend },
    { label: "Tooling", items: skills.tooling },
  ];
  return (
    <section id="skills" className="section">
      <h2 className="text-2xl sm:text-3xl font-semibold gradient-text mb-8">Skills</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((g, i) => (
          <motion.div
            key={g.label}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="glass p-6"
          >
            <div className="font-medium">{g.label}</div>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              {g.items.map((s) => (
                <span key={s} className="px-2 py-1 rounded-lg bg-white/5 border border-white/10">{s}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
