"use client";

import { motion } from "framer-motion";
import { Github, Globe } from "lucide-react";
import type { Project } from "@/lib/data";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="glass p-6 flex flex-col justify-between"
    >
      <div>
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {project.tech.map((t) => (
            <span key={t} className="px-2 py-1 rounded-lg bg-white/5 border border-white/10">{t}</span>
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-center gap-3">
        {project.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" className="inline-flex items-center gap-1 text-sm hover:text-brand-400">
            {l.icon === "Github" && <Github size={16} />}
            {l.icon === "Globe" && <Globe size={16} />}
            <span>{l.label}</span>
          </a>
        ))}
      </div>
    </motion.div>
  );
}
