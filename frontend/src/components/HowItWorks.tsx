"use client";

import React from "react";

const STEPS = [
  {
    num: "01",
    title: "Paste content",
    desc: "Copy any suspicious SMS, WhatsApp text, email, or link.",
  },
  {
    num: "02",
    title: "Pattern inspection",
    desc: "Checks for urgency traps, fake domains, and credential requests.",
  },
  {
    num: "03",
    title: "Plain-English verdict",
    desc: "Get a clear risk rating and exact steps to stay protected.",
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-label="How ScamShield Works"
      className="bg-white rounded-2xl border border-zinc-200/90 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 grid grid-cols-1 sm:grid-cols-3"
    >
      {STEPS.map((item) => (
        <div key={item.num} className="p-5 space-y-1.5">
          <span className="text-xs font-mono font-semibold text-zinc-400">{item.num}</span>
          <h3 className="text-sm font-semibold text-zinc-900">{item.title}</h3>
          <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </section>
  );
}