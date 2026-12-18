"use client";

import React from "react";
import { Trash2 } from "lucide-react";
import { ScanResult } from "../types/scan";

interface SecondaryPanelsProps {
  history: ScanResult[];
  onSelectHistory: (item: ScanResult) => void;
  onClearHistory: () => void;
}

export default function SecondaryPanels({
  history,
  onSelectHistory,
  onClearHistory,
}: SecondaryPanelsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recent Checks */}
      <section className="bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-zinc-900 text-sm sm:text-base">Recent Checks</h3>
            <p className="text-xs text-zinc-500">Stored privately in your browser only</p>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs font-medium text-zinc-500 hover:text-rose-600 flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-zinc-100 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="py-10 px-4 rounded-xl bg-zinc-50 border border-dashed border-zinc-200 text-center">
            <p className="text-xs sm:text-sm text-zinc-500">
              No checks yet. Verified messages and links will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-100 border border-zinc-200/80 rounded-xl overflow-hidden">
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectHistory(item)}
                className="w-full text-left p-3.5 bg-white hover:bg-zinc-50 transition flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                    {item.scan_type} • {item.timestamp}
                  </p>
                  <p className="text-sm text-zinc-800 truncate mt-0.5">{item.input_preview}</p>
                </div>
                <span
                  className={`shrink-0 text-xs font-semibold tabular-nums px-2.5 py-1 rounded-md ${
                    item.risk_level === "High Risk"
                      ? "bg-rose-50 text-rose-700"
                      : item.risk_level === "Medium Risk"
                      ? "bg-amber-50 text-amber-800"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {item.risk_score}/100
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Everyday Safety Guidelines */}
      <section className="bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90">
        <div className="mb-4">
          <h3 className="font-semibold text-zinc-900 text-sm sm:text-base">
            Everyday Safety Guidelines
          </h3>
          <p className="text-xs text-zinc-500">Three quick habits to avoid common online scams</p>
        </div>

        <div className="divide-y divide-zinc-100">
          <div className="py-3 first:pt-0">
            <p className="text-sm font-medium text-zinc-900">1. Never share OTPs or PINs</p>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
              Banks and government offices never ask for your one-time password over SMS, WhatsApp,
              or phone calls.
            </p>
          </div>
          <div className="py-3">
            <p className="text-sm font-medium text-zinc-900">2. Pause on urgent threats</p>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
              Messages claiming &ldquo;Your account will be blocked in 24 hours&rdquo; are designed
              to make you panic before checking.
            </p>
          </div>
          <div className="py-3 last:pb-0">
            <p className="text-sm font-medium text-zinc-900">3. Inspect website endings</p>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
              Fake links often end with <code className="text-rose-600 font-medium">.xyz</code> or{" "}
              <code className="text-rose-600 font-medium">.top</code> instead of official{" "}
              <code className="text-emerald-700 font-medium">.lk</code> or{" "}
              <code className="text-emerald-700 font-medium">.com</code> domains.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}