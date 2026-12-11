import type { EducationEntry, LanguageEntry } from "@/types/content";

export const education: EducationEntry[] = [
  {
    id: "ruote",
    school: "Ruote Academy",
    degree: {
      en: "Diploma in Information Technology — Web Development / Full Stack Developer",
      ar: "دبلوم في تكنولوجيا المعلومات — تطوير الويب / مطوّر Full Stack",
    },
    period: {
      en: "2019 — 2020",
      ar: "2019 — 2020",
    },
    description: {
      en: "Comprehensive training in full-stack web development followed by specialization in frontend development with a focus on React.",
      ar: "تدريب شامل في تطوير الويب المتكامل، تلاه تخصص في تطوير الواجهات الأمامية مع التركيز على React.",
    },
  },
  {
    id: "online",
    school: "Online Coursework",
    degree: {
      en: "Frontend Web Development & React Development",
      ar: "تطوير واجهات الويب وتطوير React",
    },
    period: {
      en: "2018 — 2019",
      ar: "2018 — 2019",
    },
    description: {
      en: "Practical coursework in front-end web development and specialized React development.",
      ar: "دورات عملية في تطوير واجهات الويب وتخصص تطوير React.",
    },
  },
];

export const languages: LanguageEntry[] = [
  {
    id: "ar",
    name: { en: "Arabic", ar: "العربية" },
    nativeName: "العربية",
    proficiency: {
      en: "Native / Bilingual Proficiency",
      ar: "اللغة الأم / إجادة ثنائية اللغة",
    },
    level: 5,
  },
  {
    id: "en",
    name: { en: "English", ar: "الإنجليزية" },
    nativeName: "English",
    proficiency: {
      en: "Professional Working / Intermediate Proficiency",
      ar: "مستوى عملي مهني / متوسط",
    },
    level: 3,
  },
];
