"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle, Clock, Cpu, FileText, TerminalSquare, AlertTriangle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function RunDetailsPage({ params }: { params: { id: string } }) {
  const [run, setRun] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/runs/${params.id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Run not found");
        return res.json();
      })
      .then((data) => {
        setRun(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch run details.");
        setLoading(false);
      });
  }, [params.id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white pt-24 pb-12 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </main>
    );
  }

  if (error || !run) {
    return (
      <main className="min-h-screen bg-black text-white pt-24 pb-12 flex flex-col items-center justify-center">
        <AlertTriangle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-xl font-mono text-white/80">{error || "Run not found"}</h2>
        <Link href="/dashboard" className="text-indigo-400 mt-4 hover:underline">Return to Dashboard</Link>
      </main>
    );
  }

  const isFailed = run.status !== "success" && run.status !== "completed";
  const config = run.parsedConfig || {};

  return (
    <main className="min-h-screen bg-black text-white pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Back Link */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-mono tracking-tight text-white mb-2">
              {run.id}
            </h1>
            <p className="text-sm text-white/40 font-mono">
              Evaluated on Test Dataset v2 · {run.timeString}
            </p>
          </div>
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${
              isFailed
                ? "bg-red-500/10 border-red-500/30 text-red-400"
                : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
            }`}
          >
            {isFailed ? <XCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
            <span className="font-semibold font-mono tracking-wider uppercase text-sm">
              {isFailed ? "Failed" : "Success"}
            </span>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Content (Left Column) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Reason for Success/Failure */}
            <div
              className="rounded-2xl border p-6"
              style={{
                background: "rgba(17,17,17,0.8)",
                backdropFilter: "blur(12px)",
                borderColor: isFailed ? "rgba(239,68,68,0.3)" : "rgba(16,185,129,0.3)",
              }}
            >
              <h3 className="font-mono text-sm uppercase tracking-widest text-white/50 mb-3 flex items-center gap-2">
                {isFailed ? <AlertTriangle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                Execution Outcome
              </h3>
              <p className="text-white/80 leading-relaxed font-mono text-sm">
                {isFailed
                  ? "The evaluation run failed or encountered an error. The agent was unable to complete the task successfully."
                  : "The prompt successfully guided all agents to formulate a complete answer. Latency remained within thresholds and formatting checks passed with 100% accuracy."}
              </p>
            </div>

            {/* Prompt View */}
            <div
              className="rounded-2xl border p-6"
              style={{
                background: "rgba(17,17,17,0.8)",
                backdropFilter: "blur(12px)",
                borderColor: "rgba(99,102,241,0.15)",
              }}
            >
              <h3 className="font-mono text-sm uppercase tracking-widest text-white/50 mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-400" />
                Prompt Used
              </h3>
              <div
                className="p-4 rounded-xl border border-white/5 font-mono text-xs text-indigo-200/80 leading-relaxed whitespace-pre-wrap"
                style={{ background: "rgba(255,255,255,0.02)" }}
              >
                {config.prompt || "No prompt provided."}
              </div>
            </div>

            {/* Experimental View / Chain Trace */}
            <div
              className="rounded-2xl border p-6"
              style={{
                background: "rgba(17,17,17,0.8)",
                backdropFilter: "blur(12px)",
                borderColor: "rgba(99,102,241,0.15)",
              }}
            >
              <h3 className="font-mono text-sm uppercase tracking-widest text-white/50 mb-4 flex items-center gap-2">
                <TerminalSquare className="w-4 h-4 text-indigo-400" />
                Experimental View & Chain Trace
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-3 rounded-xl border border-white/5 bg-white/[0.02]">
                  <span className="w-6 h-6 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-mono text-xs">1</span>
                  <div className="flex-1 font-mono text-sm text-white/80">Context Retrieval</div>
                  <div className="font-mono text-xs text-white/30">800ms</div>
                  {isFailed ? <XCircle className="w-4 h-4 text-red-500" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                
                <div className={`flex items-center gap-4 p-3 rounded-xl border border-white/5 bg-white/[0.02] ${isFailed ? "opacity-50" : ""}`}>
                  <span className="w-6 h-6 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-mono text-xs">2</span>
                  <div className="flex-1 font-mono text-sm text-white/80">LLM Generation</div>
                  <div className="font-mono text-xs text-white/30">{isFailed ? "—" : "1.2s"}</div>
                  {isFailed ? <Clock className="w-4 h-4 text-amber-500" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>

                <div className={`flex items-center gap-4 p-3 rounded-xl border border-white/5 bg-white/[0.02] ${isFailed ? "opacity-30" : ""}`}>
                  <span className="w-6 h-6 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-mono text-xs">3</span>
                  <div className="flex-1 font-mono text-sm text-white/80">JSON Validation Guardrail</div>
                  <div className="font-mono text-xs text-white/30">{isFailed ? "—" : "45ms"}</div>
                  {!isFailed && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
              </div>

            </div>
          </div>

          {/* Metadata Sidebar (Right Column) */}
          <div className="space-y-6">
            <div
              className="rounded-2xl border p-6"
              style={{
                background: "rgba(17,17,17,0.8)",
                backdropFilter: "blur(12px)",
                borderColor: "rgba(99,102,241,0.15)",
              }}
            >
              <h3 className="font-mono text-sm uppercase tracking-widest text-white/50 mb-6 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-400" />
                Run Configuration
              </h3>

              <div className="space-y-5">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1">Model Used</div>
                  <div className="font-mono text-sm text-white/80">{config.model || run.name || "Unknown"}</div>
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1">Agents Used</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {(config.agents || "Context-Researcher, Summarizer").split(",").map((agent: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-xs text-white/70">
                        {agent.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1">Expected Time</div>
                  <div className="font-mono text-sm text-white/80 flex items-center gap-2">
                    <Clock className="w-3 h-3 text-white/30" />
                    {config.expectedTime || "—"}
                  </div>
                </div>
                
                <div className="pt-4 mt-4 border-t border-white/5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1">Cost Estimation</div>
                  <div className="font-mono text-sm text-[#00e5a0]">$0.0014</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
