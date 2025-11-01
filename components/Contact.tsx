"use client";

import { motion } from "framer-motion";
import { links } from "@/lib/data";
import { Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="glass p-8 text-center">
        <motion.h3 initial={{ scale: 0.98, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="text-xl font-semibold">
          Let?s build something exceptional
        </motion.h3>
        <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Available for senior frontend roles, lead UI engineering, and selective freelance.
        </p>
        <div className="mt-6">
          <a href={links.email} className="inline-flex items-center gap-2 glass px-5 py-3 rounded-xl">
            <Mail size={16} /> hello@example.dev
          </a>
        </div>
      </div>
    </section>
  );
}
