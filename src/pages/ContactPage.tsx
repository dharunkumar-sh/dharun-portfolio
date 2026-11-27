import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  Globe,
  Sparkles,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const QUICK_TOPICS = [
  "Project Inquiry",
  "Full-Stack Role",
  "Freelance / UI",
  "Collaboration",
];

const ContactPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const messageValue = watch("message") || "";

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/mnnvkoyg", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Form submission failed");

      toast.success("Message sent successfully! I'll get back to you soon.");
      reset();
    } catch {
      toast.error("Oops! Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = (e: React.MouseEvent, text: string, label: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    toast.success(`${label} copied to clipboard!`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "dharunkumar.dev@gmail.com",
      href: "mailto:dharunkumar.dev@gmail.com",
      description: "Send me an email anytime",
      type: "link" as const,
      copyable: true,
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 6383113382",
      href: "tel:+916383113382",
      description: "Call during business hours",
      type: "link" as const,
      copyable: true,
    },
    {
      icon: MapPin,
      title: "Location",
      value:
        "32/27, Kutty St, Perumalpet, Purasaiwakkam, Chennai, Tamil Nadu 600007",
      href: "https://www.google.com/maps/place/32%2F27,+Kutty+St,+Perumalpet,+Purasaiwakkam,+Chennai,+Tamil+Nadu+600012/@13.093087,80.2551661,17z/data=!3m1!4b1!4m6!3m5!1s0x3a5265e8827d7429:0xc5740ef09fb4b965!8m2!3d13.093087!4d80.257741!16s%2Fg%2F11y44kpyqc?entry=ttu&g_ep=EgoyMDI1MDcwNy4wIKXMDSoASAFQAw%3D%3D",
      description: "Available for local meetups",
      type: "link" as const,
      target: "_blank",
      rel: "noopener noreferrer",
      copyable: false,
    },
    {
      icon: Clock,
      title: "Response Time",
      value: "Within 24 hours",
      description: "I typically respond quickly",
      type: "info" as const,
      copyable: false,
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

  const stats = [
    {
      label: "Response Rate",
      value: "95%",
      icon: MessageCircle,
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      label: "Avg Response",
      value: "< 24h",
      icon: Clock,
      gradient: "from-violet-500 to-purple-600",
    },
    {
      label: "Projects Shipped",
      value: "10+",
      icon: Globe,
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      label: "Availability",
      value: "Open",
      icon: Mail,
      gradient: "from-amber-500 to-orange-600",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen pt-16 lg:pt-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-24 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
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
                Let&apos;s Collaborate
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-5 tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%] animate-gradient">
                Get In Touch
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl mx-auto">
              Ready to build something impactful? Let&apos;s discuss your next
              project, role, or collaboration.
            </p>
          </motion.div>

          {/* Bento Stats Strip */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-gray-900/75 border border-white/10 backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-300 shadow-lg"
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
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-16 lg:pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Contact Information (7 cols) */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-7 flex flex-col justify-between space-y-8"
            >
              <div>
                <motion.div variants={itemVariants} className="mb-6">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
                    Let&apos;s Start a Conversation
                  </h2>
                  <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed">
                    I&apos;m always open to new opportunities, full-stack
                    engineering roles, and meaningful collaborations. Reach out
                    directly or drop a message.
                  </p>
                </motion.div>

                {/* Contact Info Cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {contactInfo.map((info) => {
                    const cardContent = (
                      <>
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <div className="w-11 h-11 bg-gradient-to-br from-cyan-500 to-violet-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md shadow-cyan-500/15">
                              <info.icon size={20} className="text-white" />
                            </div>
                            {info.copyable ? (
                              <button
                                type="button"
                                onClick={(e) =>
                                  handleCopy(e, info.value, info.title)
                                }
                                aria-label={`Copy ${info.title}`}
                                className="p-2 rounded-lg bg-gray-800/80 border border-white/10 text-gray-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors cursor-pointer"
                              >
                                {copiedField === info.title ? (
                                  <Check size={14} className="text-emerald-400" />
                                ) : (
                                  <Copy size={14} />
                                )}
                              </button>
                            ) : info.type === "link" ? (
                              <ArrowUpRight
                                size={18}
                                className="text-gray-500 group-hover:text-cyan-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            ) : null}
                          </div>
                          <h3 className="font-semibold text-white text-base sm:text-lg mb-1">
                            {info.title}
                          </h3>
                          <p className="text-cyan-400 text-xs sm:text-sm font-medium break-words leading-snug">
                            {info.value}
                          </p>
                        </div>
                        <p className="text-gray-500 text-xs mt-3 pt-2.5 border-t border-white/5">
                          {info.description}
                        </p>
                      </>
                    );

                    const baseClass = `group flex flex-col justify-between p-5 rounded-2xl bg-gray-900/75 backdrop-blur-xl border border-white/10 min-h-[168px] transition-all duration-300 shadow-lg ${
                      info.type === "link"
                        ? "hover:border-cyan-500/40 cursor-pointer"
                        : ""
                    }`;

                    if (info.type === "link") {
                      return (
                        <motion.a
                          key={info.title}
                          variants={itemVariants}
                          whileHover={{ y: -4 }}
                          href={info.href}
                          target={info.target}
                          rel={info.rel}
                          className={baseClass}
                        >
                          {cardContent}
                        </motion.a>
                      );
                    }

                    return (
                      <motion.div
                        key={info.title}
                        variants={itemVariants}
                        className={baseClass}
                      >
                        {cardContent}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Social Links */}
              <motion.div variants={itemVariants} className="pt-2">
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">
                  Connect with me
                </h3>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={{ scale: 1.15, y: -4 }}
                      whileTap={{ scale: 0.92 }}
                      className="relative group p-3 sm:p-3.5 rounded-xl cursor-pointer bg-gray-900/80 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 shadow-lg shadow-black/10"
                    >
                      <div className="h-6 w-6 sm:h-7 sm:w-7 flex items-center justify-center overflow-hidden rounded-md">
                        <img
                          src={social.icon}
                          alt={social.label}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 ${
                            social.label === "X"
                              ? "scale-125 group-hover:scale-[1.38]"
                              : ""
                          }`}
                        />
                      </div>

                      {/* Themed Tooltip */}
                      <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-gray-900/95 backdrop-blur-md border border-cyan-500/40 text-cyan-300 text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg z-20">
                        {social.label}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form (5 cols) */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-5 flex"
            >
              <motion.div
                variants={itemVariants}
                className="relative w-full p-6 sm:p-8 rounded-2xl bg-gray-900/80 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col justify-between"
              >
                <div className="relative z-10 w-full flex flex-col h-full justify-between">
                  <div className="mb-5">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      Send a Message
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400">
                      Pick a topic or write your message below.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col flex-1 justify-between space-y-4"
                  >
                    <div className="space-y-4">
                      {/* Quick Topic Chips */}
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_TOPICS.map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setValue("subject", topic, {
                                shouldValidate: true,
                              })
                            }
                            className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-400/50 hover:bg-cyan-500/20 text-[11px] font-medium text-cyan-300 transition-colors cursor-pointer"
                          >
                            + {topic}
                          </button>
                        ))}
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex flex-col">
                          <label
                            htmlFor="name"
                            className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wider"
                          >
                            Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            {...register("name", {
                              required: "Name is required",
                            })}
                            className="w-full px-3.5 py-2.5 bg-gray-950/60 border border-white/10 rounded-xl focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all text-white placeholder-gray-500 text-sm focus:outline-none"
                            placeholder="Your name"
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-red-400">
                              {errors.name.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col">
                          <label
                            htmlFor="email"
                            className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wider"
                          >
                            Email *
                          </label>
                          <input
                            type="email"
                            id="email"
                            {...register("email", {
                              required: "Email is required",
                              pattern: {
                                value:
                                  /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email",
                              },
                            })}
                            className="w-full px-3.5 py-2.5 bg-gray-950/60 border border-white/10 rounded-xl focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all text-white placeholder-gray-500 text-sm focus:outline-none"
                            placeholder="your@email.com"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-400">
                              {errors.email.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <label
                          htmlFor="subject"
                          className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wider"
                        >
                          Subject *
                        </label>
                        <input
                          type="text"
                          id="subject"
                          {...register("subject", {
                            required: "Subject is required",
                          })}
                          className="w-full px-3.5 py-2.5 bg-gray-950/60 border border-white/10 rounded-xl focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all text-white placeholder-gray-500 text-sm focus:outline-none"
                          placeholder="What's this about?"
                        />
                        {errors.subject && (
                          <p className="mt-1 text-xs text-red-400">
                            {errors.subject.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col">
                        <div className="flex items-center justify-between mb-1.5">
                          <label
                            htmlFor="message"
                            className="block text-xs font-medium text-gray-300 uppercase tracking-wider"
                          >
                            Message *
                          </label>
                          <span className="text-[11px] text-gray-500">
                            {messageValue.length} chars
                          </span>
                        </div>
                        <textarea
                          id="message"
                          rows={4}
                          {...register("message", {
                            required: "Message is required",
                          })}
                          className="w-full px-3.5 py-2.5 bg-gray-950/60 border border-white/10 rounded-xl focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all text-white placeholder-gray-500 text-sm resize-none focus:outline-none"
                          placeholder="Tell me about your project or just say hello..."
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-red-400">
                            {errors.message.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 mt-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold rounded-xl hover:opacity-95 transition-all duration-300 shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
