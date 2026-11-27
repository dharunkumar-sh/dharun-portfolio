import React, { Suspense, lazy } from "react";
import { motion, Variants } from "framer-motion";
import {
  Download,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Rocket,
  Cpu,
  Trophy,
  Briefcase,
  User,
  FolderGit2,
  BadgeCheck,
  Calendar,
  BarChart3,
  Mail,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import TypewriterEffect from "../components/TypewriterEffect";

const EngineeringExpertise = lazy(
  () => import("../components/EngineeringExpertise"),
);
const GitHubActivity = lazy(() => import("../components/GitHubActivity"));

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Dharun_Kumar_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const typewriterWords = [
    "Crafting scalable web apps with React.js, Next.js & TypeScript...",
    "Integrating intelligent AI workflows into modern interfaces...",
    "Engineering seamless full-stack & cross-platform experiences...",
    "Turning complex ideas into intuitive, high-performance UIs...",
    "Managing state with Zustand & interactive maps with Leaflet...",
    "Designing clean architectures & pixel-perfect user journeys...",
  ];

  const stats = [
    {
      label: "Projects Completed",
      value: "10+",
      icon: Rocket,
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      label: "Technologies Known",
      value: "8+",
      icon: Cpu,
      gradient: "from-violet-500 to-purple-600",
    },
    {
      label: "Hackathon Won",
      value: "1",
      icon: Trophy,
      gradient: "from-amber-500 to-orange-600",
    },
    {
      label: "Years of Experience",
      value: "2+",
      icon: Briefcase,
      gradient: "from-emerald-500 to-teal-600",
    },
  ];

  const socialLinks = [
    {
      icon: "/icons/github.webp",
      href: "https://github.com/dharunkumar-sh",
      label: "GitHub",
    },
    {
      icon: "/icons/linkedin.webp",
      href: "https://www.linkedin.com/in/dharun-kumar-sh",
      label: "LinkedIn",
    },
    {
      icon: "/icons/instagram.webp",
      href: "https://www.instagram.com/iam.dharunkumar",
      label: "Instagram",
    },
    {
      icon: "/icons/fiverr.png",
      href: "https://www.fiverr.com/dharunkumar",
      label: "Fiverr",
    },
    {
      icon: "/icons/x.png",
      href: "https://x.com/DharunSH0302006",
      label: "X",
    },
  ];

  const exploreCards = [
    {
      title: "About",
      path: "/about",
      description: "My background, career timeline, and technical stack",
      icon: User,
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      title: "Projects",
      path: "/projects",
      description: "Full-stack web apps, AI integrations, and case studies",
      icon: FolderGit2,
      gradient: "from-violet-500 to-purple-600",
    },
    {
      title: "Certifications",
      path: "/certifications",
      description: "Verified credentials, internships, and course honors",
      icon: BadgeCheck,
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      title: "Events",
      path: "/events",
      description: "Hackathons, workshops, and tech competitions",
      icon: Calendar,
      gradient: "from-amber-500 to-orange-600",
    },
    {
      title: "Stats",
      path: "/stats",
      description: "Live GitHub analytics, languages, and repositories",
      icon: BarChart3,
      gradient: "from-sky-500 to-indigo-600",
    },
    {
      title: "Contact",
      path: "/contact",
      description: "Get in touch for projects, roles, or collaborations",
      icon: Mail,
      gradient: "from-pink-500 to-rose-600",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center max-w-5xl mx-auto w-full"
        >
          {/* Eyebrow Status Pill */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-cyan-300">
                Hello, I&apos;m
              </span>
            </div>
          </motion.div>

          {/* Main Name Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-5 lg:mb-6 tracking-tight leading-tight bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%] animate-gradient"
          >
            Dharun Kumar S H
          </motion.h1>

          {/* Role & Typewriter */}
          <motion.div variants={itemVariants} className="mb-8 lg:mb-10">
            <h2 className="text-lg sm:text-2xl lg:text-3xl font-semibold text-gray-300/85 mb-4">
              Software Developer | Meta Certified Front-End Developer
            </h2>

            <div className="text-base sm:text-xl lg:text-2xl text-cyan-400 font-medium">
              <TypewriterEffect
                words={typewriterWords}
                className="min-h-[2.2em] flex items-center justify-center px-2"
              />
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 lg:mb-12"
          >
            <motion.button
              onClick={handleDownload}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 hover:opacity-95 transition-all duration-300 cursor-pointer"
            >
              <Download size={18} />
              Download Resume
            </motion.button>
            <motion.button
              onClick={() => navigate("/about")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gray-900/70 border border-white/15 hover:border-cyan-500/50 text-cyan-300 font-semibold rounded-xl hover:bg-cyan-500/10 backdrop-blur-xl transition-all duration-300 cursor-pointer"
            >
              View More
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5"
          >
            {socialLinks.map(({ icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.92 }}
                className="relative group p-3 lg:p-3.5 rounded-xl cursor-pointer bg-gray-900/80 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 shadow-lg shadow-black/20 backdrop-blur-xl"
              >
                <div className="h-6 w-6 lg:h-7 lg:w-7 flex items-center justify-center overflow-hidden rounded-md">
                  <img
                    src={icon}
                    alt={label}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 ${
                      label === "X" ? "scale-125 group-hover:scale-[1.38]" : ""
                    }`}
                  />
                </div>
                <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-gray-900/95 backdrop-blur-md border border-cyan-500/40 text-cyan-300 text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none shadow-lg shadow-cyan-500/10 z-20">
                  {label}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Bento Stats Section */}
      <section className="py-14 lg:py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-center mb-10 lg:mb-12"
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-3">
              <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                By the Numbers
              </span>
            </h2>
            <p className="text-base lg:text-xl text-gray-400 max-w-2xl mx-auto">
              A snapshot of my journey as a{" "}
              <span className="text-cyan-400 font-semibold">
                software developer
              </span>{" "}
              and{" "}
              <span className="text-violet-400 font-semibold">
                engineering student
              </span>
              .
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.35 }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-gray-900/75 border border-white/10 backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-300 shadow-lg"
              >
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shrink-0 shadow-md`}
                >
                  <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl font-bold text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400 mt-1 truncate">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Expertise Section */}
      <Suspense fallback={<div className="h-64 max-w-7xl mx-auto px-4" />}>
        <EngineeringExpertise />
      </Suspense>

      {/* GitHub Activity Section */}
      <Suspense fallback={<div className="h-64 max-w-7xl mx-auto px-4" />}>
        <GitHubActivity />
      </Suspense>

      {/* Explore My World Section */}
      <section className="py-14 lg:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-center mb-10 lg:mb-14"
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-3">
              <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                Explore My World
              </span>
            </h2>
            <p className="text-base lg:text-xl text-gray-400 max-w-2xl mx-auto">
              Discover my projects, verified credentials, events, and live
              GitHub analytics.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {exploreCards.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.35 }}
                whileHover={{ y: -6 }}
                className="group relative"
              >
                <div className="absolute -inset-[1px] bg-gradient-to-r from-cyan-500 to-violet-500 rounded-2xl opacity-0 group-hover:opacity-35 blur-sm transition-opacity duration-300" />
                <Link
                  to={item.path}
                  className="relative flex flex-col justify-between p-6 lg:p-7 rounded-2xl bg-gray-900/80 backdrop-blur-xl border border-white/10 group-hover:border-cyan-500/40 transition-all duration-300 h-full shadow-xl"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}
                      >
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    <span className="text-xs sm:text-sm font-semibold">
                      Explore {item.title}
                    </span>
                    <ArrowRight
                      size={15}
                      className="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
