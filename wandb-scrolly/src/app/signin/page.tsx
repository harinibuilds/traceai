"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SignInPage() {
  const router = useRouter();

  const handleSignIn = () => {
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-[#040407] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient glow effects */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-[#00e5a0]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-[#00e5a0]/3 blur-[120px] rounded-full" />
      </div>

      {/* Back link */}
      <div className="absolute top-8 left-8 z-10">
        <Link
          href="/"
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
      </div>

      {/* Glassmorphism Card */}
      <div
        className="w-full max-w-md rounded-2xl p-8 border"
        style={{
          background: "rgba(17,20,24,0.9)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderColor: "rgba(0,229,160,0.2)",
          boxShadow: "0 0 60px rgba(0,229,160,0.05), 0 25px 50px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="inline-block w-12 h-12 rounded-lg mb-6 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #00e5a0, #00c48c)",
              boxShadow: "0 0 30px rgba(0,229,160,0.4)",
            }}
          >
            <span className="text-black font-bold font-mono text-xl">W</span>
          </div>
          <h1 className="font-sans text-3xl font-bold text-white mb-2">
            Welcome back.
          </h1>
          <p className="font-mono text-xs text-white/40 uppercase tracking-widest">
            Sign in to your MLOps workspace
          </p>
        </div>

        {/* Google OAuth */}
        <button
          className="w-full flex items-center justify-center gap-3 p-4 rounded-xl text-sm font-semibold transition-all border hover:scale-[1.02]"
          style={{
            background: "rgba(255,255,255,0.05)",
            borderColor: "rgba(255,255,255,0.1)",
            color: "#fff",
          }}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="relative py-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }} />
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 font-mono text-[10px] text-white/30 uppercase tracking-widest" style={{ background: "rgba(17,20,24,1)" }}>
              Or
            </span>
          </div>
        </div>

        {/* Email & Password */}
        <div className="space-y-4">
          <div>
            <label className="block font-mono text-[10px] text-white/40 uppercase tracking-widest mb-2 ml-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@company.com"
              className="w-full p-4 rounded-xl text-sm outline-none transition-all text-white placeholder:text-white/20"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] text-white/40 uppercase tracking-widest mb-2 ml-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-4 rounded-xl text-sm outline-none transition-all text-white placeholder:text-white/20"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
          </div>
          <button
            onClick={handleSignIn}
            className="w-full p-4 rounded-xl text-sm font-bold transition-all hover:scale-[1.02] text-black"
            style={{
              background: "linear-gradient(135deg, #00e5a0, #00c48c)",
              boxShadow: "0 0 20px rgba(0,229,160,0.3)",
            }}
          >
            Sign In
          </button>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center font-mono text-[10px] text-white/30 uppercase tracking-widest">
          New to Weights & Biases?{" "}
          <Link href="/signup" className="text-[#00e5a0] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
