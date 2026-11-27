import React, { useState, useMemo, useEffect, useCallback } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  Search,
  Sparkles,
  Code2,
  Layers,
  Cpu,
  Gamepad2,
  LayoutGrid,
  List,
  Rocket,
  Star,
  GitFork,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import projects from "../data/projects.json";

const ProjectsPage: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const categories = useMemo(
    () => [
      { id: "all", label: "All Projects", icon: LayoutGrid, count: projects.length },
      {
        id: "web",
        label: "Full Stack",
        icon: Code2,
        count: projects.filter((p) => p.category === "web").length,
      },
      {
        id: "ai",
        label: "AI & ML",
        icon: Cpu,
        count: projects.filter((p) => p.category === "ai").length,
      },
      {
        id: "iot",
        label: "IoT",
        icon: Layers,
        count: projects.filter((p) => p.category === "iot").length,
      },
      {
        id: "entertainment",
        label: "Interactive",
        icon: Gamepad2,
        count: projects.filter((p) => p.category === "entertainment").length,
      },
    ],
    [],
  );

  const filteredProjects = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "all" || project.category === selectedCategory;
      const matchesFeatured = !onlyFeatured || project.featured;
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));
      return matchesCategory && matchesFeatured && matchesSearch;
    });
  }, [selectedCategory, onlyFeatured, searchTerm]);

  const selectedIndex = useMemo(
    () => filteredProjects.findIndex((p) => p.id === selectedProjectId),
    [filteredProjects, selectedProjectId],
  );

  const activeProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId],
  );

  const handlePrevProject = useCallback(() => {
    if (selectedIndex > 0) {
      setSlideDirection(-1);
      setSelectedProjectId(filteredProjects[selectedIndex - 1].id);
    }
  }, [selectedIndex, filteredProjects]);

  const handleNextProject = useCallback(() => {
    if (selectedIndex !== -1 && selectedIndex < filteredProjects.length - 1) {
      setSlideDirection(1);
      setSelectedProjectId(filteredProjects[selectedIndex + 1].id);
    }
  }, [selectedIndex, filteredProjects]);

  // Keyboard navigation for modal (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!selectedProjectId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProjectId(null);
      if (e.key === "ArrowLeft") handlePrevProject();
      if (e.key === "ArrowRight") handleNextProject();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProjectId, handlePrevProject, handleNextProject]);

  const stats = useMemo(() => {
    const uniqueTechs = new Set(projects.flatMap((p) => p.technologies));
    return [
      {
        label: "Total Projects",
        value: String(projects.length),
        icon: Rocket,
        gradient: "from-cyan-500 to-blue-600",
      },
      {
        label: "Featured",
        value: String(projects.filter((p) => p.featured).length),
        icon: Star,
        gradient: "from-amber-500 to-orange-600",
      },
      {
        label: "Open Source",
        value: String(projects.filter((p) => p.githubUrl).length),
        icon: GitFork,
        gradient: "from-emerald-500 to-teal-600",
      },
      {
        label: "Tech Stacks",
        value: String(uniqueTechs.size),
        icon: Layers,
        gradient: "from-violet-500 to-fuchsia-600",
      },
    ];
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen pt-16 lg:pt-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-24 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      {/* Hero & Controls */}
      <section className="py-12 sm:py-16 lg:py-20 relative">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 lg:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 mb-5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-cyan-300 uppercase">
                Selected Works &amp; Case Studies
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-5 tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%] animate-gradient">
                My Projects
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
              Showcasing scalable full-stack products, AI integrations, and
              interactive web experiences.
            </p>
          </motion.div>

          {/* Bento Stats Strip */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-10"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-gray-900/70 border border-white/10 backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-300 shadow-lg"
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
          </motion.div>

          {/* Search Bar */}
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            placeholder="Search projects by name, description, or tech stack..."
            scrollTargetId="projects-grid"
            gradientFrom="cyan-500"
            gradientTo="violet-500"
            iconColor="cyan-400"
            focusBorderColor="focus:border-cyan-500/50"
            focusRingColor="focus:ring-cyan-500/20"
          />

          {/* Interactive Filter & View Toolbar */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
              {categories.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <motion.button
                    key={category.id}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`relative flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-white border-transparent shadow-lg shadow-cyan-500/20"
                        : "bg-gray-900/60 text-gray-400 border-white/10 hover:text-white hover:border-white/20"
                    }`}
                  >
                    <category.icon size={15} />
                    <span>{category.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[11px] font-semibold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-gray-800 text-gray-400"
                      }`}
                    >
                      {category.count}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Controls: Featured Toggle + View Switcher */}
            <div className="flex items-center justify-center lg:justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setOnlyFeatured((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  onlyFeatured
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                    : "bg-gray-900/60 border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                <Star
                  size={14}
                  className={onlyFeatured ? "fill-amber-400 text-amber-400" : ""}
                />
                <span>Featured Only</span>
              </button>

              <div className="flex items-center p-1 rounded-xl bg-gray-900/70 border border-white/10">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid / List */}
      <section
        id="projects-grid"
        className="pt-2 pb-24 relative [overflow-anchor:none]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
                : "flex flex-col gap-4"
            }
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) =>
                viewMode === "grid" ? (
                  <motion.div
                    layout="position"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{
                      layout: { type: "spring", stiffness: 380, damping: 30 },
                      opacity: { duration: 0.15 },
                    }}
                    whileHover={{ y: -6 }}
                    key={project.id}
                    onClick={() => setSelectedProjectId(project.id)}
                    className="group relative cursor-pointer flex flex-col"
                  >
                    {/* Subtle Hover Border Glow */}
                    <div className="absolute -inset-[1px] bg-gradient-to-r from-cyan-500 to-violet-500 rounded-2xl opacity-0 group-hover:opacity-40 blur-sm transition-opacity duration-300" />

                    {/* Card */}
                    <div className="relative h-full flex flex-col bg-gray-900/80 rounded-2xl border border-white/10 group-hover:border-cyan-500/40 backdrop-blur-xl overflow-hidden transition-colors duration-300 shadow-xl">
                      {/* Image Banner */}
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-gray-800">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 bg-gray-900/85 backdrop-blur-md rounded-lg text-[11px] font-semibold text-cyan-300 border border-cyan-500/30">
                            {
                              categories.find((c) => c.id === project.category)
                                ?.label
                            }
                          </span>
                          {project.featured && (
                            <span className="flex items-center gap-1 px-2.5 py-1 bg-amber-500/90 text-white text-[11px] font-semibold rounded-full shadow-md">
                              <Star size={11} className="fill-current" />
                              Featured
                            </span>
                          )}
                        </div>

                        {/* Quick Action Overlay on Hover */}
                        <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} GitHub repository`}
                              className="p-2 rounded-lg bg-gray-900/90 border border-white/15 text-gray-200 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
                            >
                              <Github size={16} />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} live demo`}
                              className="p-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-400 transition-colors shadow-lg"
                            >
                              <ExternalLink size={16} />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex flex-col flex-1 justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                              {project.title}
                            </h3>
                            <ArrowUpRight
                              size={18}
                              className="text-gray-500 group-hover:text-cyan-400 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </div>
                          <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        {/* Tech Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-gray-800/80 border border-white/10 text-gray-400">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* Compact List View Card */
                  <motion.div
                    layout="position"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    key={project.id}
                    onClick={() => setSelectedProjectId(project.id)}
                    className="group flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 p-4 rounded-2xl bg-gray-900/80 border border-white/10 hover:border-cyan-500/40 backdrop-blur-xl cursor-pointer transition-all duration-300"
                  >
                    <div className="relative w-full sm:w-44 h-36 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-gray-800">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] font-semibold">
                          {
                            categories.find((c) => c.id === project.category)
                              ?.label
                          }
                        </span>
                        {project.featured && (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-semibold">
                            <Star size={10} className="fill-current" />
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mt-1 mb-2.5">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-gray-800 border border-white/10 text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center justify-end gap-2 shrink-0">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2.5 rounded-xl bg-gray-800 border border-white/10 text-gray-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
                          aria-label="GitHub"
                        >
                          <Github size={16} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 text-white hover:opacity-90 transition-opacity"
                          aria-label="Live Demo"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </motion.div>
                ),
              )}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 lg:py-24"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gray-900/70 border border-white/10 flex items-center justify-center">
                <Search className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                No projects found
              </h3>
              <p className="text-gray-400 text-sm sm:text-base mb-5">
                Try adjusting your search or filter criteria
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setOnlyFeatured(false);
                }}
                className="px-4 py-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-sm font-medium hover:bg-cyan-500/25 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Interactive Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center px-4 pt-20 pb-4"
            onClick={() => setSelectedProjectId(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 24 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[88vh] overflow-y-auto border border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProjectId(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-gray-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
              </button>

              {/* Silky Smooth Sliding Content */}
              <AnimatePresence mode="wait" custom={slideDirection}>
                <motion.div
                  key={activeProject.id}
                  custom={slideDirection}
                  initial={{ opacity: 0, x: slideDirection * 48, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: slideDirection * -48, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Banner */}
              <div className="relative h-56 sm:h-72 overflow-hidden bg-gray-800">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-semibold">
                      {
                        categories.find((c) => c.id === activeProject.category)
                          ?.label
                      }
                    </span>
                    {activeProject.featured && (
                      <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/90 text-white text-xs font-semibold">
                        <Star size={11} className="fill-current" />
                        Featured
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
                    {activeProject.title}
                  </h2>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {activeProject.longDescription}
                </p>

                <div>
                  <h4 className="text-cyan-400 font-semibold mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                    <Code2 size={16} />
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs sm:text-sm bg-gray-800/90 text-cyan-200 rounded-xl border border-cyan-500/25"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions + Prev/Next Modal Navigation */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-3">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-gray-800 border border-white/15 rounded-xl text-sm font-medium text-gray-200 hover:bg-gray-700 transition-colors"
                      >
                        <Github size={16} />
                        View Code
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>

                  {filteredProjects.length > 1 && (
                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={handlePrevProject}
                        disabled={selectedIndex <= 0}
                        aria-label="Previous project"
                        className="p-2 rounded-xl bg-gray-800 border border-white/10 text-gray-300 hover:text-cyan-300 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <span className="text-xs font-semibold text-gray-400 min-w-[3rem] text-center">
                        {selectedIndex + 1} / {filteredProjects.length}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextProject}
                        disabled={selectedIndex >= filteredProjects.length - 1}
                        aria-label="Next project"
                        className="p-2 rounded-xl bg-gray-800 border border-white/10 text-gray-300 hover:text-cyan-300 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectsPage;
