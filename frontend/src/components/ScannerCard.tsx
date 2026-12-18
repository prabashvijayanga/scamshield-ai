"use client";

import React from "react";
import {
  MessageSquare,
  Link2,
  Mail,
  Clipboard,
  X,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { SAMPLE_INPUTS, ScanType } from "../types/scan";

interface ScannerCardProps {
  activeTab: ScanType;
  setActiveTab: (tab: ScanType) => void;
  inputText: string;
  setInputText: (text: string) => void;
  loading: boolean;
  error: string;
  setError: (err: string) => void;
  onScan: (overrideText?: string, overrideType?: ScanType) => void;
  onClear: () => void;
}

export default function ScannerCard({
  activeTab,
  setActiveTab,
  inputText,
  setInputText,
  loading,
  error,
  setError,
  onScan,
  onClear,
}: ScannerCardProps) {
  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputText(text);
        setError("");
      } else {
        setError("Clipboard is empty. Copy a message or link first.");
      }
    } catch {
      setError("Tap inside the text box below and paste manually.");
    }
  };

  return (
    <section className="space-y-6">
      {/* Clean Editorial Header */}
      <div className="space-y-2 pt-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">
          Check if a message or link is safe
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
          Paste any suspicious SMS, WhatsApp message, email, or website address below. We analyze
          it for common fraud patterns and tell you what to do next in plain English.
        </p>
      </div>

      {/* Main Tool Surface */}
      <div className="bg-white rounded-2xl border border-zinc-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden">
        {/* Top Bar: Underline Tabs + Paste Control */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 border-b border-zinc-200 bg-zinc-50/50">
          <div className="flex items-center gap-1 -mb-px">
            {(
              [
                { id: "message", label: "SMS / Message", icon: MessageSquare },
                { id: "url", label: "Website Link", icon: Link2 },
                { id: "email", label: "Email Text", icon: Mail },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setError("");
                  }}
                  className={`flex items-center gap-2 py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-medium border-b-2 transition-colors ${
                    active
                      ? "border-zinc-900 text-zinc-900"
                      : "border-transparent text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 py-2">
            <button
              type="button"
              onClick={handlePasteClipboard}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-900 bg-white hover:bg-zinc-100 border border-zinc-200 px-2.5 py-1.5 rounded-lg transition"
            >
              <Clipboard className="w-3.5 h-3.5" />
              <span>Paste</span>
            </button>
            {inputText && (
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-800 px-2 py-1.5 rounded-lg hover:bg-zinc-100 transition"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Input Body */}
        <div className="p-4 sm:p-6 space-y-5">
          <div>
            <label htmlFor="scanner-input" className="sr-only">
              Content to verify
            </label>
            <textarea
              id="scanner-input"
              rows={activeTab === "url" ? 2 : 4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                activeTab === "url"
                  ? "Paste website address (e.g., http://combank-lk-verify.xyz)"
                  : activeTab === "email"
                  ? "Paste the full email text you received..."
                  : "Paste the SMS or WhatsApp message here..."
              }
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50/40 focus:bg-white p-3.5 sm:p-4 text-sm sm:text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition resize-y"
            />
          </div>

          {/* Footer Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-zinc-400">Sample inputs:</span>
              {SAMPLE_INPUTS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(sample.type);
                    setInputText(sample.text);
                    onScan(sample.text, sample.type);
                  }}
                  className="text-xs text-zinc-600 hover:text-zinc-900 bg-zinc-100/80 hover:bg-zinc-200/70 px-2.5 py-1.5 rounded-lg transition"
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onScan()}
              disabled={loading}
              className="w-full sm:w-auto justify-center bg-zinc-900 hover:bg-zinc-800 active:scale-[0.99] disabled:opacity-50 text-white font-medium px-6 py-3 rounded-xl text-sm transition flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>{loading ? "Analyzing..." : "Verify Safety"}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 text-xs sm:text-sm text-rose-700 bg-rose-50 border border-rose-200/80 rounded-xl p-3.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}