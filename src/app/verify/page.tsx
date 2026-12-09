"use client";

import { useState, useEffect } from "react";
import { VerifyButton } from "./verify-button";

export default function Verify() {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const appId = localStorage.getItem("app");
    setId(appId);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black">
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full"></div>
        </div>

        <div className="mb-12 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="flex flex-col items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.1)]">
              <span className="text-black font-black text-3xl italic tracking-tighter">S</span>
            </div>
            <h2 className="text-xl font-bold tracking-[0.2em] opacity-80">SHURE CREATORS</h2>
          </div>
        </div>
        
        <div className="w-full max-w-[440px] p-10 bg-[#0a0a0a] rounded-[2.5rem] shadow-2xl border border-white/5 relative z-10 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-500 text-center">
          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/5 rounded-full mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-4">Final Verification</h1>
            <p className="text-neutral-500 text-sm leading-relaxed max-w-[300px] mx-auto">
              To complete your creator application, please verify your identity using Google.
            </p>
          </div>

          <div className="space-y-4">
            <VerifyButton />
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 space-y-4">
            <div className="flex items-center justify-center gap-4 text-[10px] text-neutral-600 uppercase tracking-widest font-bold">
              <span>Identity Verified</span>
              <span className="w-1 h-1 bg-neutral-800 rounded-full"></span>
              <span>Encrypted</span>
            </div>
          </div>
        </div>

        <footer className="mt-16 text-neutral-600 text-xs flex gap-8 relative z-10">
          <a href="/legal/terms" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="/legal/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
        </footer>
      </main>
    </div>
  );
}
