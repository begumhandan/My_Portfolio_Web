import type { Localized } from "@/lib/i18n/config";

export interface Credential {
  title: Localized;
  detail: Localized;
}

const same = (s: string): Localized => ({ tr: s, en: s });

export const certificates: Credential[] = [
  { title: same("Cybersecurity Essentials"), detail: same("Cisco Networking Academy · 2026") },
  {
    title: {
      tr: "Algoritma ve Veri Yapıları İleri Seviye",
      en: "Advanced Algorithms and Data Structures",
    },
    detail: same("BTK Akademi · 2025"),
  },
  {
    title: {
      tr: "Algoritma Programlama ve Veri Yapılarına Giriş",
      en: "Introduction to Algorithms and Data Structures",
    },
    detail: same("BTK Akademi · 2025"),
  },
  { title: same("ASP.NET Core Web API · ASP.NET Core MVC"), detail: same("BTK Akademi · 2025") },
  {
    title: {
      tr: "Uygulamalarla Nesne Yönelimli Programlama",
      en: "Object-Oriented Programming in Practice",
    },
    detail: same("BTK Akademi · 2024"),
  },
];

export const communities: Credential[] = [
  {
    title: {
      tr: "Tanyeli Havacılık ve Teknoloji Topluluğu",
      en: "Tanyeli Aviation and Technology Community",
    },
    detail: { tr: "Kurucu üye, başkan yardımcısı", en: "Founding member, vice president" },
  },
  {
    title: { tr: "Siber Güvenlik Topluluğu", en: "Cybersecurity Community" },
    detail: { tr: "Üye", en: "Member" },
  },
  {
    title: { tr: "Proje ve AR-GE Topluluğu", en: "Project and R&D Community" },
    detail: { tr: "Üye", en: "Member" },
  },
];
