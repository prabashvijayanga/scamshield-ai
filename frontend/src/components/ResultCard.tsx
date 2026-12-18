"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Check,
  Volume2,
  Square,
  Copy,
} from "lucide-react";
import { ScanResult } from "../types/scan";

interface ResultCardProps {
  result: ScanResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  const [speaking, setSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);

  const getTheme = (level: string) => {
    if (level === "High Risk") {
      return {
        banner: "bg-rose-600 text-white",
        cardBorder: "border-rose-200",
        barColor: "bg-rose-600",
        scoreText: "text-rose-700",
        icon: <ShieldAlert className="w-6 h-6 text-white shrink-0" />,
      };
    }
    if (level === "Medium Risk") {
      return {
        banner: "bg-amber-500 text-zinc-950",
        cardBorder: "border-amber-200",
        barColor: "bg-amber-500",
        scoreText: "text-amber-700",
        icon: <AlertTriangle className="w-6 h-6 text-zinc-950 shrink-0" />,
      };
    }
    return {
      banner: "bg-emerald-600 text-white",
      cardBorder: "border-emerald-200",
      barColor: "bg-emerald-600",
      scoreText: "text-emerald-700",
      icon: <ShieldCheck className="w-6 h-6 text-white shrink-0" />,
    };
  };

  const theme = getTheme(result.risk_level);

  const handleSpeak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const speechText = `${result.risk_level}. ${result.headline}. ${result.summary}. Recommended next steps: ${result.recommendations.join(". ")}`;
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyResult = async () => {
    const shareText = `ScamShield Safety Check: ${result.risk_level} (${result.risk_score}/100)\n${result.headline}\n\nWhat to do:\n- ${result.recommendations.join("\n- ")}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="scan-result-section"
      className={`bg-white rounded-2xl border-2 ${theme.cardBorder} shadow-[0_4px_16px_rgba(0,0,0,0.05)] overflow-hidden`}
    >
      {/* Clear Traffic-Light Verdict Banner */}
      <div className={`${theme.banner} px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3`}>
        <div className="flex items-center gap-3">
          {theme.icon}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider opacity-90 block">
              {result.risk_level} • Score {result.risk_score}/100
            </span>
            <h2 className="text-lg sm:text-xl font-bold leading-snug">{result.headline}</h2>
          </div>
        </div>

        {/* Accessibility & Share Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSpeak}
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 hover:bg-white/30 backdrop-blur-xs px-3 py-2 rounded-lg transition cursor-pointer"
          >
            {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{speaking ? "Stop" : "Listen"}</span>
          </button>
          <button
            type="button"
            onClick={handleCopyResult}
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 hover:bg-white/30 backdrop-blur-xs px-3 py-2 rounded-lg transition cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied" : "Copy Advice"}</span>
          </button>
        </div>
      </div>

      {/* Summary & Score Meter */}
      <div className="p-5 sm:p-6 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-xl">
          {result.summary}
        </p>

        <div className="w-full sm:w-48 bg-zinc-50 border border-zinc-200 rounded-xl p-3 shrink-0">
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-xs font-medium text-zinc-500">Threat Level</span>
            <span className={`text-base font-bold tabular-nums ${theme.scoreText}`}>
              {result.risk_score}/100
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

      {/* Two-Column Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200">
        <div className="p-5 sm:p-6 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Why This Was Flagged
          </h3>
          <ul className="space-y-2.5">
            {result.reasons.map((reason, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm sm:text-[15px] text-zinc-800 leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mt-2.5 shrink-0" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5 sm:p-6 space-y-3 bg-zinc-50/50">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            What You Should Do Next
          </h3>
          <ul className="space-y-2.5">
            {result.recommendations.map((rec, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm sm:text-[15px] text-zinc-900 font-medium leading-relaxed"
              >
                <Check className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}