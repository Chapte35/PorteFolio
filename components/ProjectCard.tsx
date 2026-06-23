import Link from "next/link";

interface Tech {
  label: string;
  color?: string;
}

interface ProjectCardProps {
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  techs: Tech[];
  status: "production" | "wip" | "concept";
  screenshotPlaceholder?: string;
  githubUrl?: string;
  demoUrl?: string;
}

const statusConfig = {
  production: { label: "Terminé", color: "#2d7a4f", bg: "#e8f5ee" },
  wip: { label: "En cours", color: "#8a5a00", bg: "#fef3d0" },
  concept: { label: "Concept", color: "#4a5568", bg: "#edf2f7" },
};

export default function ProjectCard({
  name,
  description,
  longDescription,
  techs,
  status,
  screenshotPlaceholder,
}: ProjectCardProps) {
  const s = statusConfig[status];

  return (
    <div
      style={{
        border: "1px solid var(--border)",
        background: "var(--bg)",
        overflow: "hidden",
        transition: "box-shadow 0.2s, transform 0.2s",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(11,10,9,0.08)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
      }}
    >
      {/* Terminal header — la signature */}
      <div
        style={{
          background: "#0c0b0a",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ color: "#e05252", fontSize: "10px" }}>█</span>
        <span style={{ color: "var(--accent)", fontSize: "10px" }}>■</span>
        <span style={{ color: "#6b6560", fontSize: "10px" }}>□</span>
        <span
          className="mono"
          style={{ marginLeft: "8px", fontSize: "12px", color: "#e7e4e3", letterSpacing: "0.05em" }}
        >
          {name.toLowerCase().replace(/\s/g, "-")}
          <span style={{ color: "var(--accent)" }}>/</span>
        </span>
        <div style={{ marginLeft: "auto" }}>
          <span
            style={{
              fontSize: "10px",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              color: s.color,
              background: s.bg,
              padding: "2px 8px",
              borderRadius: "2px",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {s.label}
          </span>
        </div>
      </div>

      {/* Screenshot placeholder */}
      <div
        style={{
          height: "200px",
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "8px",
          color: "var(--muted)",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>
          {screenshotPlaceholder || "screenshot à venir"}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: "24px" }}>
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "20px",
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: "8px",
          }}
        >
          {name}
        </h3>
        <p style={{ fontSize: "14px", color: "var(--muted)", marginBottom: "4px", fontWeight: 500 }}>
          {description}
        </p>
        <p style={{ fontSize: "14px", color: "var(--text)", lineHeight: 1.7, marginBottom: "20px" }}>
          {longDescription}
        </p>

        {/* Techs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {techs.map(t => (
            <span
              key={t.label}
              style={{
                fontSize: "11px",
                fontFamily: "'JetBrains Mono', monospace",
                padding: "3px 8px",
                border: "1px solid var(--border)",
                color: "var(--muted)",
                background: "var(--surface)",
                letterSpacing: "0.03em",
              }}
            >
              {t.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
