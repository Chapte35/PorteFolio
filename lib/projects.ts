export interface Project {
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  techs: { label: string }[];
  status: "production" | "wip" | "concept";
  screenshotPlaceholder?: string;
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    name: "DocWorker",
    slug: "docworker",
    description: "Système de gestion documentaire 100% on-premise avec pipeline IA locale",
    longDescription:
      "Projet de soutenance BAC+3. Gestion centralisée de documents avec extraction de données par IA, OCR, et zéro dépendance cloud. Architecture asynchrone via RabbitMQ, conformité RGPD by design.",
    techs: [
      { label: "Angular 21" },
      { label: "Spring Boot 4" },
      { label: "PostgreSQL 16" },
      { label: "RabbitMQ" },
      { label: "Ollama / Qwen2.5" },
      { label: "Tesseract" },
      { label: "Docker Compose" },
      { label: "JWT" },
    ],
    status: "production",
    screenshotPlaceholder: "docworker-dashboard.png",
  },
  {
    name: "LoupTrouveTout",
    slug: "louptrouvetout",
    description: "Répertoire d'objets géolocalisés avec tags et champs custom",
    longDescription:
      "Application mobile freemium pour cataloguer n'importe quel objet avec sa position GPS, des tags, des photos et des champs personnalisés. OCR on-device via Google ML Kit, carte OSM intégrée, base locale offline-first avec sync cloud Pro.",
    techs: [
      { label: "React Native" },
      { label: "Expo" },
      { label: "TypeScript" },
      { label: "expo-sqlite" },
      { label: "Drizzle ORM" },
      { label: "Supabase" },
      { label: "Google ML Kit" },
      { label: "OpenStreetMap" },
    ],
    status: "wip",
    screenshotPlaceholder: "louptrouvetout-preview.png",
  },
  {
    name: "AppartGrindr",
    slug: "appartgrindr",
    description: "Trouver un appart en swipant 5 minutes par jour",
    longDescription:
      "App mobile type Tinder pour la recherche d'appartement en Bretagne. Scraping automatique LeBonCoin/PAP, scoring IA des annonces par analyse d'images (CLIP), génération de messages de candidature via Groq/Llama, et gestion du dossier de location.",
    techs: [
      { label: "React Native" },
      { label: "Expo" },
      { label: "Node.js" },
      { label: "PostgreSQL" },
      { label: "Puppeteer" },
      { label: "Python / FastAPI" },
      { label: "CLIP ViT-B/32" },
      { label: "Groq API" },
      { label: "Supabase" },
    ],
    status: "wip",
    screenshotPlaceholder: "appartgrindr-preview.png",
  },
];
