import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "runs.json");

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    if (!fs.existsSync(dbPath)) {
      return NextResponse.json({ error: "Run not found" }, { status: 404 });
    }

    const runs = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
    const run = runs.find((r: any) => r.id === params.id);

    if (!run) {
      return NextResponse.json({ error: "Run not found" }, { status: 404 });
    }

    // `time` string is already pre-calculated in POST for the list, 
    // but we'll attach `timeString` to match what `[id]/page.tsx` expects
    const timeStr = run.time || "Just now";

    return NextResponse.json({
      ...run,
      parsedConfig: run.config || {},
      timeString: timeStr,
    });
  } catch (error) {
    console.error("GET run details error:", error);
    return NextResponse.json({ error: "Failed to fetch run details" }, { status: 500 });
  }
}
