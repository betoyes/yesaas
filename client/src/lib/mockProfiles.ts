
import facundoHero from "@assets/stock_images/professional_tango_d_ccbb3304.jpg";
import facundoGal1 from "@assets/stock_images/professional_tango_d_d07cdd0c.jpg";
import facundoGal2 from "@assets/stock_images/professional_tango_d_d6ec6b11.jpg";

import anaHero from "@assets/stock_images/modern_professional__771ea091.jpg";
import anaGal1 from "@assets/stock_images/modern_professional__3a8c19ef.jpg";
import anaGal2 from "@assets/stock_images/modern_professional__69d3c999.jpg";

export type ProfileData = {
  slug: string;
  name: string;
  title: string;
  location: string;
  avatar: string; // Using hero as avatar for now if no specific avatar
  heroImage: string;
  galleryImages: string[];
  achievements: { icon: string; text: string }[];
  instagramHandle: string;
  youtubeUrl: string; // Just the ID or full URL, we'll parse ID
  bio: string;
  whatsapp: string;
  email: string;
  themeColor: string; // decorative
};

export const PROFILES: Record<string, ProfileData> = {
  "facundo-rodriguez": {
    slug: "facundo-rodriguez",
    name: "Facundo Rodriguez",
    title: "Tango Dancer & Choreographer",
    location: "São Paulo • Online",
    avatar: facundoHero,
    heroImage: facundoHero,
    galleryImages: [facundoHero, facundoGal1, facundoGal2],
    achievements: [
      { icon: "Trophy", text: "2x World Tango Champion" },
      { icon: "Users", text: "5k+ Students Taught" },
      { icon: "Globe", text: "Performed in 15 Countries" },
    ],
    instagramHandle: "@facundotango",
    youtubeUrl: "https://www.youtube.com/watch?v=GZqDkeo-6jU", // Random Tango video
    bio: "Passionate about bringing the soul of Tango to the world. Available for workshops, private lessons, and corporate performances.",
    whatsapp: "5511999999999",
    email: "contact@facundo.tango",
    themeColor: "rose",
  },
  "ana-contadora": {
    slug: "ana-contadora",
    name: "Ana Silva",
    title: "Consultora Financeira & Contadora",
    location: "Rio de Janeiro • Remote",
    avatar: anaHero,
    heroImage: anaHero,
    galleryImages: [anaHero, anaGal1, anaGal2],
    achievements: [
      { icon: "Award", text: "CRC Certificada" },
      { icon: "TrendingUp", text: "Especialista em MEI" },
      { icon: "Clock", text: "Consultoria em 24h" },
    ],
    instagramHandle: "@anacontabil",
    youtubeUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U", // Random Lo-fi or educative video
    bio: "Descomplico a contabilidade para autônomos e pequenas empresas. Foco no seu negócio, eu cuido da burocracia.",
    whatsapp: "5521988888888",
    email: "ana@silvacontabil.com",
    themeColor: "blue",
  }
};

export function getProfile(slug: string) {
  return PROFILES[slug] || null;
}
