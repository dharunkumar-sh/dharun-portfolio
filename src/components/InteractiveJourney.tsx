import React, { useCallback, useMemo, useRef, useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Target,
  Code,
  Zap,
  Rocket,
  ChevronRight,
} from "lucide-react";

interface TimelineItem {
  id: number;
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  details?: string[];
  color: string;
  bgGradient: string;
}

// Move journey data outside component to prevent recreation on every render
const JOURNEY_DATA: TimelineItem[] = [
  {
    id: 1,
    year: "2023",
    title: "Started Engineering",
    description:
      "Began B.Tech. IT at Meenakshi Sundararajan Engineering College",
    icon: <GraduationCap size={32} />,
    details: [
      "Started learning engineering",
      "Joined club community",
      "Involved in coding projects",
    ],
    color: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-600/10 to-cyan-600/10",
  },
  {
    id: 2,
    year: "2024",
    title: "First Winning Hackathon",
    description: "Won third place in SA Engineering College Hackathon",
    icon: <Zap size={32} />,
    details: [
      "Gathered innovative idea",
      "Competed with fellow teams",
      "Developed unique solution",
    ],
    color: "from-yellow-500 to-orange-500",
    bgGradient: "from-yellow-600/10 to-orange-600/10",
  },
  {
    id: 3,
    year: "2025",
    title: "Professional Internship",
    description: "React Development Intern at Tripletsoft LLC",
    icon: <Code size={32} />,
    details: [
      "Achieved Industry experience",
      "Worked with React.js and Redux",
      "Delivered unique solutions to problems",
    ],
    color: "from-green-500 to-emerald-500",
    bgGradient: "from-green-600/10 to-emerald-600/10",
  },
  {
    id: 4,
    year: "2026",
    title: "Full Stack & Mobile Internships",
    description:
      "Full Stack Developer at Grafixui & React Native Developer at Hexaware Technologies.",
    icon: <Target size={32} />,
    details: [
      "Full Stack Web Apps",
      "React Native Mobile",
      "Production UI/UX",
    ],
    color: "from-purple-500 to-violet-500",
    bgGradient: "from-purple-600/10 to-violet-600/10",
  },
  {
    id: 5,
    year: "2027",
    title: "Graduation",
    description:
      "Will be graduating B.Tech IT Engineering from Meenakshi Sundararajan Engineering College",
    icon: <GraduationCap size={32} />,
    details: [
      "Complete B.Tech IT",
      "Undergraduate IT degree",
      "Preparing for next career step",
    ],
    color: "from-emerald-500 to-teal-500",
    bgGradient: "from-emerald-600/10 to-teal-600/10",
  },
];

const InteractiveJourney: React.FC = () => {
  const [activeId, setActiveId] = useState<number | null>(1);
  const containerRef = useRef<HTMLDivElement>(null);

  // Memoize active journey item to prevent unnecessary re-computation
  const activeJourney = useMemo(
    () => JOURNEY_DATA.find((item) => item.id === activeId),
    [activeId],
  );

  // Memoize click handler to prevent function recreation
  const handleItemClick = useCallback((id: number) => {
    setActiveId(id);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <div ref={containerRef} className="w-full flex flex-col gap-5 sm:gap-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
            Milestones
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mt-1">
            Growth Timeline
          </h3>
        </div>
      </div>

      {/* Horizontal Year Selector Tabs (mirrors left-side tab layout) */}
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {JOURNEY_DATA.map((item) => {
          const isActive = activeId === item.id;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`relative py-3 px-2 rounded-xl text-center overflow-hidden transition-all duration-300 border backdrop-blur-sm cursor-pointer ${
                isActive
                  ? "bg-gray-800/80 border-gray-600 shadow-lg"
                  : "bg-gray-900/40 border-gray-800 hover:bg-gray-800/50"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeYearBackground"
                  className={`absolute inset-0 opacity-20 bg-gradient-to-br ${item.color}`}
                  transition={{ duration: 0.25 }}
                />
              )}
              <span
                className={`relative z-10 text-xs sm:text-sm font-bold tracking-wide transition-colors ${
                  isActive ? "text-white" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {item.year}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Active Journey Card */}
      <div className="relative min-h-[250px] rounded-2xl bg-gray-900/70 border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl">
        <AnimatePresence mode="wait">
          {activeJourney && (
            <motion.div
              key={activeJourney.id}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative z-10 p-6 sm:p-7 flex flex-col justify-between h-full"
            >
              {/* Decorative glowing orb */}
              <div
                className={`absolute -top-10 -right-10 w-36 h-36 blur-3xl rounded-full bg-gradient-to-br ${activeJourney.color} opacity-20 pointer-events-none`}
              />

              <div>
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${activeJourney.color} text-white shrink-0 shadow-lg`}
                  >
                    <div className="w-6 h-6 flex items-center justify-center">
                      {activeJourney.icon}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white bg-gradient-to-r ${activeJourney.color} mb-1.5`}
                    >
                      {activeJourney.year}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                      {activeJourney.title}
                    </h4>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-5">
                  {activeJourney.description}
                </p>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                  {activeJourney.details?.map((detail, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.06 + 0.08 }}
                      className={`p-2.5 rounded-xl bg-gradient-to-br ${activeJourney.bgGradient} border border-white/10 hover:border-white/20 transition-all duration-300`}
                    >
                      <div className="flex items-start gap-1.5 min-w-0">
                        <ChevronRight
                          size={14}
                          className="text-cyan-400 shrink-0 mt-0.5"
                        />
                        <p className="text-xs text-gray-300 leading-snug break-words min-w-0">
                          {detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="pt-3 border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-400">
                    Journey Progress
                  </span>
                  <span
                    className={`text-xs font-bold bg-gradient-to-r ${activeJourney.color} bg-clip-text text-transparent`}
                  >
                    {Math.round(
                      (activeJourney.id / JOURNEY_DATA.length) * 100,
                    )}
                    %
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(activeJourney.id / JOURNEY_DATA.length) * 100}%`,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${activeJourney.color} rounded-full`}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default InteractiveJourney;
