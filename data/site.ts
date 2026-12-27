/**
 * Global site configuration. Update links here — no component changes needed.
 */
export const siteConfig = {
  name: "Begüm Handan Demir",
  logo: "BHD.",
  // Deployed domain — used for SEO canonical and Open Graph URLs.
  url: "https://my-portfolio-web-nine-beta.vercel.app",
  email: "begumhandandemir@gmail.com",
  // PDFs live in /public/cv — the `FileName` values are the names they download as.
  portfolioPath: "/cv/Begum-Handan-Demir-Portfolyo.pdf",
  portfolioFileName: "Begum-Handan-Demir-Portfolyo.pdf",
  cvPath: "/cv/Begum-Handan-Demir-CV.pdf",
  cvFileName: "Begum-Handan-Demir-CV.pdf",
  photo: "/images/begum.jpg",
  socials: {
    github: "https://github.com/begumhandan",
    linkedin: "https://www.linkedin.com/in/beg%C3%BCm-handan-demir-69788b287/",
  },
} as const;
