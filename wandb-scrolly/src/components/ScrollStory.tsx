"use client";

import { useRef } from "react";
import { useScroll, motion, useTransform, useSpring, MotionValue } from "framer-motion";
import { CanvasSequence } from "./CanvasSequence";
import { ArrowUpRight, Activity, TerminalSquare, GitBranch, Layers } from "lucide-react";

export function ScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-background">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        
        {/* Canvas background sequence — DO NOT TOUCH */}
        <CanvasSequence
          progress={smoothProgress}
          frameCount={240}
          imagePathPrefix="/scrolly_images/ezgif-frame-"
          imageExt="jpg"
        />

        {/* UI OVERLAYS */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <Beat1Hero progress={smoothProgress} />
          <Beat2ThePain progress={smoothProgress} />
          <Beat3Intervention progress={smoothProgress} />
          <Beat4FloatingCards progress={smoothProgress} />
          <Beat5Reassembly progress={smoothProgress} />
          <Beat6CTA progress={smoothProgress} />
        </div>
        
      </div>
    </div>
  );
}

// ----------------------------------------------------
// SCROLL BEATS 
// ----------------------------------------------------

/**
 * BEAT 1: HERO (0 to 0.15)
 * "You have 47 runs. You don't know which one worked."
 */
function Beat1Hero({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0, 0.1, 0.15], [1, 1, 0]);
  const y = useTransform(progress, [0, 0.15], [0, -50]);
  const blur = useTransform(progress, [0.1, 0.15], ["blur(0px)", "blur(10px)"]);

  return (
    <motion.div
      style={{ opacity, y, filter: blur }}
      className="absolute top-1/4 left-8 md:left-24 max-w-2xl px-4"
    >
      <h2 className="font-sans text-5xl md:text-7xl text-white mb-6 drop-shadow-xl tracking-tight leading-tight font-bold">
        You have 45 runs.<br />
        <span className="font-sans italic text-white/80 text-2xl md:text-3xl font-medium tracking-tight mt-2 block">You don&apos;t know which one worked.</span>
      </h2>
      <div className="flex items-center gap-3 font-mono text-[#00e5a0] text-sm md:text-base p-3 bg-[#00e5a0]/5 border border-[#00e5a0]/20 rounded inline-flex backdrop-blur-sm shadow-[0_0_15px_rgba(0,229,160,0.1)]">
        <Activity className="w-5 h-5 animate-pulse" />
        <span>[ SYSTEM_WARNING: EXPERIMENT_STATE_FRAGMENTED ]</span>
      </div>
    </motion.div>
  );
}

/**
 * BEAT 2: THE PAIN (0.15 to 0.3)
 */
function Beat2ThePain({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.15, 0.2, 0.28, 0.32], [0, 1, 1, 0]);
  const y = useTransform(progress, [0.15, 0.32], [50, -50]);
  const scale = useTransform(progress, [0.15, 0.25], [1.1, 1]);

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="absolute top-1/3 right-8 md:right-24 max-w-xl text-right rounded-2xl overflow-hidden"
    >
      <div
        className="p-8 rounded-2xl"
        style={{
          background: "rgba(17,20,24,0.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(0,229,160,0.15)",
        }}
      >
        <h2 className="font-sans text-4xl md:text-5xl text-white mb-4 leading-snug font-bold">
          Every team has this problem.<br />
          <span className="text-white/70 font-medium">No one talks about it.</span>
        </h2>
        <p className="font-mono text-white/50 text-sm border-r-2 border-[#00e5a0]/30 pr-4">
          `loss: 0.84` -&gt; `NaN` in epoch 40<br/>
          overriding `config_v3_final_final.yml`...
        </p>
      </div>

      {/* Scattered floating data particles */}
      <motion.div 
        className="absolute -top-20 -left-40 font-mono text-xs text-white/20"
        style={{ y: useTransform(progress, [0.15, 0.3], [0, -100]), x: useTransform(progress, [0.15, 0.3], [0, 50]) }}
      >
        &#123; &quot;learning_rate&quot;: 3e-4, &quot;batch_size&quot;: 128 &#125;
      </motion.div>
      <motion.div 
        className="absolute -bottom-10 -left-60 font-mono text-xs text-white/30"
        style={{ y: useTransform(progress, [0.15, 0.3], [0, 150]), x: useTransform(progress, [0.15, 0.3], [0, -80]) }}
      >
        OOM: CUDA out of memory
      </motion.div>
    </motion.div>
  );
}

/**
 * BEAT 3: INTERVENTION (0.3 to 0.45)
 */
function Beat3Intervention({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.32, 0.38, 0.44, 0.48], [0, 1, 1, 0]);
  const scale = useTransform(progress, [0.32, 0.4], [0.9, 1]);
  const lineWidth = useTransform(progress, [0.35, 0.42], ["0%", "100%"]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-4"
    >
      <div className="relative mb-6 pb-6">
        <h2 className="font-sans text-4xl md:text-6xl text-[#FFBE00] font-bold drop-shadow-[0_0_20px_rgba(255,190,0,0.5)]">
          Weights & Biases brings order to the experiment.
        </h2>
        <motion.div 
          style={{ width: lineWidth }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-[#FFBE00] to-transparent shadow-[0_0_10px_#FFBE00]" 
        />
      </div>
    </motion.div>
  );
}

/**
 * BEAT 4: FLOATING FEATURE CARDS (0.45 to 0.65)
 * 4 glassmorphism cards anchored around the robot:
 * Run Tracker (top-left), Model Versioning (bottom-left),
 * Metric Visualizer (top-right), Agent Evaluator (bottom-right)
 */
function Beat4FloatingCards({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.48, 0.52, 0.62, 0.68], [0, 1, 1, 0]);

  const leftX = useTransform(progress, [0.48, 0.55], [-120, 0]);
  const rightX = useTransform(progress, [0.48, 0.55], [120, 0]);
  const topY = useTransform(progress, [0.48, 0.55], [-60, 0]);
  const bottomY = useTransform(progress, [0.48, 0.55], [60, 0]);

  const cardData = [
    {
      title: "Run Tracker",
      desc: "Log hyperparameters, metrics, and terminal outputs instantly.",
      icon: Activity,
      position: "top-[15%] left-[5%] md:left-[8%]",
      x: leftX,
      y: topY,
    },
    {
      title: "Model Versioning",
      desc: "Trace lineage from training dataset to production model artifact.",
      icon: GitBranch,
      position: "bottom-[15%] left-[5%] md:left-[8%]",
      x: leftX,
      y: bottomY,
    },
    {
      title: "Metric Visualizer",
      desc: "Overlay loss curves and compute efficiency across 1000s of runs.",
      icon: Layers,
      position: "top-[15%] right-[5%] md:right-[8%]",
      x: rightX,
      y: topY,
    },
    {
      title: "Agent Evaluator",
      desc: "Debug LLM chains, prompt versions, and agent reasoning traces.",
      icon: TerminalSquare,
      position: "bottom-[15%] right-[5%] md:right-[8%]",
      x: rightX,
      y: bottomY,
    },
  ];

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0"
    >
      {cardData.map((card) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            style={{ x: card.x, y: card.y }}
            className={`absolute ${card.position} pointer-events-auto group w-64 md:w-72`}
          >
            <div
              className="p-6 rounded-xl border transition-all duration-300 hover:scale-[1.03]"
              style={{
                background: "rgba(22,27,34,0.85)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                border: "1px solid rgba(0,229,160,0.2)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              <div
                className="inline-flex p-2 rounded border mb-3 group-hover:scale-110 transition-transform"
                style={{
                  background: "rgba(0,229,160,0.1)",
                  borderColor: "rgba(0,229,160,0.3)",
                }}
              >
                <Icon className="w-5 h-5 text-[#00e5a0]" />
              </div>
              <h3 className="font-mono text-[#00e5a0] text-lg mb-2">{card.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{card.desc}</p>

              {/* Decorative scanline */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-xl">
                <div className="w-full h-1 bg-[#00e5a0]/20 opacity-0 group-hover:opacity-100 group-hover:animate-[scan_2s_ease-in-out_infinite]" />
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Center focus indicator */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-center opacity-30">
        <div className="w-px h-24 bg-white/50 mx-auto mb-4" />
        <span className="tracking-[0.2em] text-xs text-white/50">[ SYSTEM ARCHITECTURE ]</span>
      </div>
    </motion.div>
  );
}

/**
 * BEAT 5: REASSEMBLY (0.65 to 0.8)
 */
function Beat5Reassembly({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const scale = useTransform(progress, [0.65, 0.75], [1.2, 1]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center"
    >
      <div
        className="p-12 rounded-2xl max-w-4xl mx-auto border"
        style={{
          background: "rgba(17,20,24,0.85)",
          backdropFilter: "blur(16px)",
          borderColor: "rgba(0,229,160,0.2)",
          boxShadow: "0 0 80px rgba(0,229,160,0.1)",
        }}
      >
        <h2 className="font-sans text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
          Every run. <span className="text-[#00e5a0] drop-shadow-[0_0_15px_rgba(0,229,160,0.5)]">Every model.</span> Every agent.<br/>
          Tracked.
        </h2>
        
        <div className="grid grid-cols-3 gap-8 mt-12 w-full max-w-2xl mx-auto font-mono text-sm border-t border-white/10 pt-8">
          <div className="text-left">
            <div className="text-white/40 mb-1 text-xs">GLOBAL ACCURACY</div>
            <div className="text-2xl text-[#00e5a0] font-medium animate-pulse">98.4% ↑</div>
          </div>
          <div className="text-left border-l border-white/10 pl-8">
            <div className="text-white/40 mb-1 text-xs">EPOCH LOSS</div>
            <div className="text-2xl text-white font-medium">0.024 ↓</div>
          </div>
          <div className="text-left border-l border-white/10 pl-8">
            <div className="text-white/40 mb-1 text-xs">RUN STATE</div>
            <div className="text-2xl text-[#FFBE00] font-medium">Synced</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * BEAT 6: CTA (0.8 to 1.0)
 */
function Beat6CTA({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.8, 0.85], [0, 1]);
  const y = useTransform(progress, [0.8, 0.9], [50, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(4,4,7,0.8)", backdropFilter: "blur(8px)" }}
      />
      <div className="text-center max-w-3xl px-6 relative z-10">
        <h2 className="font-sans text-5xl md:text-7xl mb-8 leading-tight text-white font-bold">
          The MLOps layer your team is missing.
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
          <a
            href="/signin"
            className="px-8 py-4 text-black font-semibold rounded font-mono uppercase tracking-wider transition-all flex items-center gap-2 group hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #00e5a0, #00c48c)",
              boxShadow: "0 0 30px rgba(0,229,160,0.4)",
            }}
          >
            Get Started Free
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
          <button className="px-8 py-4 bg-transparent border border-white/20 hover:border-white/50 hover:bg-white/5 text-white font-semibold rounded font-mono uppercase tracking-wider transition-colors">
            Book a Demo
          </button>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 w-full flex flex-col items-center">
          <div className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase mb-6 italic">
            Start tracking in seconds
          </div>
          <div className="flex items-center gap-3 px-6 py-3 rounded-full border font-mono text-sm text-white/60 group hover:border-[#00e5a0]/30 transition-colors" style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }}>
            <span className="text-[#00e5a0] text-xs">$</span>
            pip install wandb && wandb login
            <div className="w-4 h-4 rounded-sm border border-white/20 flex items-center justify-center text-[8px] ml-2 group-hover:bg-white/5 transition-colors">
              ⌘C
            </div>
          </div>
        </div>
        
        <p className="mt-20 font-mono text-xs text-white/30">
          Join over 1,000,000 ML practitioners building better AI.
        </p>
      </div>
    </motion.div>
  );
}
