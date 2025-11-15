
"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Sparkles, Target, ArrowRight } from "lucide-react";

const About = () => {
  const t = useTranslations("About");

  const getCurrentLocale = () => {
    if (typeof document === "undefined") return "ar";
    const v = document.cookie
      .split("; ")
      .find((r) => r.startsWith("locale="))
      ?.split("=")[1];
    return v || "ar";
  };

  const currentLocale = getCurrentLocale();
  const isRTL = currentLocale === "ar";

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* خلفية متحركة – دوائر نيون */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], rotate: [0, 12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 -left-32 w-96 h-96 bg-electric-violet/15 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], rotate: [0, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 -right-32 w-[28rem] h-[28rem] bg-royal-purple/15 rounded-full blur-3xl"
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
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            <span className="bg-linear-to-r from-electric-violet to-royal-purple bg-clip-text text-transparent">
              {t("titleHighlight")}
            </span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="w-36 h-1 bg-gradient-to-r from-electric-violet to-royal-purple mx-auto mt-6 rounded-full shadow-lg shadow-electric-violet/40"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* الرؤية + الرسالة */}
          <div className="space-y-10">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric-violet/25 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-electric-violet/50 transition-all duration-500 hover:shadow-2xl hover:shadow-electric-violet/20">
                <div className="flex items-center gap-4 mb-5">
                  <div className="p-3 bg-electric-violet/20 rounded-xl">
                    <Sparkles className="w-8 h-8 text-electric-violet" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{t("vision")}</h3>
                </div>
                <p className="text-soft-lavender/80 leading-relaxed text-justify">
                  {t("visionText")}
                </p>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-royal-purple/25 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-royal-purple/50 transition-all duration-500 hover:shadow-2xl hover:shadow-royal-purple/20">
                <div className="flex items-center gap-4 mb-5">
                  <div className="p-3 bg-royal-purple/20 rounded-xl">
                    <Target className="w-8 h-8 text-royal-purple" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{t("mission")}</h3>
                </div>
                <p className="text-soft-lavender/80 leading-relaxed text-justify">
                  {t("missionText")}
                </p>
              </div>
            </motion.div>
          </div>

          {/* الجانب البصري – رسم نيون متحرك */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-[340px] h-[340px]">
              {/* دائرة خارجية دوّارة */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-electric-violet/30"
              />

              {/* دائرة داخلية متدرجة */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-gradient-to-br from-electric-violet/20 to-royal-purple/20 rounded-full backdrop-blur-sm border border-electric-violet/40 shadow-2xl shadow-electric-violet/30" />

              {/* خط نيون متحرك */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-1 bg-gradient-to-r from-electric-violet to-royal-purple rounded-full shadow-lg shadow-electric-violet/60"
              />

              {/* أيقونات عائمة */}
              <motion.div
                animate={{ y: [0, -18, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 left-10 text-electric-violet"
              >
                <Sparkles size={36} className="drop-shadow-lg" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 18, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 right-12 text-royal-purple"
              >
                <Target size={38} className="drop-shadow-lg" />
              </motion.div>

              {/* جزيئات صغيرة */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -25, 0],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    duration: 2.5 + i * 0.4,
                    repeat: Infinity,
                    delay: i * 0.25,
                  }}
                  className="absolute w-2 h-2 bg-electric-violet rounded-full shadow-md"
                  style={{
                    top: `${25 + i * 12}%`,
                    left: i % 2 === 0 ? "25%" : "65%",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA – زر نيون */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-center mt-20"
        >
          <motion.a
            href="#services"
            className="relative inline-flex items-center gap-3 bg-gradient-to-r from-electric-violet to-royal-purple text-white px-9 py-4 rounded-full font-semibold shadow-2xl shadow-electric-violet/40 overflow-hidden group"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
          >
            <span className="relative z-10">{t("cta")}</span>
            <ArrowRight
              className={`w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1 ${
                isRTL ? "rotate-180" : ""
              }`}
            />
            <div className="absolute inset-0 bg-white/25 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;