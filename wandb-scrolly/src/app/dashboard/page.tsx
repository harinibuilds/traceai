"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  FlaskConical,
  Bot,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  Bell,
  Plus,
  X,
  Zap,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

/* ══════════════════════════════════════════════════
   ANIMATED COUNTER HOOK
   ══════════════════════════════════════════════════ */
function useAnimatedNumber(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  const ref = useRef<number>(0);

  useEffect(() => {
    const start = ref.current;
    const diff = target - start;
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.round(start + diff * eased);
      setValue(current);
      if (progress < 1) requestAnimationFrame(tick);
      else ref.current = target;
    }

    requestAnimationFrame(tick);
  }, [target, duration]);

  return value;
}

/* ══════════════════════════════════════════════════
   MOCK DATA
   ══════════════════════════════════════════════════ */
const PERFORMANCE_DATA = [
  { day: "Mon", value: 88 },
  { day: "Tue", value: 92 },
  { day: "Wed", value: 87 },
  { day: "Thu", value: 95 },
  { day: "Fri", value: 91 },
  { day: "Sat", value: 96 },
  { day: "Sun", value: 94 },
];

const INITIAL_RECENT_RUNS = [
  { id: "RUN-2847", model: "GPT-4o-mini", status: "success", latency: "1.2s", time: "2 min ago" },
  { id: "RUN-2846", model: "Claude-3.5", status: "success", latency: "0.8s", time: "5 min ago" },
  { id: "RUN-2845", model: "Gemini-Pro", status: "failed", latency: "—", time: "8 min ago" },
  { id: "RUN-2844", model: "GPT-4o", status: "success", latency: "2.1s", time: "12 min ago" },
  { id: "RUN-2843", model: "Mistral-7B", status: "success", latency: "0.4s", time: "15 min ago" },
];

const ACTIVITY_FEED = [
  { type: "success", msg: "Run #2847 succeeded — GPT-4o-mini", time: "2 min ago" },
  { type: "success", msg: "Run #2846 succeeded — Claude-3.5", time: "5 min ago" },
  { type: "error", msg: "Run #2845 failed — Gemini-Pro timeout", time: "8 min ago" },
  { type: "info", msg: "New experiment 'Eval-v3' created", time: "10 min ago" },
  { type: "success", msg: "Run #2844 succeeded — GPT-4o", time: "12 min ago" },
  { type: "success", msg: "Run #2843 succeeded — Mistral-7B", time: "15 min ago" },
  { type: "warning", msg: "Agent B latency spike detected (3.4s)", time: "18 min ago" },
  { type: "error", msg: "Run #2842 failed — Claude-3.5 rate limit", time: "22 min ago" },
  { type: "info", msg: "Model checkpoint saved (v1.4)", time: "25 min ago" },
  { type: "success", msg: "Run #2841 succeeded — GPT-4o-mini", time: "30 min ago" },
];

/* ══════════════════════════════════════════════════
   METRIC CARD
   ══════════════════════════════════════════════════ */
function MetricCard({
  title,
  value,
  icon: Icon,
  trend,
  trendDir,
  alert,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  trend?: string;
  trendDir?: "up" | "down";
  alert?: boolean;
}) {
  const animatedValue = useAnimatedNumber(value);

  return (
    <div
      className={`relative group rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 ${
        alert ? "hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]" : "hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]"
      }`}
      style={{
        background: "rgba(17,17,17,0.8)",
        backdropFilter: "blur(12px)",
        borderColor: alert ? "rgba(239,68,68,0.3)" : "rgba(99,102,241,0.15)",
      }}
    >
      {/* Glowing border effect on hover */}
      <div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
          alert ? "shadow-[inset_0_0_20px_rgba(239,68,68,0.08)]" : "shadow-[inset_0_0_20px_rgba(99,102,241,0.08)]"
        }`}
      />

      <div className="flex items-start justify-between mb-4">
        <div
          className={`p-3 rounded-xl ${
            alert ? "bg-red-500/10 text-red-400" : "bg-indigo-500/10 text-indigo-400"
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-xs font-mono px-2 py-1 rounded-full ${
              trendDir === "up"
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {trendDir === "up" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-white font-mono mb-1">
        {title === "Success Rate" ? `${animatedValue}%` : animatedValue.toLocaleString()}
      </div>
      <div className="text-sm text-white/40 font-mono">{title}</div>

      {/* Pulse dot for alerts */}
      {alert && value > 0 && (
        <div className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════
   PERFORMANCE LINE CHART (SVG)
   ══════════════════════════════════════════════════ */
function PerformanceChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const width = 700;
  const height = 260;
  const padX = 50;
  const padY = 30;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;

  const minVal = Math.min(...PERFORMANCE_DATA.map((d) => d.value)) - 5;
  const maxVal = Math.max(...PERFORMANCE_DATA.map((d) => d.value)) + 5;

  const pts = PERFORMANCE_DATA.map((d, i) => ({
    x: padX + (i / (PERFORMANCE_DATA.length - 1)) * chartW,
    y: padY + chartH - ((d.value - minVal) / (maxVal - minVal)) * chartH,
    ...d,
  }));

  // Smooth curve using cubic bezier
  const pathD = pts
    .map((p, i) => {
      if (i === 0) return `M${p.x},${p.y}`;
      const prev = pts[i - 1];
      const cpx1 = prev.x + (p.x - prev.x) * 0.4;
      const cpx2 = p.x - (p.x - prev.x) * 0.4;
      return `C${cpx1},${prev.y} ${cpx2},${p.y} ${p.x},${p.y}`;
    })
    .join(" ");

  // Gradient area
  const areaD = `${pathD} L${pts[pts.length - 1].x},${padY + chartH} L${pts[0].x},${padY + chartH} Z`;

  return (
    <div
      className="rounded-2xl border p-6 transition-all"
      style={{
        background: "rgba(17,17,17,0.8)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(99,102,241,0.15)",
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Performance Over Time</h3>
          <p className="text-xs text-white/30 font-mono mt-1">Last 7 days · Success rate %</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono text-emerald-400">+6.8%</span>
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(99,102,241)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(99,102,241)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Horizontal grid lines */}
        {[0, 1, 2, 3, 4].map((i) => {
          const y = padY + (i / 4) * chartH;
          const val = Math.round(maxVal - (i / 4) * (maxVal - minVal));
          return (
            <g key={i}>
              <line x1={padX} y1={y} x2={width - padX} y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <text x={padX - 10} y={y + 4} fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="monospace" textAnchor="end">
                {val}%
              </text>
            </g>
          );
        })}

        {/* X-axis labels */}
        {pts.map((p) => (
          <text key={p.day} x={p.x} y={height - 5} fill="rgba(255,255,255,0.25)" fontSize="11" fontFamily="monospace" textAnchor="middle">
            {p.day}
          </text>
        ))}

        {/* Area fill */}
        <path d={areaD} fill="url(#areaGrad)" />

        {/* Line */}
        <path d={pathD} fill="none" stroke="url(#lineGrad)" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow)">
          <animate attributeName="stroke-dashoffset" from="1000" to="0" dur="1.5s" fill="freeze" />
          <animate attributeName="stroke-dasharray" values="0 1000;1000 0" dur="1.5s" fill="freeze" />
        </path>

        {/* Interactive dots */}
        {pts.map((p, i) => (
          <g
            key={i}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{ cursor: "pointer" }}
          >
            <circle cx={p.x} cy={p.y} r="16" fill="transparent" />
            <circle
              cx={p.x}
              cy={p.y}
              r={hoveredIdx === i ? 6 : 4}
              fill={hoveredIdx === i ? "#6366f1" : "#818cf8"}
              stroke="#000"
              strokeWidth="2"
              className="transition-all duration-200"
            />
            {hoveredIdx === i && (
              <>
                <circle cx={p.x} cy={p.y} r="12" fill="none" stroke="#6366f1" strokeWidth="1" opacity="0.4" />
                <rect x={p.x - 32} y={p.y - 36} width="64" height="24" rx="6" fill="rgba(99,102,241,0.9)" />
                <text x={p.x} y={p.y - 20} fill="white" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  {p.value}%
                </text>
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   RECENT RUNS TABLE
   ══════════════════════════════════════════════════ */
export type Run = { id: string; model: string; status: string; latency: string; time: string };

function RecentRuns({ runs }: { runs: Run[] }) {
  const router = useRouter();
  
  return (
    <div
      className="rounded-2xl border p-6 flex flex-col"
      style={{
        background: "rgba(17,17,17,0.8)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(99,102,241,0.15)",
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-white">Recent Runs</h3>
        <span className="text-xs text-white/30 font-mono">{runs.length} runs</span>
      </div>
      <div className="overflow-auto flex-1 -mx-6 px-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[10px] text-white/30 uppercase tracking-widest font-mono border-b border-white/5">
              <th className="text-left py-2.5 pr-4">Run ID</th>
              <th className="text-left py-2.5 pr-4">Model</th>
              <th className="text-left py-2.5 pr-4">Status</th>
              <th className="text-right py-2.5 pr-4">Latency</th>
              <th className="text-right py-2.5">Time</th>
            </tr>
          </thead>
          <tbody>
            {runs.map((run) => (
              <tr 
                key={run.id} 
                onClick={() => router.push(`/dashboard/run/${run.id}`)}
                className="border-b border-white/[0.03] hover:bg-white/[0.05] transition-colors group cursor-pointer"
              >
                <td className="py-3 pr-4 font-mono text-white/70 group-hover:text-white transition-colors">{run.id}</td>
                <td className="py-3 pr-4 text-white/50">{run.model}</td>
                <td className="py-3 pr-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border ${
                      run.status === "success"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : run.status === "running"
                        ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                        : "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}
                  >
                    {run.status === "success" ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : run.status === "running" ? (
                      <Clock className="w-3 h-3 animate-spin-slow" />
                    ) : (
                      <XCircle className="w-3 h-3" />
                    )}
                    {run.status}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right font-mono text-white/40">{run.latency}</td>
                <td className="py-3 text-right font-mono text-white/25 text-xs">{run.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   ACTIVITY FEED
   ══════════════════════════════════════════════════ */
function ActivityFeed() {
  const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
    success: { icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    error: { icon: XCircle, color: "text-red-400", bg: "bg-red-500/10" },
    warning: { icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-500/10" },
    info: { icon: Zap, color: "text-indigo-400", bg: "bg-indigo-500/10" },
  };

  return (
    <div
      className="rounded-2xl border p-6 flex flex-col"
      style={{
        background: "rgba(17,17,17,0.8)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(99,102,241,0.15)",
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Bell className="w-4 h-4 text-indigo-400" />
          Activity Feed
        </h3>
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      </div>
      <div className="space-y-1 overflow-y-auto flex-1 max-h-[340px] pr-1 custom-scrollbar">
        {ACTIVITY_FEED.map((item, i) => {
          const cfg = typeConfig[item.type] || typeConfig.info;
          const Icon = cfg.icon;
          return (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.02] transition-colors group"
            >
              <div className={`p-1.5 rounded-lg ${cfg.bg} shrink-0 mt-0.5`}>
                <Icon className={`w-3.5 h-3.5 ${cfg.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white/60 group-hover:text-white/80 transition-colors leading-snug">
                  {item.msg}
                </p>
                <p className="text-[10px] text-white/20 font-mono mt-1">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   NEW RUN MODAL
   ══════════════════════════════════════════════════ */
function NewRunModal({ onClose, onLaunch }: { onClose: () => void; onLaunch: (runConfig: any) => void }) {
  const [model, setModel] = useState("GPT-4o");
  const [expectedTime, setExpectedTime] = useState("");
  const [agents, setAgents] = useState("");
  const [prompt, setPrompt] = useState("");

  const handleLaunch = () => {
    onLaunch({
      model,
      expectedTime,
      agents,
      prompt,
      status: "running",
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg rounded-2xl border p-8 animate-in"
        style={{
          background: "rgba(17,17,17,0.95)",
          backdropFilter: "blur(20px)",
          borderColor: "rgba(99,102,241,0.3)",
          boxShadow: "0 0 60px rgba(99,102,241,0.1), 0 25px 50px rgba(0,0,0,0.5)",
          animation: "modalIn 0.3s ease-out",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-bold text-white mb-2">New Experiment Run</h2>
        <p className="text-sm text-white/30 font-mono mb-8">Configure and launch a new evaluation run</p>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-2">
                Experiment Name
              </label>
              <input
                type="text"
                placeholder="e.g. eval-gpt4-v3"
                className="w-full p-3 rounded-xl text-sm outline-none text-white placeholder:text-white/20 transition-all focus:ring-2 focus:ring-indigo-500/30"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              />
            </div>
            <div>
              <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-2">
                Model
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full p-3 rounded-xl text-sm outline-none text-white transition-all appearance-none focus:ring-2 focus:ring-indigo-500/30"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <option value="gpt4o">GPT-4o</option>
                <option value="gpt4o-mini">GPT-4o-mini</option>
                <option value="claude35">Claude-3.5</option>
                <option value="gemini">Gemini-Pro</option>
                <option value="mistral">Mistral-7B</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-2">
                Agents Used
              </label>
              <input
                type="text"
                value={agents}
                onChange={(e) => setAgents(e.target.value)}
                placeholder="e.g. Researcher, Writer"
                className="w-full p-3 rounded-xl text-sm outline-none text-white placeholder:text-white/20 transition-all focus:ring-2 focus:ring-indigo-500/30"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              />
            </div>
            <div>
              <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-2">
                Expected Time
              </label>
              <input
                type="text"
                value={expectedTime}
                onChange={(e) => setExpectedTime(e.target.value)}
                placeholder="e.g. 5m"
                className="w-full p-3 rounded-xl text-sm outline-none text-white placeholder:text-white/20 transition-all focus:ring-2 focus:ring-indigo-500/30"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-2">
              Prompt Used
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter system prompt for evaluation..."
              rows={3}
              className="w-full p-3 rounded-xl text-sm outline-none text-white placeholder:text-white/20 transition-all focus:ring-2 focus:ring-indigo-500/30 custom-scrollbar"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", resize: "none" }}
            />
          </div>

          <button
            onClick={handleLaunch}
            className="w-full p-4 rounded-xl text-sm font-bold text-white transition-all hover:scale-[1.02] mt-2"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: "0 0 25px rgba(99,102,241,0.3)",
            }}
          >
            🚀 Launch Run
          </button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   MAIN DASHBOARD PAGE
   ══════════════════════════════════════════════════ */
export default function DashboardPage() {
  const [showModal, setShowModal] = useState(false);
  const [recentRuns, setRecentRuns] = useState<Run[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/runs")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRecentRuns(data);
        }
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleLaunchRun = async (newRunConfig: any) => {
    try {
      const res = await fetch("/api/runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRunConfig),
      });
      if (res.ok) {
        const createdRun = await res.json();
        setRecentRuns((prev) => [createdRun, ...prev].slice(0, 5));
        setShowModal(false);
      }
    } catch (err) {
      console.error(err);
    }
  };


  return (
    <>
      <style jsx global>{`
        @keyframes modalIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.15);
        }
      `}</style>

      <main className="min-h-screen bg-black text-white pt-20 pb-12">
        {/* ─── Top Bar ─── */}
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-sm text-white/30 font-mono mt-1">AI Experiment Tracking & Agent Evaluation</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: "0 0 20px rgba(99,102,241,0.25)",
            }}
          >
            <Plus className="w-4 h-4" />
            New Run
          </button>
        </div>

        {/* ─── Metrics Cards ─── */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard title="Total Experiments" value={1284} icon={FlaskConical} trend="12%" trendDir="up" />
          <MetricCard title="Active Agents" value={7} icon={Bot} trend="2" trendDir="up" />
          <MetricCard title="Success Rate" value={92} icon={TrendingUp} trend="3.2%" trendDir="up" />
          <MetricCard title="Alerts" value={3} icon={AlertTriangle} trend="15%" trendDir="down" alert />
        </div>

        {/* ─── Performance Chart ─── */}
        <div className="max-w-7xl mx-auto px-6 mb-8">
          <PerformanceChart />
        </div>

        {/* ─── Bottom: Recent Runs + Activity Feed ─── */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <RecentRuns runs={recentRuns} />
          </div>
          <div className="lg:col-span-2">
            <ActivityFeed />
          </div>
        </div>
      </main>

      {/* ─── New Run Modal ─── */}
      {showModal && <NewRunModal onClose={() => setShowModal(false)} onLaunch={handleLaunchRun} />}
    </>
  );
}
