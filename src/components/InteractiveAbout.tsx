import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Rocket, Terminal, Heart, Zap } from "lucide-react";

const InteractiveAbout: React.FC = () => {
  const [activeCard, setActiveCard] = useState<string>("journey");

  const cards = [
    {
      id: "journey",
      title: "Background",
      icon: Brain,
      color: "from-cyan-400 to-blue-600",
      bgGlow: "bg-cyan-500/20",
      content: (
        <div className="space-y-4">
          <p className="text-obsidian-secondary leading-relaxed">
            I'm currently pursuing my B.Tech. in Information Technology at
            Meenakshi Sundararajan Engineering College (2023–2027) while gaining
            hands-on experience in Full Stack Development, React.js, Next.js,
            TypeScript, and AI integration across personal and collaborative
            projects.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {["React.js", "Next.js", "TypeScript", "AI Integration", "Full Stack"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-accent-subtle text-accent border border-obsidian-border shadow-md shadow-black/40"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "drive",
      title: "What Drives Me",
      icon: Rocket,
      color: "from-violet-400 to-fuchsia-600",
      bgGlow: "bg-violet-500/20",
      content: (
        <div className="space-y-4">
          <p className="text-obsidian-secondary leading-relaxed">
            I enjoy transforming ideas into scalable, intuitive, and
            high-performance applications while continuously exploring best
            practices in frontend engineering, backend development, cloud
            technologies, and AI integration.
          </p>
          <div className="flex items-center gap-3 pt-2 text-accent">
            <Zap size={18} />
            <span className="text-sm font-medium">
              Building technology that matters
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "philosophy",
      title: "Philosophy",
      icon: Heart,
      color: "from-accent to-accent-hover",
      bgGlow: "bg-accent-subtle",
      content: (
        <div className="space-y-4">
          <p className="text-obsidian-secondary leading-relaxed">
            I believe great software is built on clean, maintainable code,
            thoughtful UI/UX design, and solid architecture. Every product should
            solve real-world problems while delivering meaningful user
            experiences.
          </p>
          <div className="w-full bg-obsidian-elevated rounded-full h-1.5 mt-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="h-full bg-accent"
            />
          </div>
        </div>
      ),
    },
    {
      id: "vibe",
      title: "Developer Mode",
      icon: Terminal,
      color: "from-accent to-accent-hover",
      bgGlow: "bg-accent-subtle",
      content: (
        <div className="space-y-3 font-mono text-sm">
          <div className="flex gap-2 items-center text-obsidian-muted">
            <span className="text-accent">~</span>
            <span>./build_scalable_apps.sh</span>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent"
          >
            &gt; Stack: React.js • Next.js • TypeScript • Zustand • Leaflet ✓
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-obsidian-secondary"
          >
            &gt; Integrating AI, designing APIs &amp; shipping end-to-end web
            applications.
          </motion.p>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Profile
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-obsidian-text mt-1">
            Beyond the Code
          </h3>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card) => {
          const isActive = activeCard === card.id;
          const Icon = card.icon;

          return (
            <motion.button
              key={card.id}
              onClick={() => setActiveCard(card.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative p-4 rounded-xl text-left overflow-hidden transition-all duration-300 ${
                isActive
                  ? "bg-obsidian-elevated border-obsidian-border shadow-md shadow-black/40"
                  : "bg-obsidian-surface border-obsidian-border hover:bg-obsidian-elevated"
              } border group`}
            >
              {/* Background Highlight */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="activeTabBackground"
                    className="absolute inset-0 bg-accent-subtle opacity-60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </AnimatePresence>

              <div className="relative z-10 flex items-center gap-3">
                <div
                  className={`p-2 rounded-lg transition-colors duration-300 ${
                    isActive
                      ? "bg-accent text-accent-text"
                      : "bg-obsidian-bg text-obsidian-secondary group-hover:text-obsidian-text"
                  }`}
                >
                  <Icon size={18} />
                </div>
                <span
                  className={`font-semibold text-sm sm:text-base transition-colors duration-300 ${
                    isActive
                      ? "text-obsidian-text"
                      : "text-obsidian-secondary group-hover:text-obsidian-text"
                  }`}
                >
                  {card.title}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Active Content Area */}
      <div className="relative min-h-[250px] p-6 sm:p-7 rounded-2xl bg-obsidian-surface border border-obsidian-border overflow-hidden">
        <AnimatePresence mode="wait">
          {cards.map(
            (card) =>
              activeCard === card.id && (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative z-10 h-full flex flex-col"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-8 w-1.5 rounded-full bg-accent" />
                    <h3 className="text-xl sm:text-2xl font-bold text-accent">
                      {card.title}
                    </h3>
                  </div>

                  <div className="flex-grow">{card.content}</div>
                </motion.div>
              ),
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default InteractiveAbout;
