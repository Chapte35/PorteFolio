"use client";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import Link from "next/link";

const skills = {
  "Frontend": ["Angular", "React", "TypeScript", "Tailwind CSS", "RxJS"],
  "Backend": ["Spring Boot", "Node.js", "Express", "REST API", "RabbitMQ"],
  "Data": ["PostgreSQL", "MSSQL", "Docker", "Docker Compose"],
  "IA / ML": ["Ollama", "Qwen2.5", "Tesseract OCR", "RAG", "N8N"],
  "Outils": ["Git", "Keycloak", "JWT", "WebSocket", "Linux"],
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── HERO ── */}
        <section
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 2rem",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px",
              color: "var(--accent)",
              marginBottom: "24px",
              letterSpacing: "0.08em",
            }}
          >
            $ whoami
          </div>

          <h1
            style={{
              fontSize: "clamp(44px, 8vw, 80px)",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              color: "var(--text)",
              lineHeight: 1.05,
              marginBottom: "24px",
              letterSpacing: "-0.02em",
            }}
          >
            Sébastien
            <br />
            <span style={{ color: "var(--muted)", fontWeight: 300 }}>Laloë</span>
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "var(--muted)",
              maxWidth: "520px",
              lineHeight: 1.7,
              marginBottom: "48px",
            }}
          >
            Développeur Full Stack basé à Rennes.
            Je construis des applications web robustes avec une affinité pour
            les pipelines IA on-premise et les architectures propres.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a
              href="#projects"
              style={{
                padding: "12px 28px",
                background: "var(--dark)",
                color: "var(--bg)",
                textDecoration: "none",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                fontSize: "14px",
                letterSpacing: "0.02em",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              Voir les projets
            </a>
            <Link
              href="/ideas"
              style={{
                padding: "12px 28px",
                border: "1px solid var(--border)",
                color: "var(--muted)",
                textDecoration: "none",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 500,
                fontSize: "14px",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "var(--text)";
                e.currentTarget.style.color = "var(--text)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--muted)";
              }}
            >
              Idées & votes →
            </Link>
          </div>

          {/* Scroll hint */}
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
              color: "var(--border)",
              animation: "bounce 2s infinite",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section
          id="projects"
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "80px 2rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "48px", borderBottom: "1px solid var(--border)", paddingBottom: "20px" }}>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "28px", fontWeight: 700, color: "var(--text)" }}>
              Projets
            </h2>
            <span className="mono" style={{ fontSize: "12px", color: "var(--muted)" }}>
              {projects.length} projets
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
              gap: "1px",
              background: "var(--border)",
            }}
          >
            {projects.map(project => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section
          id="about"
          style={{
            background: "var(--surface)",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div style={{ maxWidth: "900px", margin: "0 auto", padding: "80px 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}>
            {/* Bio */}
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--accent)", marginBottom: "20px", letterSpacing: "0.08em" }}>
                ABOUT.md
              </div>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "28px", fontWeight: 700, marginBottom: "20px" }}>
                À propos
              </h2>
              <div style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "15px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <p>
                  Développeur Full Stack avec 1 an d&apos;expérience professionnelle, fraîchement diplômé
                  d&apos;un BAC+3 CDA à l&apos;ENI de Rennes. En route vers un BAC+5 Expert Logiciel.
                </p>
                <p>
                  J&apos;aime construire des outils qui résolvent de vrais problèmes — de préférence sans
                  envoyer les données de mes utilisateurs chez un tiers. D&apos;où l&apos;obsession pour les
                  pipelines IA locaux.
                </p>
                <p>
                  Angular et Spring Boot sont mes outils du quotidien, Docker fait partie du décor,
                  et je suis rarement loin d&apos;un Ollama qui tourne en arrière-plan.
                </p>
              </div>
            </div>

            {/* Skills */}
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--accent)", marginBottom: "20px", letterSpacing: "0.08em" }}>
                SKILLS.json
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category}>
                    <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                      {category}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {items.map(skill => (
                        <span
                          key={skill}
                          style={{
                            fontSize: "12px",
                            padding: "3px 9px",
                            border: "1px solid var(--border)",
                            background: "var(--bg)",
                            color: "var(--text)",
                            fontFamily: "'JetBrains Mono', monospace",
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ padding: "40px 2rem", maxWidth: "900px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="mono" style={{ fontSize: "12px", color: "var(--border)" }}>
            © 2026 Sébastien Laloë
          </span>
          <div style={{ display: "flex", gap: "20px" }}>
            <a href="mailto:sebastien.laloe@example.com" style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted)", textDecoration: "none" }}>
              contact
            </a>
            <a href="/cv.pdf" style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted)", textDecoration: "none" }}>
              cv.pdf
            </a>
          </div>
        </footer>

        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(6px); }
          }
        `}</style>
      </main>
    </>
  );
}
