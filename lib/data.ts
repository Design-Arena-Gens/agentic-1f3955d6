import { Github, Globe } from "lucide-react";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  links: { label: string; href: string; icon?: string }[];
};

export const projects: Project[] = [
  {
    title: "Realtime Collaboration Platform",
    description:
      "A Figma-like whiteboard with CRDT-powered realtime sync, canvas rendering optimizations, and multi-cursor presence.",
    tech: ["Next.js", "React", "Tailwind", "WebRTC", "CRDT", "Postgres"],
    links: [
      { label: "Live", href: "https://example.com", icon: "Globe" },
      { label: "Code", href: "https://github.com/example/realtime", icon: "Github" },
    ],
  },
  {
    title: "Headless Commerce Starter",
    description:
      "Composable storefront with edge caching, ISR, and Stripe. Ships with CMS hooks for Sanity/WordPress.",
    tech: ["Next.js", "Vercel Edge", "Stripe", "Tailwind", "Sanity"],
    links: [
      { label: "Live", href: "https://example.com", icon: "Globe" },
      { label: "Code", href: "https://github.com/example/commerce", icon: "Github" },
    ],
  },
  {
    title: "Go Microservices Boilerplate",
    description:
      "gRPC microservices in Go with OpenTelemetry, Kafka, and Kubernetes deployment manifests.",
    tech: ["Go", "gRPC", "Kafka", "Docker", "Kubernetes"],
    links: [
      { label: "Docs", href: "https://example.com" },
      { label: "Code", href: "https://github.com/example/go-micro", icon: "Github" },
    ],
  },
];

export const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "HyperScale Co.",
    period: "2022 ? Present",
    points: [
      "Led migration to Next.js App Router, reducing TTFB by 35%",
      "Built design system, cutting UI delivery time by 50%",
      "Partnered with backend on GraphQL federation and caching"
    ],
  },
  {
    role: "Full-Stack Engineer",
    company: "Creative Labs",
    period: "2019 ? 2022",
    points: [
      "Shipped multi-tenant SaaS (Node, Express, MongoDB)",
      "Scaled to 1M+ MAU with observability and SLOs",
      "Implemented content pipelines integrating WordPress headless"
    ],
  },
];

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  backend: ["Node.js", "Express.js", "MongoDB", "Go", "GraphQL"],
  tooling: ["Vercel", "Playwright", "Vitest", "ESBuild", "Docker"],
};

export const links = {
  github: "https://github.com/example",
  linkedin: "https://linkedin.com/in/example",
  email: "mailto:hello@example.dev",
  resume: "https://example.com/resume.pdf",
};
