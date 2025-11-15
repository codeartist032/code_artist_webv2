"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t = useTranslations("Contact");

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

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        if (!value.trim()) return t("errors.nameRequired");
        if (value.trim().length < 2) return t("errors.nameTooShort");
        return "";
      case "email":
        if (!value.trim()) return t("errors.emailRequired");
        if (!validateEmail(value)) return t("errors.emailInvalid");
        return "";
      case "message":
        if (!value.trim()) return t("errors.messageRequired");
        if (value.trim().length < 10) return t("errors.messageTooShort");
        return "";
      default:
        return "";
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== "");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      const form = e.currentTarget as HTMLFormElement;
      form.classList.add("shake-animation");
      setTimeout(() => form.classList.remove("shake-animation"), 500);
      return;
    }

    setIsSubmitting(true);

    const messageText = `الاسم: ${formData.name}
الإيميل: ${formData.email}
الرسالة:
${formData.message}`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappURL = `https://wa.me/966534538089?text=${encodedText}`;

    window.open(whatsappURL, "_blank");

    setFormData({ name: "", email: "", message: "" });
    setErrors({ name: "", email: "", message: "" });

    setTimeout(() => setIsSubmitting(false), 800);
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      title: t("email"),
      value: "code96392@gmail.com",
      link: "mailto:code96392@gmail.com",
      color: "text-cyan-400",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.262-6.209-3.553-8.485" />
        </svg>
      ),
      title: t("phone"),
      value: "0534538089",
      link: "https://wa.me/966534538089",
      color: "text-green-400",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      title: t("address"),
      value: "المملكة العربية السعودية",
      link: "#",
      color: "text-amber-400",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 md:py-32 relative overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* خلفية نيون */}
      <motion.div
        animate={{ scale: [1, 1.4, 1], rotate: [0, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-40 w-[36rem] h-[36rem] bg-electric-violet/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.3, 1, 1.3], rotate: [0, -18, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 -left-40 w-[38rem] h-[38rem] bg-royal-purple/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* العنوان */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-electric-violet to-royal-purple bg-clip-text text-transparent">
              {t("title")}
            </span>
          </h2>
          <p className="text-lg text-soft-lavender/80 max-w-2xl mx-auto mb-8">
            {t("description")}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-electric-violet to-royal-purple mx-auto rounded-full shadow-lg shadow-electric-violet/50"></div>
        </motion.div>

        {/* البطاقة المركزية (الفورم + المعلومات) */}
        <div className="flex justify-center items-center min-h-[600px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
            className="w-full max-w-2xl"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl hover:border-electric-violet/40 transition-all duration-500">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
                {t("sendMessage")}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6 mb-8">
                {/* الاسم */}
                <div>
                  <label className={`block text-sm font-medium text-soft-lavender/80 mb-2 ${isRTL ? "text-right" : "text-left"}`}>
                    {t("fullName")}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-soft-lavender/50 focus:border-electric-violet focus:ring-1 focus:ring-electric-violet transition-all outline-none ${
                      errors.name ? "border-red-400/60 bg-red-500/10" : "border-white/10"
                    } ${isRTL ? "text-right" : "text-left"}`}
                    placeholder={t("fullNamePlaceholder")}
                    dir={isRTL ? "rtl" : "ltr"}
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2 mt-2 text-red-400 text-sm"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.name}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* الإيميل */}
                <div>
                  <label className={`block text-sm font-medium text-soft-lavender/80 mb-2 ${isRTL ? "text-right" : "text-left"}`}>
                    {t("email")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-soft-lavender/50 focus:border-electric-violet focus:ring-1 focus:ring-electric-violet transition-all outline-none ${
                      errors.email ? "border-red-400/60 bg-red-500/10" : "border-white/10"
                    }`}
                    placeholder={t("emailPlaceholder")}
                    dir="ltr"
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2 mt-2 text-red-400 text-sm"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* الرسالة */}
                <div>
                  <label className={`block text-sm font-medium text-soft-lavender/80 mb-2 ${isRTL ? "text-right" : "text-left"}`}>
                    {t("message")}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-soft-lavender/50 focus:border-electric-violet focus:ring-1 focus:ring-electric-violet transition-all outline-none resize-none ${
                      errors.message ? "border-red-400/60 bg-red-500/10" : "border-white/10"
                    } ${isRTL ? "text-right" : "text-left"}`}
                    placeholder={t("messagePlaceholder")}
                    dir={isRTL ? "rtl" : "ltr"}
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2 mt-2 text-red-400 text-sm"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* زر الإرسال */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-4 rounded-xl font-bold shadow-lg shadow-green-500/40 flex items-center justify-center gap-3 group disabled:opacity-50 transition-all"
                  whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>{t("sending")}</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.262-6.209-3.553-8.485" />
                      </svg>
                      <span>{t("sendButton")}</span>
                    </>
                  )}
                </motion.button>

                <p className={`text-xs text-soft-lavender/60 text-center ${isRTL ? "text-right" : "text-left"}`}>
                  {t("sendingNote")}
                </p>
              </form>

              {/* معلومات التواصل - أسفل الفورم */}
              <div className="border-t border-white/10 pt-6">
                <h4 className="text-lg font-semibold text-white mb-5 text-center">{t("contactInfo")}</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {contactInfo.map((item, index) => (
                    <motion.a
                      key={index}
                      href={item.link}
                      target={item.link.startsWith("http") || item.link.startsWith("mailto") ? "_blank" : "_self"}
                      rel={item.link.startsWith("http") ? "noopener noreferrer" : ""}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`group flex flex-col items-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg hover:shadow-${item.color.split(" ")[0]}/20`}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color.replace("text-", "from-").split(" ")[0]} to-${item.color.split(" ")[1] || "blue-600"}/50 p-2.5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                        <div className={`${item.color} group-hover:text-white transition-colors`}>
                          {item.icon}
                        </div>
                      </div>
                      <p className="text-xs text-soft-lavender/70">{item.title}</p>
                      <p className="text-sm font-medium text-white mt-1">{item.value}</p>
                    </motion.a>
                  ))}
                </div>         
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .shake-animation {
          animation: shake 0.5s ease-in-out;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
      `}</style>
    </section>
  );
};

export default Contact;