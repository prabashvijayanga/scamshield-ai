"use client";

import React from "react";
import { Shield, Lock } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white">
            <Shield className="w-4 h-4 stroke-[2.25]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight text-zinc-900">
              ScamShield
            </span>
            <span className="text-xs text-zinc-400 hidden sm:inline">
              Message &amp; Link Verification
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 bg-white border border-zinc-200 px-3 py-1.5 rounded-full">
          <Lock className="w-3 h-3 text-emerald-600" />
          <span>Local-Only Privacy</span>
        </div>
      </div>
    </header>
  );
}