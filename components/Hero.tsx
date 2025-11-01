"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { links } from "@/lib/data";

export function Hero() {
  return (
    <section className="section pt-16 sm:pt-24" id="hero">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl sm:text-6xl font-bold leading-tight">
            Building delightful UIs with
            <span className="block gradient-text">world-class engineering.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl">
            Senior frontend developer specialized in React/Next.js, with full?stack range across Node.js, Go, and modern cloud.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#projects" className="glass px-5 py-3 rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-brand-500/20">
              View Projects
            </Link>
            <Link href={links.resume} target="_blank" className="inline-flex items-center gap-2 border border-white/10 px-5 py-3 rounded-xl text-sm font-medium hover:bg-white/5">
              Resume <ArrowUpRight size={16} />
            </Link>
            <a aria-label="GitHub" href={links.github} target="_blank" className="p-3 rounded-xl glass">
              <Github size={18} />
            </a>
            <a aria-label="LinkedIn" href={links.linkedin} target="_blank" className="p-3 rounded-xl glass">
              <Linkedin size={18} />
            </a>
          </div>
        </motion.div>
        <motion.div initial={{ scale: 0.96, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          <div className="relative glass p-8">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500/20 via-fuchsia-500/20 to-emerald-500/20 blur-xl rounded-3xl -z-10" />
            <div className="grid grid-cols-3 gap-4 text-center text-xs">
              {[
                { k: "Frontend", v: "React ? Next.js" },
                { k: "Animation", v: "Framer Motion" },
                { k: "Styling", v: "Tailwind CSS" },
                { k: "Backend", v: "Node.js ? Go" },
                { k: "Data", v: "MongoDB" },
                { k: "CMS", v: "WordPress Headless" },
              ].map((item) => (
                <div key={item.k} className="rounded-xl border border-white/10 p-4 bg-white/5">
                  <div className="text-slate-500 dark:text-slate-400">{item.k}</div>
                  <div className="mt-1 font-medium">{item.v}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
