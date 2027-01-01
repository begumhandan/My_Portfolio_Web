import type { Localized, MaybeLocalized } from "@/lib/i18n/config";

export type ProjectCategory = "ai" | "security" | "mobile" | "fullstack";
export type ProjectFilter = "all" | ProjectCategory;

export interface Project {
  id: string;
  title: MaybeLocalized;
  tagline?: string;
  /** Special highlight (e.g. grant / award) shown as an amber pill above the title. */
  badge?: Localized;
  /** Shown in the card's header strip, e.g. "2024-2025". */
  period?: string;
  description: Localized;
  tags: string[];
  categories: ProjectCategory[];
  /** Repository URL. Leave undefined to hide the GitHub link. */
  github?: string;
  /** Live demo URL. Leave undefined to hide the "Live Demo" link. */
  demo?: string;
  /** Demo video URL. Shown as "Demo Videosu" / "Demo Video". */
  video?: string;
  /** Featured projects span the full grid width on tablet & desktop. */
  featured?: boolean;
}

export const projectFilters: { id: ProjectFilter; label: Localized }[] = [
  { id: "all", label: { tr: "Tümü", en: "All" } },
  { id: "ai", label: { tr: "AI & ML", en: "AI & ML" } },
  { id: "security", label: { tr: "Güvenlik", en: "Security" } },
  { id: "mobile", label: { tr: "Mobil", en: "Mobile" } },
  { id: "fullstack", label: { tr: "Full-Stack", en: "Full-Stack" } },
];

export const projects: Project[] = [
  {
    id: "context-shield",
    title: "Context-Shield AI",
    badge: { tr: "Bitirme Projesi · Devam ediyor", en: "Graduation Project · In progress" },
    period: "2026",
    description: {
      tr: "Büyük dil modellerine gönderilen metinlerdeki kişisel verileri ve kurumsal sırları tespit edip koruyan güvenlik katmanı. Aynı çekirdek Chrome eklentisi, API proxy'si ve MCP sunucusu olarak çalışıyor. Patent başvurusu planlandığı için yöntem detayları ve kaynak kodu paylaşılmıyor.",
      en: "A security layer that detects and protects personal data and corporate secrets in text sent to large language models. The same core runs as a Chrome extension, an API proxy and an MCP server. Method details and source code are not shared because a patent application is planned.",
    },
    tags: ["JavaScript", "React", "Tailwind CSS", "Supabase", "MCP", "Chrome Extension"],
    categories: ["ai", "security"],
    video: "https://youtu.be/AEqTkjByKVY",
    featured: true,
  },
  {
    id: "slaclock",
    title: "SLA Clock",
    period: "2026",
    description: {
      tr: "Destek taleplerini yanıt süresi (SLA) takibiyle yöneten web uygulaması. Destek ekibi müşterinin gerçek kişisel verisini görmeden çalışıyor, talebi sınıflandıran LLM'e yalnızca maskeli metin gidiyor.",
      en: "A web app that manages support tickets with response-time (SLA) tracking. Support staff work without seeing customers' real personal data, and the LLM that classifies tickets only receives masked text.",
    },
    tags: ["Ruby on Rails 8", "PostgreSQL", "Groq API", "REST API", "CI"],
    categories: ["fullstack", "security", "ai"],
    github: "https://github.com/begumhandan/slaclock",
    demo: "https://slaclock.onrender.com",
  },
  {
    id: "dentist-appointment",
    title: { tr: "Diş Kliniği Randevu Sistemi", en: "Dental Clinic Appointment System" },
    period: "2026",
    description: {
      tr: "Hasta, doktor ve sekreter için ayrı panelleri olan rol tabanlı randevu sistemi. Saat çakışması kontrolü, randevu onay akışı ve tedavi geçmişi içeriyor. MilSOFT stajımda eğitim projesi olarak geliştirdim.",
      en: "A role-based appointment system with separate dashboards for patients, doctors and secretaries. Includes time-conflict checks, an approval flow and treatment history. Built as a training project during my MilSOFT internship.",
    },
    tags: ["Java", "Spring Boot", "MongoDB", "React", "JWT"],
    categories: ["fullstack"],
    github: "https://github.com/begumhandan/DentistAppointmentSystem",
  },
  {
    id: "wishcast",
    title: "WishCast",
    period: "2026",
    description: {
      tr: "Gelirine ve hedefine göre bugün ne kadar harcayabileceğini hesaplayan bütçe uygulaması. Her harcamanın hedefi kaç gün geciktirdiğini gösterir ve enflasyonu hesaba katar.",
      en: "A budgeting app that works out how much you can spend today based on your income and goal. It shows how many days each expense delays the goal and accounts for inflation.",
    },
    tags: ["Next.js", "TypeScript", "Prisma", "Auth.js", "Vitest"],
    categories: ["fullstack"],
    github: "https://github.com/begumhandan/WishCast",
  },
  {
    id: "begum-health-agent",
    title: "B.E.G.U.M. Health Agent",
    period: "2026",
    description: {
      tr: "Kullanıcının belirttiği semptomları analiz ederek uygun tıbbi bölüme yönlendiren mobil sağlık asistanı.",
      en: "A mobile health assistant that analyzes the symptoms a user describes and points them to the right medical department.",
    },
    tags: ["React Native", "Expo", "Serper API", "AI Agent"],
    categories: ["ai", "mobile"],
    github: "https://github.com/begumhandan/NAIM-BEGUM-Health-Agent",
  },
  {
    id: "smart-pest-detection",
    title: { tr: "Akıllı Tarımsal Zararlı Tespiti", en: "Smart Agricultural Pest Detection" },
    badge: { tr: "TÜBİTAK 2209-A Araştırma Projesi", en: "TÜBİTAK 2209-A Research Project" },
    period: "2024-2025",
    description: {
      tr: "Zararlı böcekleri görüntülerden tespit edip sınıflandıran derin öğrenme çalışması ve mobil uygulaması. Açık erişimli IP102 veri setiyle modeller eğitip karşılaştırdım. Proje TÜBİTAK desteğiyle tamamlandı.",
      en: "Deep learning research and a mobile app that detect and classify pests from images. I trained and compared models on the open IP102 dataset. Completed with TÜBİTAK support.",
    },
    tags: ["Python", "EfficientNetV2S", "YOLO", "Flask", "React Native"],
    categories: ["ai", "mobile"],
    featured: true,
  },
];
