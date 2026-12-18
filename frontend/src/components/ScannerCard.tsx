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
  CheckCircle2,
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
  const handleTextChange = (val: string) => {
    setInputText(val);
    setError("");
    const trimmed = val.trim();
    // Auto-detect if user pasted a standalone URL
    if (/^(https?:\/\/|www\.)[^\s]+$/i.test(trimmed)) {
      setActiveTab("url");
    } else if (trimmed.includes("@") && trimmed.toLowerCase().includes("subject:")) {
      setActiveTab("email");
    }
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        handleTextChange(text);
      } else {
        setError("Clipboard is empty. Copy a message or link first.");
      }
    } catch {
      setError("Tap inside the box below and paste manually.");
    }
  };

  return (
    <section className="space-y-4">
      {/* Compact, Welcoming Header */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">
          Check if a message or link is safe
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
          Paste any suspicious SMS, WhatsApp text, email, or link below. We will check it and
          explain what to do next in simple words.
        </p>
      </div>

      {/* Main Tool Surface */}
      <div className="bg-white rounded-2xl border border-zinc-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden">
        {/* Top Bar: Tabs + Paste */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 border-b border-zinc-200 bg-zinc-50/70">
          <div className="flex items-center gap-1 -mb-px">
            {(
              [
                { id: "message", label: "Message", icon: MessageSquare },
                { id: "url", label: "Website Link", icon: Link2 },
                { id: "email", label: "Email", icon: Mail },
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
                  className={`flex items-center gap-2 py-3 px-3 sm:px-4 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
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

          <div className="flex items-center gap-2 py-2">
            <button
              type="button"
              onClick={handlePasteClipboard}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-800 hover:text-zinc-950 bg-white hover:bg-zinc-100 border border-zinc-300 px-3 py-1.5 rounded-lg transition cursor-pointer"
            >
              <Clipboard className="w-3.5 h-3.5" />
              <span>Paste</span>
            </button>
            {inputText && (
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-zinc-500 hover:text-zinc-900 px-2.5 py-1.5 rounded-lg hover:bg-zinc-100 transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Input Body */}
        <div className="p-4 sm:p-6 space-y-4">
          <div className="relative">
            <label htmlFor="scanner-input" className="sr-only">
              Paste suspicious message, email, or link
            </label>
            <textarea
              id="scanner-input"
              rows={activeTab === "url" ? 2 : 3}
              value={inputText}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder={
                activeTab === "url"
                  ? "Paste website link here (e.g., http://combank-lk-verify.xyz)"
                  : activeTab === "email"
                  ? "Paste the suspicious email text here..."
                  : "Paste any SMS or WhatsApp message here..."
              }
              className="w-full rounded-xl border border-zinc-300 bg-zinc-50/40 focus:bg-white p-4 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/15 focus:border-zinc-900 transition resize-y"
            />
            {inputText.trim() && (
              <div className="mt-1.5 flex items-center gap-1.5 text-xs text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  Checking as{" "}
                  <strong>
                    {activeTab === "url"
                      ? "Website Link"
                      : activeTab === "email"
                      ? "Email Text"
                      : "SMS / Message"}
                  </strong>
                </span>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-zinc-500">Try an example:</span>
              {SAMPLE_INPUTS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(sample.type);
                    setInputText(sample.text);
                    onScan(sample.text, sample.type);
                  }}
                  className="text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-zinc-100 hover:bg-zinc-200/80 px-3 py-1.5 rounded-lg transition cursor-pointer"
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onScan()}
              disabled={loading}
              className="w-full sm:w-auto justify-center bg-zinc-900 hover:bg-zinc-800 active:scale-[0.99] disabled:opacity-50 text-white font-medium px-6 py-3 rounded-xl text-sm sm:text-base transition flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>{loading ? "Checking..." : "Check Safety"}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3.5"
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