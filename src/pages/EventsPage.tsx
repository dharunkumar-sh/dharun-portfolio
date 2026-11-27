import React, { useState, useMemo, useEffect, useCallback } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import {
  Calendar,
  Trophy,
  Search,
  Sparkles,
  LayoutGrid,
  List,
  Star,
  Timer,
  Award,
  Briefcase,
  GraduationCap,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import events from "../data/events.json";

interface EventItem {
  id: number;
  title: string;
  type: string;
  date: string;
  duration?: string;
  role: string;
  description: string;
  image: string;
  technologies: string[];
  featured?: boolean;
}

const EVENTS_DATA = events as EventItem[];

const EventsPage: React.FC = () => {
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const categories = useMemo(
    () => [
      { id: "all", label: "All Events", icon: LayoutGrid, count: EVENTS_DATA.length },
      {
        id: "hackathon",
        label: "Hackathons",
        icon: Trophy,
        count: EVENTS_DATA.filter((e) => e.type === "hackathon").length,
      },
      {
        id: "Club Event",
        label: "Club Events",
        icon: Briefcase,
        count: EVENTS_DATA.filter((e) => e.type === "Club Event").length,
      },
      {
        id: "workshop",
        label: "Workshops",
        icon: GraduationCap,
        count: EVENTS_DATA.filter((e) => e.type === "workshop").length,
      },
      {
        id: "competition",
        label: "Competitions",
        icon: Award,
        count: EVENTS_DATA.filter((e) => e.type === "competition").length,
      },
    ],
    [],
  );

  const filteredEvents = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    return EVENTS_DATA.filter((event) => {
      const matchesCategory =
        selectedCategory === "all" || event.type === selectedCategory;
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.role.toLowerCase().includes(query) ||
        event.technologies.some((tech) => tech.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const selectedIndex = useMemo(
    () => filteredEvents.findIndex((e) => e.id === selectedEventId),
    [filteredEvents, selectedEventId],
  );

  const activeEvent = useMemo(
    () => EVENTS_DATA.find((e) => e.id === selectedEventId) ?? null,
    [selectedEventId],
  );

  const handlePrevEvent = useCallback(() => {
    if (selectedIndex > 0) {
      setSlideDirection(-1);
      setSelectedEventId(filteredEvents[selectedIndex - 1].id);
    }
  }, [selectedIndex, filteredEvents]);

  const handleNextEvent = useCallback(() => {
    if (selectedIndex !== -1 && selectedIndex < filteredEvents.length - 1) {
      setSlideDirection(1);
      setSelectedEventId(filteredEvents[selectedIndex + 1].id);
    }
  }, [selectedIndex, filteredEvents]);

  useEffect(() => {
    if (!selectedEventId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedEventId(null);
      if (e.key === "ArrowLeft") handlePrevEvent();
      if (e.key === "ArrowRight") handleNextEvent();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedEventId, handlePrevEvent, handleNextEvent]);

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Winner":
        return "bg-accent text-accent-text border-accent";
      case "Co-Ordinator":
        return "bg-accent-subtle text-accent border-obsidian-border shadow-md shadow-black/40";
      default:
        return "bg-obsidian-elevated text-obsidian-secondary border-obsidian-border";
    }
  };

  const stats = useMemo(() => {
    const uniqueTechs = new Set(EVENTS_DATA.flatMap((e) => e.technologies));
    return [
      {
        label: "Total Events",
        value: String(EVENTS_DATA.length),
        icon: Calendar,
      },
      {
        label: "Hackathons",
        value: String(
          EVENTS_DATA.filter((e) => e.type === "hackathon").length,
        ),
        icon: Trophy,
      },
      {
        label: "Featured",
        value: String(EVENTS_DATA.filter((e) => e.featured).length),
        icon: Star,
      },
      {
        label: "Tech Stacks",
        value: String(uniqueTechs.size),
        icon: Layers,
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
                Community, Hackathons &amp; Talks
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-5 tracking-tight text-obsidian-text">
              Events &amp; <span className="text-accent">Competitions</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-obsidian-secondary max-w-2xl mx-auto">
              Participating in hackathons, workshops, and tech competitions to
              collaborate, build, and grow.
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
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border shadow-md shadow-black/40 transition-all duration-300"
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
            placeholder="Search events by name, role, or technology..."
            scrollTargetId="events-grid"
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
                        : "bg-obsidian-surface text-obsidian-secondary border-obsidian-border hover:text-obsidian-text hover:border-obsidian-border shadow-md shadow-black/40"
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

      {/* Events Grid / List */}
      <section
        id="events-grid"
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
              {filteredEvents.map((event) =>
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
                    key={event.id}
                    onClick={() => setSelectedEventId(event.id)}
                    className="group relative cursor-pointer flex flex-col"
                  >
                    <div className="relative h-full flex flex-col bg-obsidian-surface rounded-2xl border border-obsidian-border group-hover:border-obsidian-border shadow-md shadow-black/40 overflow-hidden transition-colors duration-300">
                      {/* Image Banner */}
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-obsidian-elevated">
                        <img
                          src={event.image}
                          alt={event.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-surface via-obsidian-surface/45 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 bg-obsidian-bg/90 rounded-lg text-[11px] font-semibold text-accent border border-obsidian-border shadow-md shadow-black/40 capitalize">
                            {event.type}
                          </span>
                          <span
                            className={`flex items-center gap-1 px-2.5 py-1 border ${getRoleColor(
                              event.role,
                            )} text-[11px] font-semibold rounded-full`}
                          >
                            {event.role === "Winner" && (
                              <Trophy size={11} className="fill-current" />
                            )}
                            {event.role}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 flex flex-col flex-1 justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="text-lg font-bold text-obsidian-text group-hover:text-accent transition-colors line-clamp-1">
                              {event.title}
                            </h3>
                            <ArrowUpRight
                              size={18}
                              className="text-obsidian-muted group-hover:text-accent shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-obsidian-secondary text-xs mb-3">
                            <span className="flex items-center gap-1">
                              <Calendar size={13} className="text-accent" />
                              {event.date}
                            </span>
                            {event.duration && (
                              <span className="flex items-center gap-1">
                                <Timer size={13} className="text-accent" />
                                {event.duration}
                              </span>
                            )}
                          </div>

                          <p className="text-obsidian-secondary text-sm mb-4 line-clamp-2 leading-relaxed">
                            {event.description}
                          </p>
                        </div>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-obsidian-border">
                          {event.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent"
                            >
                              {tech}
                            </span>
                          ))}
                          {event.technologies.length > 3 && (
                            <span className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-obsidian-elevated border border-obsidian-border text-obsidian-muted">
                              +{event.technologies.length - 3}
                            </span>
                          )}
                        </div>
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
                    key={event.id}
                    onClick={() => setSelectedEventId(event.id)}
                    className="group flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 p-4 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border shadow-md shadow-black/40 cursor-pointer transition-all duration-300"
                  >
                    <div className="relative w-full sm:w-44 h-36 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-obsidian-elevated">
                      <img
                        src={event.image}
                        alt={event.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent text-[11px] font-semibold capitalize">
                          {event.type}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full border ${getRoleColor(
                            event.role,
                          )} text-[11px] font-semibold`}
                        >
                          {event.role}
                        </span>
                        <span className="text-xs text-obsidian-secondary flex items-center gap-1">
                          <Calendar size={12} className="text-accent" />
                          {event.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-obsidian-text group-hover:text-accent transition-colors truncate">
                        {event.title}
                      </h3>
                      <p className="text-sm text-obsidian-secondary line-clamp-2 mt-1 mb-2.5">
                        {event.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {event.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-obsidian-elevated border border-obsidian-border text-obsidian-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="hidden sm:block text-obsidian-muted group-hover:text-accent shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </motion.div>
                ),
              )}
            </AnimatePresence>
          </motion.div>

          {filteredEvents.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 lg:py-24"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-obsidian-surface border border-obsidian-border flex items-center justify-center">
                <Search className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-obsidian-text mb-2">
                No events found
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

      {/* Interactive Event Details Modal */}
      <AnimatePresence>
        {activeEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center px-4 pt-24 sm:pt-28 pb-6"
            onClick={() => setSelectedEventId(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 24 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group/modal relative bg-obsidian-surface rounded-2xl shadow-2xl w-full max-w-2xl max-h-[calc(100vh-8rem)] overflow-hidden border border-obsidian-border [perspective:1200px]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedEventId(null)}
                className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-obsidian-bg/85 border border-obsidian-border text-obsidian-secondary hover:text-obsidian-text hover:border-accent flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
              </button>

              {/* 3D Image-Embedded Details Card with Silky Smooth Slide */}
              <AnimatePresence mode="wait" custom={slideDirection}>
                <motion.div
                  key={activeEvent.id}
                  custom={slideDirection}
                  initial={{ opacity: 0, x: slideDirection * 48, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: slideDirection * -48, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-[460px] sm:h-[500px] w-full overflow-hidden bg-obsidian-bg transition-transform duration-500 ease-out group-hover/modal:[transform:rotateX(2deg)_scale(1.01)]"
                >
                <img
                  src={activeEvent.image}
                  alt={activeEvent.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/modal:scale-110"
                />

                {/* Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-bg via-obsidian-bg/75 to-obsidian-bg/20 transition-opacity duration-500 group-hover/modal:via-obsidian-bg/85" />

                {/* Embedded Details Overlay */}
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-5 sm:p-8 transition-transform duration-500 ease-out group-hover/modal:-translate-y-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-accent-subtle border border-obsidian-border shadow-md shadow-black/40 text-accent text-xs font-semibold capitalize">
                      {activeEvent.type}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border ${getRoleColor(
                        activeEvent.role,
                      )} text-xs font-semibold`}
                    >
                      {activeEvent.role}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-obsidian-text bg-obsidian-bg/70 px-2.5 py-0.5 rounded-md border border-obsidian-border">
                      <Calendar size={12} className="text-accent" />
                      {activeEvent.date}
                    </span>
                    {activeEvent.duration && (
                      <span className="flex items-center gap-1 text-xs text-obsidian-text bg-obsidian-bg/70 px-2.5 py-0.5 rounded-md border border-obsidian-border">
                        <Timer size={12} className="text-accent" />
                        {activeEvent.duration}
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-obsidian-text mb-2">
                    {activeEvent.title}
                  </h2>

                  <p className="text-obsidian-secondary text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3 group-hover/modal:line-clamp-none transition-all duration-300">
                    {activeEvent.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {activeEvent.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] sm:text-xs bg-obsidian-surface/90 text-accent rounded-lg border border-obsidian-border shadow-md shadow-black/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Modal Footer Navigation */}
                  {filteredEvents.length > 1 && (
                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-obsidian-border">
                      <button
                        type="button"
                        onClick={handlePrevEvent}
                        disabled={selectedIndex <= 0}
                        aria-label="Previous event"
                        className="p-2 rounded-xl bg-obsidian-surface/90 border border-obsidian-border text-obsidian-secondary hover:text-accent hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <span className="text-xs font-semibold text-obsidian-secondary min-w-[3rem] text-center">
                        {selectedIndex + 1} / {filteredEvents.length}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextEvent}
                        disabled={selectedIndex >= filteredEvents.length - 1}
                        aria-label="Next event"
                        className="p-2 rounded-xl bg-obsidian-surface/90 border border-obsidian-border text-obsidian-secondary hover:text-accent hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  )}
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

export default EventsPage;
