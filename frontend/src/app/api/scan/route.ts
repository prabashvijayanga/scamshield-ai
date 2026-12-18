import { NextRequest, NextResponse } from "next/server";
import { evaluateThreat } from "../../../lib/threatEngine";
import { ScanType } from "../../../types/scan";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const content = typeof body?.content === "string" ? body.content.trim() : "";
    const scanType: ScanType = ["message", "url", "email"].includes(body?.scan_type)
      ? body.scan_type
      : "message";

    if (!content) {
      return NextResponse.json({ error: "Content cannot be empty." }, { status: 400 });
    }

    const result = evaluateThreat(content, scanType);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}