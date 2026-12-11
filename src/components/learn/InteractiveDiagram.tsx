"use client";

import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import type { DiagramStep } from "@/types/curriculum";
import { PhpSyntaxCode } from "./PhpSyntaxCode";

interface InteractiveDiagramProps {
  title: string;
  caption: string;
  steps: DiagramStep[];
}

export function InteractiveDiagram({ title, caption, steps }: InteractiveDiagramProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = steps[activeIdx] ?? steps[0];

  if (!current) return null;

  return (
    <div className="surface-glass-panel rounded-2xl border border-white/12 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <Layers className="h-4 w-4 text-[#FF9F3F]" />
            <span>{title}</span>
          </h3>
          <p className="mt-1 text-xs text-[#B8C0EB]">{caption}</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#FF9F3F]/15 px-2.5 py-0.5 font-mono-code text-xs font-semibold tabular-nums text-[#FFCF8B] ring-1 ring-[#FF9F3F]/30">
          {activeIdx + 1}/{steps.length}
        </span>
      </div>

      {/* Stepper Pills */}
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap">
        {steps.map((step, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                isActive
                  ? "bg-[#EC482C] text-white shadow-[0_6px_18px_rgba(236,72,44,0.35)]"
                  : "border border-white/10 bg-[#080E42]/80 text-[#B8C0EB] hover:border-[#FF9F3F]/50 hover:text-white"
              }`}
            >
              <span className="tabular-nums opacity-85">{idx + 1}.</span>
              <span className="truncate">{step.title.replace(/^\d+\.\s*/, "")}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Visual Detail */}
      <div className="mt-4 rounded-xl border border-white/10 bg-[#050A32]/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-base font-bold text-white">{current.title}</p>
          <span className="rounded-full border border-[#FF9F3F]/35 bg-[#FF9F3F]/10 px-3 py-0.5 text-xs font-semibold text-[#FFCF8B]">
            {current.actor}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#DCE2FF]">{current.detail}</p>

        {current.snippet && (
          <div className="mt-3 rounded-xl border border-white/10 bg-[#040826] p-3.5">
            <PhpSyntaxCode code={current.snippet} className="text-xs" />
          </div>
        )}

        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % steps.length)}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#FF9F3F] transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <span>Tahap berikutnya</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
