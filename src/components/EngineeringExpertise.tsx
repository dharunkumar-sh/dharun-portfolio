import React from "react";
import { motion } from "framer-motion";
import {
  Layout,
  Server,
  Layers,
  Smartphone,
  Cpu,
  Cloud,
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
      "Eliminating sluggish interfaces and inconsistent UIs by engineering accessible, responsive component systems with predictable state and smooth interactions.",
    focus: "UI/UX Systems · State Architecture · Performance",
    icon: Layout,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "Backend Development",
    problemSolved:
      "Solving data bottlenecks and security gaps through resilient API design, normalized database schemas, and clean server-side business logic.",
    focus: "API Design · Database Modeling · Auth & Security",
    icon: Server,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Full-Stack Architecture",
    problemSolved:
      "Bridging product vision and production reality by delivering cohesive, end-to-end web systems that remain maintainable as teams and features grow.",
    focus: "End-to-End Delivery · Clean Code · Scalability",
    icon: Layers,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Mobile App Development",
    problemSolved:
      "Delivering consistent, native-feeling mobile experiences across devices while keeping UI responsiveness and API synchronization reliable.",
    focus: "Cross-Platform · Mobile UX · Native Integration",
    icon: Smartphone,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "AI Integration",
    problemSolved:
      "Turning raw data and manual workflows into intelligent, automated user experiences with practical, production-ready AI capabilities.",
    focus: "LLM Workflows · Smart Automation · Applied AI",
    icon: Cpu,
    gradient: "from-pink-500 to-rose-600",
  },
  {
    title: "Cloud Infrastructure",
    problemSolved:
      "Removing deployment friction and downtime with automated pipelines, reproducible environments, and edge-ready cloud hosting.",
    focus: "CI/CD Pipelines · Cloud Hosting · Observability",
    icon: Cloud,
    gradient: "from-sky-500 to-indigo-600",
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
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-2">
            Core Capabilities
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Engineering Expertise
            </span>
          </h2>
          <p className="text-base lg:text-xl text-gray-400 max-w-2xl mx-auto">
            Focused on solving real-world engineering challenges across the
            modern software lifecycle.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {EXPERTISE_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.35 }}
              whileHover={{ y: -5 }}
              className="group relative flex flex-col justify-between p-6 lg:p-7 rounded-2xl bg-gray-900/80 backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 transition-all duration-300 shadow-xl"
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform duration-300`}
                >
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {item.problemSolved}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400/90">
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
