"use client";

import { projects } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold gradient-text">Featured Projects</h2>
        <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">Production-grade builds illustrating performance, DX, and architectural thinking.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
