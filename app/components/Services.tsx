"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Globe, Smartphone, Gamepad2, Palette, Code2, Shield, ArrowRight } from "lucide-react";

const Services = () => {
  const t = useTranslations("Services");
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null);

  const getCurrentLocale = () => {
    if (typeof document === "undefined") return "ar";
    const value = document.cookie
      .split("; ")
      .find((row) => row.startsWith("locale="))
      ?.split("=")[1];
    return value || "ar";
  };

  const currentLocale = getCurrentLocale();
  const isRTL = currentLocale === "ar";

  // 5 خدمات + زوايا موزعة بشكل دائري (كل 72 درجة تقريبًا)
  const branches = [
    {
      title: t("websites"),
      icon: Globe,
      color: "electric-violet",
      gradient: "from-electric-violet to-royal-purple",
      description: t("websitesDesc"),
      angle: isRTL ? 162 : 18, // أعلى يسار
    },
    {
      title: t("apps"),
      icon: Smartphone,
      color: "royal-purple",
      gradient: "from-royal-purple to-electric-violet",
      description: t("appsDesc"),
      angle: isRTL ? 234 : 306, // أسفل يسار
    },
    {
      title: t("games"),
      icon: Gamepad2,
      color: "electric-violet",
      gradient: "from-electric-violet to-royal-purple",
      description: t("gamesDesc"),
      angle: 90, // أعلى (ثابت)
    },
    {
      title: t("graphicDesign"),
      icon: Palette,
      color: "royal-purple",
      gradient: "from-royal-purple to-electric-violet",
      description: t("graphicDesignDesc"),
      angle: isRTL ? 306 : 234, // أسفل يمين
    },
    {
      title: t("cybersecurity"),
      icon: Shield,
      color: "from-cyan-500 to-blue-600",
      gradient: "from-cyan-500 to-blue-600",
      description: t("cybersecurityDesc"),
      angle: isRTL ? 18 : 162, // أعلى يمين
    },
  ];

  return (
    <section
      id="services"
      className="py-24 relative overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* خلفية نيون */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], rotate: [0, 30, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 -left-40 w-[40rem] h-[40rem] bg-electric-violet/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.3, 1, 1.3], rotate: [0, -30, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 -right-40 w-[42rem] h-[42rem] bg-royal-purple/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.1, 1.4, 1.1], rotate: [0, 15, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[38rem] bg-cyan-500/5 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* العنوان */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-linear-to-r from-electric-violet to-royal-purple bg-clip-text text-transparent">
              {t("title")}
            </span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="w-36 h-1 bg-gradient-to-r from-electric-violet to-royal-purple mx-auto rounded-full shadow-lg shadow-electric-violet/50"
          />
          <p className="mt-6 text-lg text-soft-lavender/80 max-w-3xl mx-auto">
            {t("description")}
          </p>
        </motion.div>

        {/* الشجرة التفاعلية */}
        <div className="relative h-[700px] flex items-center justify-center">
          {/* الجذر المركزي - CODE ARTIST */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="absolute z-20"
          >
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-electric-violet to-royal-purple p-1.5 shadow-2xl shadow-electric-violet/60">
              <div className="w-full h-full rounded-full bg-black/50 backdrop-blur-md flex flex-col items-center justify-center gap-2 px-4">
                <Code2 className="w-14 h-14 md:w-18 md:h-18 text-white" />
                <motion.span
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-sm md:text-base font-bold text-white tracking-widest"
                >
                  CODE ARTIST
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* الفروع */}
          {branches.map((branch, index) => {
            const isSelected = selectedBranch === index;
            const rad = (branch.angle * Math.PI) / 180;
            const distance = 220; // زيادة المسافة للدوائر الأكبر
            const x = Math.cos(rad) * distance;
            const y = Math.sin(rad) * distance;

            return (
              <motion.div
                key={index}
                initial={{ scale: 0, x: 0, y: 0 }}
                whileInView={{ scale: 1, x, y }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.3,
                  delay: 0.6 + index * 0.18,
                  type: "spring",
                  stiffness: 70,
                }}
                className="absolute"
              >
                {/* الخط الرابط */}
                <motion.div
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.9 + index * 0.18 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <svg width="300" height="300" className="overflow-visible">
                    <motion.path
                      d={`M 150,150 Q ${150 + x * 0.5},${150 + y * 0.5} ${150 + x},${150 + y}`}
                      stroke={branch.color === "from-cyan-500 to-blue-600" ? "url(#cyber-gradient)" : "url(#gradient-stroke)"}
                      strokeWidth={isSelected ? 5 : 3}
                      fill="none"
                    />
                  </svg>
                  <svg className="absolute inset-0 w-0 h-0">
                    <defs>
                      <linearGradient id="gradient-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8A2BE2" />
                        <stop offset="100%" stopColor="#6A0DAD" />
                      </linearGradient>
                      <linearGradient id="cyber-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </motion.div>

                {/* العقدة (الخدمة) */}
                <motion.button
                  onClick={() => setSelectedBranch(isSelected ? null : index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    scale: isSelected ? 1.4 : 1,
                    rotate: isSelected ? [0, 8, -8, 0] : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className={`relative w-32 h-32 md:w-36 md:h-36 rounded-full bg-gradient-to-br ${branch.gradient} p-1.5 shadow-2xl transition-all duration-400 ${
                    isSelected ? "shadow-3xl shadow-cyan-500/70" : ""
                  }`}
                >
                  <div className="w-full h-full rounded-full bg-black/40 backdrop-blur-md flex flex-col items-center justify-center gap-2">
                    <branch.icon className="w-12 h-12 md:w-14 md:h-14 text-white" />
                    <span className="text-sm md:text-base font-bold text-white px-2 text-center leading-tight">
                      {branch.title}
                    </span>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}

          {/* وصف الخدمة المختارة */}
          <AnimatePresence mode="wait">
            {selectedBranch !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 60 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 60 }}
                transition={{ duration: 0.5 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 max-w-3xl w-full bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-10 shadow-3xl"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">
                  {branches[selectedBranch].title}
                </h3>
                <p className="text-soft-lavender/90 text-center text-lg leading-relaxed">
                  {branches[selectedBranch].description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center mt-32"
        >
          <div className="bg-white/5 backdrop-blur-lg border border-electric-violet/30 rounded-3xl p-12 max-w-4xl mx-auto shadow-2xl">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t("ctaTitle")}
            </h3>
            <p className="text-soft-lavender/80 mb-8 max-w-2xl mx-auto text-lg">
              {t("ctaDescription")}
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <motion.a
                href="#contact"
                className="relative inline-flex items-center gap-3 bg-gradient-to-r from-electric-violet to-royal-purple text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl shadow-electric-violet/50 overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">{t("orderService")}</span>
                <ArrowRight className={`w-6 h-6 relative z-10 transition-transform group-hover:translate-x-1 ${isRTL ? "rotate-180" : ""}`} />
                <div className="absolute inset-0 bg-white/30 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </motion.a>

              <motion.a
                href="#portfolio"
                className="border-2 border-electric-violet text-electric-violet hover:bg-electric-violet hover:text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 inline-flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{t("viewWorks")}</span>
                <ArrowRight className={`w-5 h-5 transition-transform ${isRTL ? "rotate-180" : ""}`} />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;