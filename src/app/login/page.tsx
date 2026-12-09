"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Login() {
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
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full"></div>
        </div>

        <div className="mb-12 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="flex flex-col items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.1)]">
              <span className="text-black font-black text-3xl italic tracking-tighter">S</span>
            </div>
            <h2 className="text-xl font-bold tracking-[0.2em] opacity-80">SHURE CREATORS</h2>
          </div>
        </div>
        
        <div className="w-full max-w-[440px] p-10 bg-[#0a0a0a] rounded-[2.5rem] shadow-2xl border border-white/5 relative z-10 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-500">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold tracking-tight text-white mb-4">Welcome back</h1>
            <p className="text-neutral-500 text-sm leading-relaxed max-w-[280px] mx-auto">
              Sign in with your Google account to access the creator portal.
            </p>
          </div>

          <div className="space-y-4">
            <a
              href={"/api/oauth/start?app=" + (id || "new")}
              className="flex items-center justify-center gap-4 bg-white text-black hover:bg-neutral-200 py-4.5 px-6 rounded-2xl transition-all w-full font-bold text-base shadow-[0_4px_20px_rgba(255,255,255,0.1)] transform hover:-translate-y-1 active:translate-y-0"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </a>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 text-center space-y-4">
            <p className="text-neutral-500 text-sm">
              Don't have an account? <a href="/apply" className="text-white font-semibold hover:opacity-70 transition-opacity">Apply now</a>
            </p>
            <div className="flex items-center justify-center gap-4 text-[10px] text-neutral-600 uppercase tracking-widest font-bold">
              <span>Verified</span>
              <span className="w-1 h-1 bg-neutral-800 rounded-full"></span>
              <span>Secure</span>
              <span className="w-1 h-1 bg-neutral-800 rounded-full"></span>
              <span>OAuth 2.0</span>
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
