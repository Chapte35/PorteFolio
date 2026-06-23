export interface Idea {
  id: string;
  title: string;
  description: string;
  tags: string[];
  createdAt: string;
}

export const ideas: Idea[] = [
  {
    id: "apartment-hunter",
    title: "Chasseur d'appart IA",
    description:
      "App mobile qui scrape les annonces immobilières en temps réel, les score par IA selon tes critères visuels et de localisation, et t'alerte uniquement sur les perles rares.",
    tags: ["Mobile", "IA", "Scraping", "React Native"],
    createdAt: "2025-10",
  },
  {
    id: "job-tracker",
    title: "Tracker de candidatures",
    description:
      "Dashboard pour suivre ses candidatures dev, avec génération automatique de lettres de motivation contextualisées et relances intelligentes.",
    tags: ["SaaS", "IA", "Next.js"],
    createdAt: "2026-01",
  },
  {
    id: "vertical-saas-cgp",
    title: "SaaS vertical CGP",
    description:
      "Outil de gestion pour Conseillers en Gestion de Patrimoine : suivi client, reporting automatisé, conformité réglementaire. Niche sous-équipée.",
    tags: ["SaaS", "FinTech", "B2B"],
    createdAt: "2025-12",
  },
];
