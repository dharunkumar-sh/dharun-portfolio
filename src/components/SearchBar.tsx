import React from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
  scrollTargetId?: string;
  gradientFrom?: string;
  gradientTo?: string;
  iconColor?: string;
  borderColor?: string;
  focusBorderColor?: string;
  focusRingColor?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  placeholder = "Search...",
  scrollTargetId,
  gradientFrom = "purple-500",
  gradientTo = "cyan-500",
  iconColor = "purple-400",
  borderColor = "border-gray-700/50",
  focusBorderColor = "focus:border-purple-500/50",
  focusRingColor = "focus:ring-purple-500/20",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.35 }}
      className="relative w-full max-w-2xl mx-auto mb-6 sm:mb-8"
    >
      <div className="relative flex items-center">
        <div className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none flex items-center justify-center">
          <Search className="text-accent w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-3.5 text-sm sm:text-base bg-obsidian-surface border border-obsidian-border rounded-xl sm:rounded-2xl focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none transition-all duration-300 text-obsidian-text placeholder-obsidian-muted"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-1 rounded-full text-obsidian-muted hover:text-obsidian-text hover:bg-obsidian-elevated transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default SearchBar;
