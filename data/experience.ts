import type { Localized, MaybeLocalized } from "@/lib/i18n/config";

export type ExperienceKind = "work" | "achievement" | "research" | "training";

export interface ExperienceItem {
  id: string;
  kind: ExperienceKind;
  organization: Localized;
  role: Localized;
  period: Localized;
  highlights: Localized[];
  tech: MaybeLocalized[];
}

/** Listed newest first. */
export const experience: ExperienceItem[] = [
  {
    id: "security-lab",
    kind: "training",
    organization: { tr: "Zafiyet Tarama Laboratuvarı", en: "Vulnerability Scanning Lab" },
    role: { tr: "Uygulamalı Siber Güvenlik dersi", en: "Applied Cybersecurity course" },
    period: { tr: "Güz 2026", en: "Fall 2026" },
    highlights: [
      {
        tr: "Kali Linux ve Metasploitable 2 ile izole ortamda port, servis ve zafiyet taraması yaptım, bulguları Metasploit ile doğruladım.",
        en: "Ran port, service and vulnerability scans in an isolated Kali Linux and Metasploitable 2 lab, and verified findings with Metasploit.",
      },
      {
        tr: "Kritik ve yüksek seviyeli bulguları CVE, CVSS puanı ve çözüm önerileriyle raporladım.",
        en: "Reported critical and high-severity findings with CVE references, CVSS scores and recommended fixes.",
      },
    ],
    tech: ["Nmap", "Metasploit", "Kali Linux", "CVE / CVSS"],
  },
  {
    id: "teknofest",
    kind: "achievement",
    organization: {
      tr: "TEKNOFEST 2026 Savaşan İHA Finalisti",
      en: "TEKNOFEST 2026 Fighter UAV Finalist",
    },
    role: {
      tr: "Tanyeli SİHA – Yazılım Ekibi Üyesi",
      en: "Tanyeli SİHA – Software Team Member",
    },
    period: { tr: "2026", en: "2026" },
    highlights: [
      {
        tr: "Rakip İHA'ya kilitlenmede kullanılan görüntü tabanlı tespit modelinin eğitim yazılımlarına katkı sağladım.",
        en: "Contributed to the training software for the vision-based detection model used to lock on to rival UAVs.",
      },
      {
        tr: "Yer Kontrol İstasyonu (YKİ) arayüzü geliştirilmesi.",
        en: "Ground Control Station (GCS) interface development.",
      },
      {
        tr: "Yarışma sunucusu ile API entegrasyonları.",
        en: "API integrations with the competition server.",
      },
    ],
    tech: ["Python", "YOLOv8 & YOLOv11", { tr: "Görüntü İşleme", en: "Image Processing" }],
  },
  {
    id: "milsoft",
    kind: "work",
    organization: {
      tr: "MilSOFT Yazılım Teknolojileri A.Ş.",
      en: "MilSOFT Software Technologies Inc.",
    },
    role: {
      tr: "Yazılım Mühendisliği Stajyeri",
      en: "Software Engineering Intern",
    },
    period: { tr: "Tem – Ağu 2026", en: "Jul – Aug 2026" },
    highlights: [
      {
        tr: "Kurumsal bir Java projesine iş mantığı ve validasyon içeren bir veri kısıtlama modülü geliştirdim ve uçtan uca test ettim.",
        en: "Developed and end-to-end tested a data restriction module with business logic and validation for an enterprise Java project.",
      },
      {
        tr: "Docker base image ve Jenkins build hatalarının çözümüne katkı sağladım.",
        en: "Helped resolve Docker base image and Jenkins build failures.",
      },
      {
        tr: "Eğitim projesi olarak rol tabanlı bir diş kliniği randevu sistemini tek başıma geliştirdim.",
        en: "Independently built a role-based dental clinic appointment system as a training project.",
      },
    ],
    tech: ["Java", "Spring Boot", "MongoDB", "React", "Docker", "Jenkins", "Jira"],
  },
  {
    id: "robust-design",
    kind: "work",
    organization: { tr: "Robust Design", en: "Robust Design" },
    role: {
      tr: "Yazılım Mühendisliği Stajyeri",
      en: "Software Engineering Intern",
    },
    period: { tr: "Tem – Ağu 2025", en: "Jul – Aug 2025" },
    highlights: [
      {
        tr: "Taslak, onay, yayın ve otomatik revizyon akışlı bir doküman yönetim sistemini uçtan uca geliştirdim.",
        en: "Built an end-to-end document management system with draft, approval, publishing and automatic revision flows.",
      },
      {
        tr: "TypeScript ile REST API yazdım, React ile arayüzü geliştirdim, Vitest ile test stratejisi üzerine çalıştım.",
        en: "Wrote the REST API in TypeScript, built the interface in React and worked on a test strategy with Vitest.",
      },
    ],
    tech: ["TypeScript", "Bun", "Hono", "Drizzle ORM", "React", "TanStack", "Tailwind CSS"],
  },
  {
    id: "tubitak-2209a",
    kind: "research",
    organization: {
      tr: "TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri Destekleme Programı",
      en: "TÜBİTAK 2209-A University Students Research Projects Support Program",
    },
    role: { tr: "Proje Yürütücüsü", en: "Principal Investigator" },
    period: { tr: "2024-2025 Akademik Yılı", en: "2024-2025 Academic Year" },
    highlights: [
      {
        tr: "Derin öğrenme tabanlı akıllı tarımsal zararlı tespiti üzerine akademik araştırma, model eğitimi ve mobil uygulama entegrasyonu.",
        en: "Academic research on deep learning-based smart agricultural pest detection, covering model training and mobile app integration.",
      },
    ],
    tech: ["Python", "Deep Learning", "EfficientNetV2S", "YOLO", "Flask", "React Native"],
  },
];
