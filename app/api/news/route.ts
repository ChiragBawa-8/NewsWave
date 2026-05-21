import { NextResponse } from "next/server";
import { fetchLatestNews, NewsApiCallError } from "@/lib/news-api";
import { MAX_FILTER_SELECTIONS } from "@/types/news";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseList(value: string | null): string[] {
  if (!value) return [];
  return Array.from(
    new Set(
      value
        .split(",")
        .map((entry) => entry.trim().toLowerCase())
        .filter(Boolean)
    )
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const countries = parseList(searchParams.get("countries"));
  const categories = parseList(searchParams.get("categories"));
  const languages = parseList(searchParams.get("languages"));
  const sentiments = parseList(searchParams.get("sentiments"));
  const query = searchParams.get("q") || undefined;
  const page = searchParams.get("page") || undefined;

  for (const [name, list] of [
    ["countries", countries],
    ["categories", categories],
    ["languages", languages],
    ["sentiments", sentiments],
  ] as const) {
    if (list.length > MAX_FILTER_SELECTIONS) {
      return NextResponse.json(
        {
          error: `You can select at most ${MAX_FILTER_SELECTIONS} ${name}.`,
        },
        { status: 400 }
      );
    }
  }

  try {
    const result = await fetchLatestNews({
      countries,
      categories,
      languages,
      sentiments,
      query,
      page,
    });
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    if (error instanceof NewsApiCallError) {
      return NextResponse.json(
        {
          error: error.message,
          feature: error.feature,
        },
        { status: error.status >= 400 && error.status < 600 ? error.status : 502 }
      );
    }
    const message =
      error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
