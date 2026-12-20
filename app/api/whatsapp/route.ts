import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const number = (process.env.WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

  if (!number) {
    return NextResponse.json(
      { error: "WhatsApp is not configured for this site." },
      { status: 503 },
    );
  }

  const text = new URL(request.url).searchParams.get("text");
  const target = new URL(`https://wa.me/${number}`);
  if (text) target.searchParams.set("text", text);

  return NextResponse.redirect(target);
}
