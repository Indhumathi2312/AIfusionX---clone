import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    await request.json();
  } catch {
    // Ignore malformed or empty payloads cleanly.
  }

  return NextResponse.json({ ok: true });
}
