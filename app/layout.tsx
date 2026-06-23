import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Sébastien Laloë — Développeur Full Stack",
  description: "Portfolio de Sébastien Laloë, développeur Full Stack spécialisé Angular & Spring Boot, basé à Rennes.",
  openGraph: {
    title: "Sébastien Laloë — Développeur Full Stack",
    description: "Angular · Spring Boot · Docker · IA locale",
    locale: "fr_FR",
    type: "website",
  },
};

const themeScript = `
(function() {
  var stored = localStorage.getItem('sl-theme');
  var system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  if ((stored || system) === 'dark') document.documentElement.classList.add('dark');
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
