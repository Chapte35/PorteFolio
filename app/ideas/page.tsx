"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ideas } from "@/lib/ideas";
import Navbar from "@/components/Navbar";

export default function IdeasPage() {
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [voted, setVoted] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Charger les votes depuis l'API
    fetch("/api/votes")
      .then(r => r.json())
      .then(setVotes);

    // Charger les votes déjà donnés depuis localStorage
    const stored = localStorage.getItem("sl-voted-ideas");
    if (stored) setVoted(JSON.parse(stored));
  }, []);

  const handleVote = async (id: string) => {
    if (voted[id] || loading[id]) return;

    setLoading(prev => ({ ...prev, [id]: true }));

    try {
      const res = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();

      setVotes(prev => ({ ...prev, [id]: data.votes }));

      const newVoted = { ...voted, [id]: true };
      setVoted(newVoted);
      localStorage.setItem("sl-voted-ideas", JSON.stringify(newVoted));
    } finally {
      setLoading(prev => ({ ...prev, [id]: false }));
    }
  };

  const sortedIdeas = [...ideas].sort(
    (a, b) => (votes[b.id] || 0) - (votes[a.id] || 0)
  );

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: "720px", margin: "0 auto", padding: "100px 2rem 80px" }}>
        {/* Header */}
        <div style={{ marginBottom: "60px" }}>
          <Link
            href="/"
            style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--muted)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "32px" }}
          >
            ← retour
          </Link>
          <div
            style={{
              display: "inline-block",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              color: "var(--accent)",
              border: "1px solid var(--accent)",
              padding: "3px 10px",
              marginBottom: "16px",
              letterSpacing: "0.08em",
            }}
          >
            IDEAS.md
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: "var(--text)", marginBottom: "12px" }}>
            Projets & idées
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "15px" }}>
            Ce qui traîne dans ma tête. Vote pour ce qui t&apos;intéresse — ça m&apos;aide à prioriser.
          </p>
        </div>

        {/* Liste */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--border)" }}>
          {sortedIdeas.map((idea, i) => {
            const voteCount = votes[idea.id] || 0;
            const hasVoted = voted[idea.id];
            const isLoading = loading[idea.id];

            return (
              <div
                key={idea.id}
                style={{
                  background: "var(--bg)",
                  padding: "24px",
                  display: "flex",
                  gap: "20px",
                  alignItems: "flex-start",
                }}
              >
                {/* Rank */}
                <span
                  className="mono"
                  style={{ fontSize: "11px", color: "var(--border)", minWidth: "20px", paddingTop: "3px" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: 600, color: "var(--text)", marginBottom: "8px" }}>
                    {idea.title}
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: 1.7, marginBottom: "14px" }}>
                    {idea.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {idea.tags.map(tag => (
                      <span
                        key={tag}
                        style={{
                          fontSize: "10px",
                          fontFamily: "'JetBrains Mono', monospace",
                          padding: "2px 7px",
                          border: "1px solid var(--border)",
                          color: "var(--muted)",
                          background: "var(--surface)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Vote button */}
                <button
                  onClick={() => handleVote(idea.id)}
                  disabled={hasVoted || isLoading}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "4px",
                    padding: "10px 14px",
                    border: hasVoted ? "1px solid var(--accent)" : "1px solid var(--border)",
                    background: hasVoted ? "#fdf6e8" : "var(--surface)",
                    color: hasVoted ? "var(--accent)" : "var(--muted)",
                    cursor: hasVoted ? "default" : "pointer",
                    transition: "all 0.2s",
                    minWidth: "56px",
                    flexShrink: 0,
                  }}
                  onMouseEnter={e => {
                    if (!hasVoted) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
                      (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
                    }
                  }}
                  onMouseLeave={e => {
                    if (!hasVoted) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                      (e.currentTarget as HTMLButtonElement).style.color = "var(--muted)";
                    }
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill={hasVoted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                    <path d="M12 19V5M5 12l7-7 7 7" />
                  </svg>
                  <span style={{ fontSize: "16px", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, lineHeight: 1 }}>
                    {isLoading ? "…" : voteCount}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <p style={{ textAlign: "center", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "var(--border)", marginTop: "48px" }}>
          1 vote / personne · les idées se réordonnent automatiquement
        </p>
      </main>
    </>
  );
}
