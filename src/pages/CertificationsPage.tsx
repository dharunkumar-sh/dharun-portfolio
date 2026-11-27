import React, { useState, useMemo, useEffect, useCallback } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import {
  Calendar,
  X,
  GraduationCap,
  CircuitBoard,
  BadgeCheck,
  NotebookPen,
  Sparkles,
  Search,
  LayoutGrid,
  List,
  Trophy,
  Briefcase,
  Award,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Eye,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import certifications from "../data/certifications.json";

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  logo: string;
  verifyUrl: string;
  skills: string[];
  category: string;
}

const CERTIFICATIONS = certifications as Certification[];

const CertificationsPage: React.FC = () => {
  const [selectedCertId, setSelectedCertId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const categories = useMemo(
    () => [
      { id: "all", label: "All", icon: LayoutGrid, count: CERTIFICATIONS.length },
      {
        id: "hackathon",
        label: "Hackathons",
        icon: Trophy,
        count: CERTIFICATIONS.filter((c) => c.category === "hackathon").length,
      },
      {
        id: "internship",
        label: "Internships",
        icon: Briefcase,
        count: CERTIFICATIONS.filter((c) => c.category === "internship").length,
      },
      {
        id: "symposium",
        label: "Symposiums",
        icon: Award,
        count: CERTIFICATIONS.filter((c) => c.category === "symposium").length,
      },
      {
        id: "course",
        label: "Courses",
        icon: GraduationCap,
        count: CERTIFICATIONS.filter((c) => c.category === "course").length,
      },
    ],
    [],
  );

  const filteredCertifications = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    return CERTIFICATIONS.filter((cert) => {
      const matchesCategory =
        selectedCategory === "all" || cert.category === selectedCategory;
      const matchesSearch =
        !query ||
        cert.title.toLowerCase().includes(query) ||
        cert.issuer.toLowerCase().includes(query) ||
        cert.skills.some((skill) => skill.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const selectedIndex = useMemo(
    () => filteredCertifications.findIndex((c) => c.id === selectedCertId),
    [filteredCertifications, selectedCertId],
  );

  const activeCert = useMemo(
    () => CERTIFICATIONS.find((c) => c.id === selectedCertId) ?? null,
    [selectedCertId],
  );

  const handlePrevCert = useCallback(() => {
    if (selectedIndex > 0) {
      setSelectedCertId(filteredCertifications[selectedIndex - 1].id);
    }
  }, [selectedIndex, filteredCertifications]);

  const handleNextCert = useCallback(() => {
    if (
      selectedIndex !== -1 &&
      selectedIndex < filteredCertifications.length - 1
    ) {
      setSelectedCertId(filteredCertifications[selectedIndex + 1].id);
    }
  }, [selectedIndex, filteredCertifications]);

  useEffect(() => {
    if (!selectedCertId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCertId(null);
      if (e.key === "ArrowLeft") handlePrevCert();
      if (e.key === "ArrowRight") handleNextCert();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCertId, handlePrevCert, handleNextCert]);

  const stats = useMemo(
    () => [
      {
        label: "Total Credentials",
        value: String(CERTIFICATIONS.length),
        icon: BadgeCheck,
      },
      {
        label: "Hackathons",
        value: String(
          CERTIFICATIONS.filter((c) => c.category === "hackathon").length,
        ),
        icon: CircuitBoard,
      },
      {
        label: "Internships",
        value: String(
          CERTIFICATIONS.filter((c) => c.category === "internship").length,
        ),
        icon: Briefcase,
      },
      {
        label: "Courses",
        value: String(
          CERTIFICATIONS.filter((c) => c.category === "course").length,
        ),
        icon: NotebookPen,
      },
    ],
    [],
  );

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
    <div className="min-h-screen pt-16 lg:pt-20 bg-obsidian-bg text-obsidian-text relative overflow-hidden">
      {/* Hero & Controls */}
      <section className="py-12 sm:py-16 lg:py-20 relative">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 lg:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 mb-5">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-accent uppercase">
                Verified Credentials &amp; Honors
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-5 tracking-tight text-accent">
              Certifications
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-obsidian-secondary max-w-2xl mx-auto">
              A curated showcase of industry certifications, internships,
              hackathon awards, and technical milestones.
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
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-accent/50 transition-all duration-300"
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
          </motion.div>

          {/* Search Bar */}
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            placeholder="Search certifications by title, issuer, or skill..."
            scrollTargetId="certifications-grid"
          />

          {/* Interactive Filter & View Toolbar */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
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
                    className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? "bg-accent text-accent-text border-accent font-semibold"
                        : "bg-obsidian-surface text-obsidian-secondary border-obsidian-border hover:text-obsidian-text hover:border-accent/40"
                    }`}
                  >
                    <category.icon size={15} />
                    <span>{category.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[11px] font-semibold ${
                        isActive
                          ? "bg-obsidian-bg/20 text-accent-text"
                          : "bg-obsidian-elevated text-obsidian-muted"
                      }`}
                    >
                      {category.count}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* View Switcher */}
            <div className="flex items-center justify-center lg:justify-end">
              <div className="flex items-center p-1 rounded-xl bg-obsidian-surface border border-obsidian-border">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-accent-subtle text-accent"
                      : "text-obsidian-muted hover:text-obsidian-text"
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
                      ? "bg-accent-subtle text-accent"
                      : "text-obsidian-muted hover:text-obsidian-text"
                  }`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Grid / List */}
      <section
        id="certifications-grid"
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
              {filteredCertifications.map((cert) =>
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
                    key={cert.id}
                    onClick={() => setSelectedCertId(cert.id)}
                    className="group relative cursor-pointer flex flex-col"
                  >
                    <div className="relative h-full flex flex-col justify-between p-6 rounded-2xl bg-obsidian-surface border border-obsidian-border group-hover:border-accent/50 overflow-hidden transition-colors duration-300">
                      <div>
                        {/* Top Header: Logo + Title + Hover Arrow */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className="relative w-14 h-14 rounded-xl bg-obsidian-elevated border border-obsidian-border overflow-hidden shrink-0">
                            <img
                              src={cert.logo}
                              alt={cert.issuer}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-base sm:text-lg font-bold text-obsidian-text leading-snug line-clamp-2 group-hover:text-accent transition-colors">
                                {cert.title}
                              </h3>
                              <ArrowUpRight
                                size={17}
                                className="text-obsidian-muted group-hover:text-accent shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </div>
                            <p className="text-accent text-xs sm:text-sm font-medium mt-1 truncate">
                              {cert.issuer}
                            </p>
                          </div>
                        </div>

                        {/* Date & Category Row */}
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian-elevated border border-obsidian-border text-xs text-obsidian-secondary">
                            <Calendar size={12} className="text-accent" />
                            {cert.date}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-[11px] font-semibold text-accent capitalize">
                            {cert.category}
                          </span>
                        </div>
                      </div>

                      {/* Skills Footer */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-obsidian-border">
                        {cert.skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent"
                          >
                            {skill}
                          </span>
                        ))}
                        {cert.skills.length > 4 && (
                          <span className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-obsidian-elevated border border-obsidian-border text-obsidian-muted">
                            +{cert.skills.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* Compact List View */
                  <motion.div
                    layout="position"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    key={cert.id}
                    className="group flex flex-col sm:flex-row items-stretch sm:items-center gap-4 p-4 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-accent/50 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-xl bg-obsidian-elevated border border-obsidian-border overflow-hidden shrink-0">
                      <img
                        src={cert.logo}
                        alt={cert.issuer}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-md bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent text-[11px] font-semibold capitalize">
                          {cert.category}
                        </span>
                        <span className="text-xs text-obsidian-secondary flex items-center gap-1">
                          <Calendar size={12} className="text-accent" />
                          {cert.date}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-obsidian-text group-hover:text-accent transition-colors truncate">
                        {cert.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-accent font-medium truncate">
                        {cert.issuer}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCertId(cert.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-obsidian-elevated border border-obsidian-border text-xs font-medium text-obsidian-secondary hover:text-accent hover:border-accent transition-colors cursor-pointer"
                      >
                        <Eye size={14} />
                        View Certificate
                      </button>
                    </div>
                  </motion.div>
                ),
              )}
            </AnimatePresence>
          </motion.div>

          {filteredCertifications.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 lg:py-24"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-obsidian-surface border border-obsidian-border flex items-center justify-center">
                <Search className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-obsidian-text mb-2">
                No certifications found
              </h3>
              <p className="text-obsidian-secondary text-sm sm:text-base mb-5">
                Try adjusting your search or filter criteria
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                className="px-4 py-2 rounded-xl bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent text-sm font-medium hover:bg-accent hover:text-accent-text transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Interactive Certificate Viewer Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center px-4 pt-20 pb-4"
            onClick={() => setSelectedCertId(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 24 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative bg-obsidian-surface rounded-2xl shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden border border-obsidian-border"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center gap-4 px-5 sm:px-6 py-4 bg-obsidian-surface border-b border-obsidian-border">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 flex items-center justify-center shrink-0">
                    <BadgeCheck className="w-5 h-5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-obsidian-text text-base sm:text-lg font-bold truncate">
                      {activeCert.title}
                    </h2>
                    <p className="text-accent text-xs sm:text-sm truncate">
                      {activeCert.issuer} · {activeCert.date}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCertId(null)}
                  className="w-9 h-9 rounded-xl bg-obsidian-elevated hover:bg-red-500/20 border border-obsidian-border hover:border-red-500/40 text-obsidian-secondary hover:text-red-300 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" strokeWidth={2.5} />
                </button>
              </div>

              {/* Certificate Image */}
              <div className="flex-1 flex justify-center items-center bg-obsidian-bg p-4 sm:p-6 overflow-auto">
                <motion.img
                  key={activeCert.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  src={activeCert.verifyUrl}
                  alt={activeCert.title}
                  loading="lazy"
                  decoding="async"
                  className="max-w-full max-h-[55vh] rounded-xl shadow-2xl object-contain border border-obsidian-border"
                />
              </div>

              {/* Modal Footer: Skills + Prev/Next */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-obsidian-surface border-t border-obsidian-border">
                <div className="flex flex-wrap gap-1.5">
                  {activeCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 rounded-lg bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {filteredCertifications.length > 1 && (
                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevCert}
                      disabled={selectedIndex <= 0}
                      aria-label="Previous certificate"
                      className="p-2 rounded-xl bg-obsidian-elevated border border-obsidian-border text-obsidian-secondary hover:text-accent hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <span className="text-xs font-semibold text-obsidian-secondary min-w-[3rem] text-center">
                      {selectedIndex + 1} / {filteredCertifications.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextCert}
                      disabled={selectedIndex >= filteredCertifications.length - 1}
                      aria-label="Next certificate"
                      className="p-2 rounded-xl bg-obsidian-elevated border border-obsidian-border text-obsidian-secondary hover:text-accent hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CertificationsPage;
