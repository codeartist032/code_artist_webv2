

"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Code2, Cpu, Globe, Zap } from "lucide-react";

const Hero = () => {
  const t = useTranslations("Hero");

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

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background that extends BEHIND the navbar */}
      <div className="absolute inset-0"></div>

      {/* Animated Background Orbs */}
      <div className="absolute top-1/4 -left-10 w-72 h-72 bg-electric-violet/70 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-10 w-96 h-96 bg-royal-purple rounded-full blur-3xl opacity-20 animate-pulse delay-1000"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 flex justify-center items-center min-h-screen">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
            isRTL ? "lg:grid-flow-row-dense" : ""
          }`}
        >
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`text-center lg:text-${isRTL ? "right" : "left"}`}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              <span className="text-white">{t("title1")} </span>
              <span className="bg-linear-to-r from-electric-violet to-royal-purple bg-clip-text text-transparent">
                {t("titleHighlight")}
              </span>
              <span className="text-white"> {t("title2")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className={`text-lg md:text-xl text-soft-lavender/80 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {t("description")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className={`flex flex-col sm:flex-row gap-4 ${
                isRTL
                  ? "justify-center lg:justify-end"
                  : "justify-center lg:justify-start"
              }`}
            >
              <a
                href="#contact"
                className="bg-electric-violet hover:bg-royal-purple text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-electric-violet/25 text-center"
              >
                {t("ctaPrimary")}
              </a>

              <a
                href="#services"
                className="border border-electric-violet text-electric-violet hover:bg-electric-violet hover:text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-center"
              >
                {t("ctaSecondary")}
              </a>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative max-sm:hidden flex justify-center items-center"
          >
            <div className="relative w-96 h-96">
              {/* خلفية متدرجة شفافة */}
              <div className="absolute inset-0 bg-gradient-to-br from-electric-violet/10 to-royal-purple/10 rounded-3xl blur-3xl"></div>

              {/* الدائرة الخارجية الدوارة */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-electric-violet/30"
              ></motion.div>

              {/* الدائرة الوسطى */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-electric-violet/20 rounded-full backdrop-blur-sm border border-electric-violet/40 shadow-2xl shadow-electric-violet/30"></div>

              {/* الدائرة الداخلية */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-royal-purple/30 rounded-full backdrop-blur-md border border-royal-purple/50 shadow-inner"></div>

              {/* خط نيون متحرك */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-56 h-1 bg-gradient-to-r from-electric-violet to-royal-purple rounded-full shadow-lg shadow-electric-violet/50"
              ></motion.div>

              {/* أيقونات تقنية عائمة */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-8 text-electric-violet"
              >
                <Code2 size={32} className="drop-shadow-lg" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 right-10 text-royal-purple"
              >
                <Cpu size={36} className="drop-shadow-lg" />
              </motion.div>

              <motion.div
                animate={{ x: [-10, 10, -10], rotate: [0, 360] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="absolute top-20 right-16 text-soft-lavender"
              >
                <Globe size={28} className="drop-shadow-md" />
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-20 left-12 text-electric-violet"
              >
                <Zap size={30} className="drop-shadow-lg" />
              </motion.div>

              {/* جزيئات صغيرة */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                  className="absolute w-2 h-2 bg-electric-violet rounded-full shadow-md"
                  style={{
                    top: `${20 + i * 15}%`,
                    left: i % 2 === 0 ? "20%" : "70%",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;