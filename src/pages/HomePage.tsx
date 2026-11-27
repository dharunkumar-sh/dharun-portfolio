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
    <div className="min-h-screen bg-obsidian-bg text-obsidian-text relative overflow-hidden">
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
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-accent">
                Hello, I&apos;m
              </span>
            </div>
          </motion.div>

          {/* Main Name Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-5 lg:mb-6 tracking-tight leading-tight text-obsidian-text"
          >
            Dharun Kumar{" "}
            <span className="text-accent">S H</span>
          </motion.h1>

          {/* Role & Typewriter */}
          <motion.div variants={itemVariants} className="mb-8 lg:mb-10">
            <h2 className="text-lg sm:text-2xl lg:text-3xl font-semibold text-obsidian-secondary mb-4">
              Software Developer | Meta Certified Front-End Developer
            </h2>

            <div className="text-base sm:text-xl lg:text-2xl text-accent font-medium">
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
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 bg-accent hover:bg-accent-hover text-accent-text font-semibold rounded-xl transition-all duration-200 cursor-pointer"
            >
              <Download size={18} />
              Download Resume
            </motion.button>
            <motion.button
              onClick={() => navigate("/about")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 bg-obsidian-surface border border-obsidian-border hover:border-accent text-obsidian-text hover:text-accent font-semibold rounded-xl hover:bg-obsidian-elevated transition-all duration-200 cursor-pointer"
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
                className="relative group p-3 lg:p-3.5 rounded-xl cursor-pointer bg-obsidian-surface shadow-lg shadow-black/50 hover:shadow-xl hover:shadow-black/70 hover:bg-obsidian-elevated transition-all duration-200"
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
                <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-obsidian-elevated border border-obsidian-border text-accent text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-20">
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
            <h2 className="text-3xl lg:text-5xl font-bold mb-3 text-obsidian-text">
              By the <span className="text-accent">Numbers</span>
            </h2>
            <p className="text-base lg:text-xl text-obsidian-secondary max-w-2xl mx-auto">
              A snapshot of my journey as a{" "}
              <span className="text-accent font-semibold">
                software developer
              </span>{" "}
              and{" "}
              <span className="text-obsidian-text font-semibold">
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
                className="flex items-center gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-accent/50 transition-all duration-300"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 flex items-center justify-center shrink-0">
                  <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl font-bold text-obsidian-text leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-obsidian-secondary mt-1 truncate">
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
            <h2 className="text-3xl lg:text-5xl font-bold mb-3 text-obsidian-text">
              Explore My <span className="text-accent">World</span>
            </h2>
            <p className="text-base lg:text-xl text-obsidian-secondary max-w-2xl mx-auto">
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
                <Link
                  to={item.path}
                  className="relative flex flex-col justify-between p-6 lg:p-7 rounded-2xl bg-obsidian-surface border border-obsidian-border group-hover:border-accent/50 transition-all duration-300 h-full"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                        <item.icon className="w-6 h-6 text-accent" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-obsidian-muted group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-obsidian-text mb-2 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-obsidian-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-obsidian-border flex items-center text-accent transition-colors">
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
