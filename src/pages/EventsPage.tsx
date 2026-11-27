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
      case "Participant":
        return "from-cyan-500 to-blue-600";
      case "Co-Ordinator":
        return "from-violet-500 to-purple-600";
      case "Winner":
        return "from-amber-500 to-orange-500";
      default:
        return "from-slate-500 to-gray-600";
    }
  };

  const stats = useMemo(() => {
    const uniqueTechs = new Set(EVENTS_DATA.flatMap((e) => e.technologies));
    return [
      {
        label: "Total Events",
        value: String(EVENTS_DATA.length),
        icon: Calendar,
        gradient: "from-cyan-500 to-blue-600",
      },
      {
        label: "Hackathons",
        value: String(
          EVENTS_DATA.filter((e) => e.type === "hackathon").length,
        ),
        icon: Trophy,
        gradient: "from-amber-500 to-orange-600",
      },
      {
        label: "Featured",
        value: String(EVENTS_DATA.filter((e) => e.featured).length),
        icon: Star,
        gradient: "from-emerald-500 to-teal-600",
      },
      {
        label: "Tech Stacks",
        value: String(uniqueTechs.size),
        icon: Layers,
        gradient: "from-violet-500 to-purple-600",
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
                Community, Hackathons &amp; Talks
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-5 tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%] animate-gradient">
                Events &amp; Competitions
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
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
            placeholder="Search events by name, role, or technology..."
            scrollTargetId="events-grid"
            gradientFrom="cyan-500"
            gradientTo="violet-500"
            iconColor="cyan-400"
            focusBorderColor="focus:border-cyan-500/50"
            focusRingColor="focus:ring-cyan-500/20"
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

            {/* View Switcher */}
            <div className="flex items-center justify-center lg:justify-end">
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
                    <div className="absolute -inset-[1px] bg-gradient-to-r from-cyan-500 to-violet-500 rounded-2xl opacity-0 group-hover:opacity-40 blur-sm transition-opacity duration-300" />

                    <div className="relative h-full flex flex-col bg-gray-900/80 rounded-2xl border border-white/10 group-hover:border-cyan-500/40 backdrop-blur-xl overflow-hidden transition-colors duration-300 shadow-xl">
                      {/* Image Banner */}
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-gray-800">
                        <img
                          src={event.image}
                          alt={event.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/45 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 bg-gray-900/85 backdrop-blur-md rounded-lg text-[11px] font-semibold text-cyan-300 border border-cyan-500/30 capitalize">
                            {event.type}
                          </span>
                          <span
                            className={`flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r ${getRoleColor(
                              event.role,
                            )} text-white text-[11px] font-semibold rounded-full shadow-md`}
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
                            <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                              {event.title}
                            </h3>
                            <ArrowUpRight
                              size={18}
                              className="text-gray-500 group-hover:text-cyan-400 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-gray-400 text-xs mb-3">
                            <span className="flex items-center gap-1">
                              <Calendar size={13} className="text-violet-400" />
                              {event.date}
                            </span>
                            {event.duration && (
                              <span className="flex items-center gap-1">
                                <Timer size={13} className="text-cyan-400" />
                                {event.duration}
                              </span>
                            )}
                          </div>

                          <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                            {event.description}
                          </p>
                        </div>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                          {event.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                            >
                              {tech}
                            </span>
                          ))}
                          {event.technologies.length > 3 && (
                            <span className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-gray-800/80 border border-white/10 text-gray-400">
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
                    className="group flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 p-4 rounded-2xl bg-gray-900/80 border border-white/10 hover:border-cyan-500/40 backdrop-blur-xl cursor-pointer transition-all duration-300"
                  >
                    <div className="relative w-full sm:w-44 h-36 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-gray-800">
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
                        <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] font-semibold capitalize">
                          {event.type}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full bg-gradient-to-r ${getRoleColor(
                            event.role,
                          )} text-white text-[11px] font-semibold`}
                        >
                          {event.role}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Calendar size={12} className="text-violet-400" />
                          {event.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                        {event.title}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mt-1 mb-2.5">
                        {event.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {event.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-gray-800 border border-white/10 text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="hidden sm:block text-gray-500 group-hover:text-cyan-400 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gray-900/70 border border-white/10 flex items-center justify-center">
                <Search className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                No events found
              </h3>
              <p className="text-gray-400 text-sm sm:text-base mb-5">
                Try adjusting your search or filter criteria
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                className="px-4 py-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-sm font-medium hover:bg-cyan-500/25 transition-colors cursor-pointer"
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
              className="group/modal relative bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[calc(100vh-8rem)] overflow-hidden border border-white/15 [perspective:1200px]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedEventId(null)}
                className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-gray-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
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
                  className="relative h-[460px] sm:h-[500px] w-full overflow-hidden bg-gray-950 transition-transform duration-500 ease-out group-hover/modal:[transform:rotateX(2deg)_scale(1.01)]"
                >
                <img
                  src={activeEvent.image}
                  alt={activeEvent.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/modal:scale-110"
                />

                {/* Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/75 to-gray-950/20 transition-opacity duration-500 group-hover/modal:via-gray-950/85" />

                {/* Embedded Details Overlay */}
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-5 sm:p-8 transition-transform duration-500 ease-out group-hover/modal:-translate-y-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/20 backdrop-blur-md border border-cyan-500/40 text-cyan-300 text-xs font-semibold capitalize">
                      {activeEvent.type}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full bg-gradient-to-r ${getRoleColor(
                        activeEvent.role,
                      )} text-white text-xs font-semibold shadow-md`}
                    >
                      {activeEvent.role}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-300 bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/10">
                      <Calendar size={12} className="text-violet-400" />
                      {activeEvent.date}
                    </span>
                    {activeEvent.duration && (
                      <span className="flex items-center gap-1 text-xs text-gray-300 bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/10">
                        <Timer size={12} className="text-cyan-400" />
                        {activeEvent.duration}
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg mb-2">
                    {activeEvent.title}
                  </h2>

                  <p className="text-gray-200 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3 group-hover/modal:line-clamp-none transition-all duration-300">
                    {activeEvent.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {activeEvent.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] sm:text-xs bg-gray-900/80 backdrop-blur-md text-cyan-200 rounded-lg border border-cyan-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Modal Footer Navigation */}
                  {filteredEvents.length > 1 && (
                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/15">
                      <button
                        type="button"
                        onClick={handlePrevEvent}
                        disabled={selectedIndex <= 0}
                        aria-label="Previous event"
                        className="p-2 rounded-xl bg-gray-900/80 backdrop-blur-md border border-white/15 text-gray-300 hover:text-cyan-300 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <span className="text-xs font-semibold text-gray-300 min-w-[3rem] text-center">
                        {selectedIndex + 1} / {filteredEvents.length}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextEvent}
                        disabled={selectedIndex >= filteredEvents.length - 1}
                        aria-label="Next event"
                        className="p-2 rounded-xl bg-gray-900/80 backdrop-blur-md border border-white/15 text-gray-300 hover:text-cyan-300 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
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
