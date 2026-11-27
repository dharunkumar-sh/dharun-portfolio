import React from "react";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Instagram, CreditCard } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Footer: React.FC = () => {
  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/dharunkumar-sh",
      label: "GitHub",
      color: "text-gray-500",
      bg: "gray-600",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/dharun-kumar-sh",
      label: "LinkedIn",
      color: "text-blue-500",
      bg: "blue-500",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/iam.dharunkumar",
      label: "Instagram",
      color: "text-pink-500",
      bg: "pink-500",
    },
    {
      icon: CreditCard,
      href: "https://www.fiverr.com/dharunkumar",
      label: "Fiverr",
      color: "text-green-500",
      bg: "green-500",
    },
  ];

  const getTailwindColor = (color: string): string => {
    const colors: Record<string, string> = {
      "gray-600": "#4B5563",
      "blue-500": "#3B82F6",
      "pink-500": "#EC4899",
      "cyan-500": "#06b6d4",
      "green-500": "#22C55E",
    };
    return colors[color] || "#4B5563";
  };

  const navigate = useNavigate();

  const quickLinks = [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Certifications", href: "/certifications" },
    { label: "Events", href: "/events" },
    { label: "Contact", href: "/contact" },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const email = "dharunkumar.dev@gmail.com";

  return (
    <footer className="relative overflow-hidden bg-obsidian-bg border-t z-10 border-obsidian-border">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {/* Brand Section */}
          <motion.div
            variants={itemVariants}
            className="col-span-2 sm:col-span-2"
          >
            <div className="flex items-center mb-2 sm:mb-3">
              <img
                src="/logo.svg"
                alt="Logo"
                loading="lazy"
                className="h-4 sm:h-5 w-auto"
              />
            </div>
            <p className="text-obsidian-secondary mb-3 sm:mb-4 max-w-md text-xs sm:text-sm md:text-base">
              Software Developer | Meta Certified Front-End Developer specializing in React.js, Next.js, TypeScript &amp; AI Integration.
            </p>
            <div className="flex items-center gap-2 sm:gap-3">
              {socialLinks.map((social) => (
                <motion.div
                  key={social.label}
                  className="relative group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <motion.div
                    onClick={() => window.open(social.href, "_blank")}
                    className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-obsidian-surface cursor-pointer shadow-lg shadow-black/50 hover:shadow-xl hover:shadow-black/70 hover:bg-obsidian-elevated rounded-lg flex items-center justify-center transition-all duration-300"
                  >
                    <social.icon
                      className="text-obsidian-secondary group-hover:text-accent w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 transition-colors"
                    />
                  </motion.div>

                  {/* Tooltip */}
                  <div
                    className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 bg-obsidian-elevated border border-obsidian-border text-accent text-xs font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 whitespace-nowrap pointer-events-none"
                  >
                    {social.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xs sm:text-sm md:text-lg font-semibold text-obsidian-text mb-2 sm:mb-3">
              Quick Links
            </h3>
            <ul className="space-y-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    onClick={() => navigate(link.href)}
                    whileHover={{ x: 5 }}
                    className="text-obsidian-secondary hover:text-accent transition-colors duration-300 cursor-pointer text-xs sm:text-sm"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xs sm:text-sm md:text-lg font-semibold text-obsidian-text mb-2 sm:mb-3">
              Contact
            </h3>
            <div className="space-y-1 text-obsidian-secondary text-xs sm:text-sm">
              <p>No:32/27, Kutty Street,</p>
              <p>Perumalpet, Chennai - 600007</p>
              <a
                onClick={(e) => {
                  e.preventDefault();
                  navigator.clipboard.writeText(email);
                  toast.success("Email copied!");
                }}
                className="text-accent hover:text-accent-hover cursor-pointer font-semibold block mt-1 break-all sm:break-words transition-colors"
              >
                {email}
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
