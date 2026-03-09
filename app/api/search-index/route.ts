import { NextResponse } from "next/server";
import { buildSearchIndex } from "@/lib/content";

export async function GET() {
  const index = buildSearchIndex();
  return NextResponse.json(index);
}

