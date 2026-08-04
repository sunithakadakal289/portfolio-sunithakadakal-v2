import { NextRequest, NextResponse } from "next/server";
import { answerQuestion } from "@/lib/chatbot";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message : "";

    if (!message || message.length > 500) {
      return NextResponse.json(
        { reply: "Ask me something about skills, experience, projects, education, or contact info!" },
        { status: 200 }
      );
    }

    const reply = answerQuestion(message);
    return NextResponse.json({ reply }, { status: 200 });
  } catch {
    return NextResponse.json(
      { reply: "Something went wrong on my end — try asking again." },
      { status: 200 }
    );
  }
}
