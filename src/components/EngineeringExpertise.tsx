import React from "react";
import { motion } from "framer-motion";
import {
  Layout,
  Server,
  Layers,
  Smartphone,
  Cpu,
} from "lucide-react";

interface ExpertiseItem {
  title: string;
  problemSolved: string;
  focus: string;
  icon: React.ElementType;
  gradient: string;
}

const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    title: "Frontend Engineering",
    problemSolved:
      "Fast, accessible interfaces built with modular components and predictable state.",
    focus: "UI/UX Systems · State · Performance",
    icon: Layout,
    gradient: "bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent",
  },
  {
    title: "Backend Development",
    problemSolved:
      "Resilient APIs, clean database schemas, and secure server-side logic.",
    focus: "API Design · Databases · Auth & Security",
    icon: Server,
    gradient: "bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent",
  },
  {
    title: "Full-Stack Architecture",
    problemSolved:
      "Cohesive end-to-end web systems engineered to scale cleanly.",
    focus: "End-to-End · Clean Code · Scalability",
    icon: Layers,
    gradient: "bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent",
  },
  {
    title: "Mobile App Development",
    problemSolved:
      "Smooth, native-feeling mobile experiences with reliable API sync.",
    focus: "Cross-Platform · Mobile UX · Native Sync",
    icon: Smartphone,
    gradient: "bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent",
  },
  {
    title: "AI Integration",
    problemSolved:
      "Intelligent, automated workflows powered by production-ready AI.",
    focus: "LLM Workflows · Automation · Applied AI",
    icon: Cpu,
    gradient: "bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent",
  },
];

const EngineeringExpertise: React.FC = () => {
  return (
    <section className="py-14 lg:py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-10 lg:mb-14"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
            Core Capabilities
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold mb-3 text-obsidian-text">
            Engineering Expertise
          </h2>
          <p className="text-base lg:text-xl text-obsidian-secondary max-w-2xl mx-auto">
            Focused on solving real-world engineering challenges across the
            modern software lifecycle.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-5 lg:gap-6">
          {EXPERTISE_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.35 }}
              whileHover={{ y: -5 }}
              className="group relative w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-1rem)] flex flex-col justify-between p-6 lg:p-7 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-accent/50 transition-all duration-300"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl ${item.gradient} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300`}
                >
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-obsidian-text mb-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-obsidian-secondary leading-relaxed mb-4">
                  {item.problemSolved}
                </p>
              </div>

              <div className="pt-3 border-t border-obsidian-border">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                  {item.focus}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringExpertise;
