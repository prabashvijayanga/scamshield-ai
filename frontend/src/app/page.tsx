"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import HowItWorks from "../components/HowItWorks";
import ScannerCard from "../components/ScannerCard";
import ResultCard from "../components/ResultCard";
import SecondaryPanels from "../components/SecondaryPanels";
import { ScanResult, ScanType } from "../types/scan";

export default function ScamShieldHome() {
  const [activeTab, setActiveTab] = useState<ScanType>("message");
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("scamshield_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  const handleScan = async (overrideText?: string, overrideType?: ScanType) => {
    const contentToScan = (overrideText ?? inputText).trim();
    const typeToScan = overrideType ?? activeTab;

    if (!contentToScan) {
      setError("Please enter or paste a message, email, or website link to check.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
      const response = await fetch(`${apiUrl}/api/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: contentToScan, scan_type: typeToScan }),
      });

      if (!response.ok) throw new Error("Backend connection failed");

      const data = await response.json();
      const newRecord: ScanResult = {
        ...data,
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        scan_type: typeToScan,
        input_preview:
          contentToScan.length > 60 ? contentToScan.slice(0, 60) + "..." : contentToScan,
      };

      setResult(newRecord);
      const updatedHistory = [newRecord, ...history].slice(0, 6);
      setHistory(updatedHistory);
      localStorage.setItem("scamshield_history", JSON.stringify(updatedHistory));

      setTimeout(() => {
        document.getElementById("scan-result-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch {
      setError("Cannot connect to the verification service. Ensure FastAPI is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInputText("");
    setResult(null);
    setError("");
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("scamshield_history");
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        <ScannerCard
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          inputText={inputText}
          setInputText={setInputText}
          loading={loading}
          error={error}
          setError={setError}
          onScan={handleScan}
          onClear={handleClear}
        />

        {result && <ResultCard result={result} />}

        <HowItWorks />

        <SecondaryPanels
          history={history}
          onSelectHistory={(item) => setResult(item)}
          onClearHistory={clearHistory}
        />
      </main>

      <footer className="border-t border-zinc-200 bg-white mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <p>ScamShield • EEI4370 Computer Security Concepts Mini Project</p>
          <p>Designed for Everyday Digital Safety</p>
        </div>
      </footer>
    </div>
  );
}