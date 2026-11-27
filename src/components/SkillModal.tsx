import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Brain, Trophy } from 'lucide-react';

interface Project {
  name: string;
  url: string;
}

interface SkillData {
  name: string;
  proficiency: number;
  experience: string;
  projects: Project[];
  category: string;
  emoji: string;
  description: string;
  image: string;
}

interface SkillModalProps {
  skill: SkillData;
  onClose: () => void;
  isOpen: boolean;
}

const SkillModal: React.FC<SkillModalProps> = ({ skill, onClose, isOpen }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-obsidian-surface rounded-2xl p-6 sm:p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-obsidian-border"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-obsidian-muted hover:text-obsidian-text transition"
              aria-label="Close modal"
            >
              <X size={24} className='text-accent' strokeWidth={3} />
            </button>

            <div className="flex flex-col md:flex-row gap-6 md:gap-8 w-full">
              {/* Image Section */}
              <div className="w-full md:w-1/3 flex justify-center md:justify-start items-start">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-xl overflow-hidden border border-obsidian-border bg-obsidian-bg flex items-center justify-center">
                  <img
                    src={skill.image}
                    alt={skill.name}
                    loading="lazy"
                    className="w-auto h-[10rem] mx-auto object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/fallback.png';
                    }}
                  />
                </div>
              </div>

              {/* Text Content Section */}
              <div className="w-full md:w-2/3 flex flex-col justify-center gap-4">
                <h2 className="text-3xl font-semibold text-obsidian-text flex items-center gap-2">
                  {skill.name}
                </h2>

                <p className="text-obsidian-secondary text-sm">{skill.description}</p>

                <div className="flex items-center gap-4 flex-wrap mt-2">
                  <span className="flex items-center gap-1 text-sm text-accent">
                    <Star className="w-4 h-4" /> {skill.proficiency}%
                  </span>
                  <span className="flex items-center gap-1 text-sm text-obsidian-secondary">
                    <Brain className="w-4 h-4 text-accent" /> {skill.experience}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-obsidian-text">
                    <Trophy className="w-4 h-4 text-accent" /> {skill.category}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SkillModal;
