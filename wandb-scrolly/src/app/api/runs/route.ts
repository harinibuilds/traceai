import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "runs.json");

// Helper to get runs
function getRuns() {
  if (!fs.existsSync(dbPath)) {
    // Seed with initial runs
    const initialRuns = [
      { id: "RUN-2847", model: "GPT-4o-mini", status: "success", latency: "1.2s", time: "2 min ago", config: { prompt: "Extract three financial risks." } },
      { id: "RUN-2846", model: "Claude-3.5", status: "success", latency: "0.8s", time: "5 min ago", config: {} },
    ];
    fs.writeFileSync(dbPath, JSON.stringify(initialRuns, null, 2));
    return initialRuns;
  }
  return JSON.parse(fs.readFileSync(dbPath, "utf-8"));
}

export async function GET() {
  try {
    const runs = getRuns();
    return NextResponse.json(runs);
  } catch (error) {
    console.error("GET runs error:", error);
    return NextResponse.json({ error: "Failed to fetch runs" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const runs = getRuns();

    const newRun = {
      id: `RUN-${Math.floor(Math.random() * 9000) + 1000}`,
      model: data.model || "Unknown",
      status: data.status || "running",
      latency: data.expectedTime || "—",
      time: "Just now",
      config: {
        model: data.model,
        agents: data.agents,
        expectedTime: data.expectedTime,
        prompt: data.prompt,
      },
    };

    runs.unshift(newRun);
    
    // Write back to file, keep only latest 50 for performance
    fs.writeFileSync(dbPath, JSON.stringify(runs.slice(0, 50), null, 2));

    return NextResponse.json(newRun);
  } catch (error) {
    console.error("POST run error:", error);
    return NextResponse.json({ error: "Failed to create run" }, { status: 500 });
  }
}
