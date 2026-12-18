"use client";

import React from "react";
import { ShieldCheck, ShieldAlert, AlertTriangle, Check } from "lucide-react";
import { ScanResult } from "../types/scan";

interface ResultCardProps {
  result: ScanResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  const getTheme = (level: string) => {
    if (level === "High Risk") {
      return {
        accentBorder: "border-l-4 border-l-rose-600",
        pill: "bg-rose-50 text-rose-700 border-rose-200",
        barColor: "bg-rose-600",
        icon: <ShieldAlert className="w-5 h-5 text-rose-600" />,
      };
    }
    if (level === "Medium Risk") {
      return {
        accentBorder: "border-l-4 border-l-amber-500",
        pill: "bg-amber-50 text-amber-800 border-amber-200",
        barColor: "bg-amber-500",
        icon: <AlertTriangle className="w-5 h-5 text-amber-600" />,
      };
    }
    return {
      accentBorder: "border-l-4 border-l-emerald-600",
      pill: "bg-emerald-50 text-emerald-700 border-emerald-200",
      barColor: "bg-emerald-600",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
    };
  };

  const theme = getTheme(result.risk_level);

  return (
    <section
      id="scan-result-section"
      className={`bg-white rounded-2xl border border-zinc-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden ${theme.accentBorder}`}
    >
      {/* Top Verdict Summary */}
      <div className="p-5 sm:p-6 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2.5">
            {theme.icon}
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${theme.pill}`}
            >
              {result.risk_level}
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-semibold text-zinc-900 leading-snug">
            {result.headline}
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">{result.summary}</p>
        </div>

        {/* Clean Horizontal Risk Score Meter */}
        <div className="w-full sm:w-48 bg-zinc-50 border border-zinc-200/80 rounded-xl p-3.5 shrink-0">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-xs font-medium text-zinc-500">Risk Score</span>
            <span className="text-lg font-bold tabular-nums text-zinc-900">
              {result.risk_score}
              <span className="text-xs font-normal text-zinc-400">/100</span>
            </span>
          </div>
          <div className="w-full h-2 bg-zinc-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${theme.barColor}`}
              style={{ width: `${result.risk_score}%` }}
            />
          </div>
        </div>
      </div>

      {/* Two-Column Forensic & Action Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80">
        {/* Left: Findings */}
        <div className="p-5 sm:p-6 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            What We Found
          </h3>
          <ul className="space-y-2.5">
            {result.reasons.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mt-2 shrink-0" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Recommended Actions */}
        <div className="p-5 sm:p-6 space-y-3 bg-zinc-50/40">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Recommended Next Steps
          </h3>
          <ul className="space-y-2.5">
            {result.recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-800 leading-relaxed">
                <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}