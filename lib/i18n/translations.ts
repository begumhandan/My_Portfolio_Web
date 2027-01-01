import type { Locale } from "./config";

const tr = {
  nav: {
    about: "Hakkımda",
    experience: "Deneyim",
    projects: "Projeler",
    skills: "Yetenekler",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    language: "Dil seçimi",
    skipToContent: "İçeriğe geç",
    home: "Sayfanın başına dön",
  },
  hero: {
    badge: "2027 bahar uzun dönem stajına açığım",
    greeting: "Merhaba, ben",
    subtitle: "Yapay Zeka, LLM Güvenliği ve Full-Stack Geliştirme.",
    description:
      "Samsun Üniversitesi Yazılım Mühendisliği son sınıf öğrencisiyim. Bitirme projemde büyük dil modellerine giden hassas verileri koruyan bir güvenlik katmanı geliştiriyorum. Web uygulamaları ve bilgisayarlı görü üzerine de çalışıyorum.",
    photoAlt: "Begüm Handan Demir profil fotoğrafı",
    ctaProjects: "Projeleri İncele",
    ctaPortfolio: "Portfolyo PDF",
    ctaCv: "CV İndir",
    github: "GitHub profili (yeni sekmede açılır)",
    linkedin: "LinkedIn profili (yeni sekmede açılır)",
  },
  experience: {
    eyebrow: "Deneyim",
    title: "Deneyim & Başarılar",
    description: "Kurumsal yazılım geliştirmeden otonom İHA sistemlerine uzanan yolculuğum.",
    kinds: { work: "Staj", achievement: "Başarı", research: "Araştırma", training: "Uygulama" },
  },
  projects: {
    eyebrow: "Projeler",
    title: "Seçili Projeler",
    description: "LLM güvenliğinden web uygulamalarına ve bilgisayarlı görüye uzanan çalışmalarım.",
    filterLabel: "Projeleri kategoriye göre filtrele",
    source: "Kaynak kodu",
    demo: "Canlı Demo",
    video: "Demo Videosu",
    empty: "Bu kategoride yakında yeni projeler olacak.",
    emptyHint: "Şu an üzerinde çalışıyorum — takipte kalın.",
  },
  skills: {
    eyebrow: "Yetenekler",
    title: "Teknik Yetkinlikler",
    description: "Projelerimde aktif olarak kullandığım teknolojiler ve araçlar.",
  },
  credentials: {
    eyebrow: "Sertifikalar",
    title: "Sertifikalar & Topluluklar",
    description: "Tamamladığım eğitimler ve aktif olduğum öğrenci toplulukları.",
    certificates: "Sertifikalar",
    communities: "Topluluklar",
  },
  footer: {
    rights: "Tüm hakları saklıdır.",
    built: "Next.js, Tailwind CSS & Framer Motion ile geliştirildi.",
  },
};

export type Dictionary = typeof tr;

const en: Dictionary = {
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    skipToContent: "Skip to content",
    home: "Back to top",
  },
  hero: {
    badge: "Open to a long-term internship, spring 2027",
    greeting: "Hi, I'm",
    subtitle: "AI, LLM Security and Full-Stack Development.",
    description:
      "I'm a senior Software Engineering student at Samsun University. For my graduation project I am building a security layer that protects sensitive data sent to large language models. I also work on web applications and computer vision.",
    photoAlt: "Portrait of Begüm Handan Demir",
    ctaProjects: "View Projects",
    ctaPortfolio: "Portfolio PDF",
    ctaCv: "Download CV",
    github: "GitHub profile (opens in a new tab)",
    linkedin: "LinkedIn profile (opens in a new tab)",
  },
  experience: {
    eyebrow: "Experience",
    title: "Experience & Achievements",
    description: "A journey from enterprise software development to autonomous UAV systems.",
    kinds: {
      work: "Internship",
      achievement: "Achievement",
      research: "Research",
      training: "Hands-on",
    },
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected Projects",
    description: "My work, from LLM security to web applications and computer vision.",
    filterLabel: "Filter projects by category",
    source: "Source code",
    demo: "Live Demo",
    video: "Demo Video",
    empty: "New projects in this category are coming soon.",
    emptyHint: "Currently in the works — stay tuned.",
  },
  skills: {
    eyebrow: "Skills",
    title: "Technical Skills",
    description: "Technologies and tools I actively use in my projects.",
  },
  credentials: {
    eyebrow: "Credentials",
    title: "Certificates & Communities",
    description: "Courses I have completed and student communities I am active in.",
    certificates: "Certificates",
    communities: "Communities",
  },
  footer: {
    rights: "All rights reserved.",
    built: "Built with Next.js, Tailwind CSS & Framer Motion.",
  },
};

export const translations: Record<Locale, Dictionary> = { tr, en };
