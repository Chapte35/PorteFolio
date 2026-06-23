import { NextRequest, NextResponse } from "next/server";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

// Stockage fichier JSON local (remplacer par Vercel KV en prod)
const VOTES_FILE = join(process.cwd(), "votes.json");

function getVotes(): Record<string, number> {
  if (!existsSync(VOTES_FILE)) return {};
  try {
    return JSON.parse(readFileSync(VOTES_FILE, "utf-8"));
  } catch {
    return {};
  }
}

function saveVotes(votes: Record<string, number>) {
  writeFileSync(VOTES_FILE, JSON.stringify(votes, null, 2));
}

export async function GET() {
  const votes = getVotes();
  return NextResponse.json(votes);
}

export async function POST(req: NextRequest) {
  const { id } = await req.json();
  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "id requis" }, { status: 400 });
  }

  const votes = getVotes();
  votes[id] = (votes[id] || 0) + 1;
  saveVotes(votes);

  return NextResponse.json({ id, votes: votes[id] });
}
