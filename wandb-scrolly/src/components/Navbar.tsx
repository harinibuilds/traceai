"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-[#040407]/90 backdrop-blur-xl border-white/10 shadow-lg"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-wandb-gold flex items-center justify-center text-black font-bold font-mono text-xl group-hover:scale-105 transition-transform" style={{ boxShadow: isScrolled ? 'none' : '0 0 15px rgba(255, 190, 0, 0.5)'}}>
            W
          </div>
          <span className="font-serif text-xl font-semibold tracking-tight text-white hidden sm:block">
            Weights & Biases
          </span>
        </Link>
        
        <div className="flex items-center gap-6 font-mono text-sm">
          <Link href="/dashboard" className="text-white/70 hover:text-white transition-colors">Dashboard</Link>
          <Link href="#" className="text-white/70 hover:text-white transition-colors">Docs</Link>
          <Link href="#" className="text-white/70 hover:text-white transition-colors">Pricing</Link>
        </div>

        <div>
          <Link 
            href="/signin" 
            className="px-5 py-2 font-mono text-sm bg-white text-black font-semibold rounded hover:bg-white/90 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}
