import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    console.info("New contact submission", payload);

    return NextResponse.json(
      { ok: true, message: "Thanks for reaching out! We'll respond soon." },
      { status: 200 },
    );
  } catch (error) {
    console.error("[contact] submission failed", error);
    return NextResponse.json(
      { ok: false, message: "Unable to process your request right now." },
      { status: 400 },
    );
  }
}
