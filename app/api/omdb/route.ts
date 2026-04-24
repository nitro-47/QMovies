import { NextResponse } from "next/server";

const OMDB_API_KEY =
  process.env.OMDB_API_KEY || process.env.NEXT_PUBLIC_OMDB_API_KEY || "";
const OMDB_BASE_URL = "https://www.omdbapi.com";

export async function GET(req: Request) {
  if (!OMDB_API_KEY) {
    return NextResponse.json(
      { error: "Missing OMDb API key. Set OMDB_API_KEY in .env.local." },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(req.url);

  // Prevent callers from overriding the key.
  searchParams.delete("apikey");

  const upstreamParams = new URLSearchParams(searchParams);
  upstreamParams.set("apikey", OMDB_API_KEY);

  const upstreamUrl = `${OMDB_BASE_URL}/?${upstreamParams.toString()}`;

  const res = await fetch(upstreamUrl, {
    // Avoid caching stale movie metadata during dev.
    cache: "no-store",
  });

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    const text = await res.text();
    return NextResponse.json(
      { error: "Unexpected response from OMDb", details: text.slice(0, 500) },
      { status: 502 }
    );
  }

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

