"use client";

import { useState } from "react";
import { Code2, Play } from "lucide-react";
import type { CodeLineAnnotation } from "@/types/curriculum";
import { renderHighlightedLine } from "./PhpSyntaxCode";

interface AnnotatedCodeBlockProps {
  title: string;
  summary: string;
  code: string;
  annotations: CodeLineAnnotation[];
  onLoadToSandbox?: (code: string) => void;
}

export function AnnotatedCodeBlock({
  title,
  summary,
  code,
  annotations,
  onLoadToSandbox,
}: AnnotatedCodeBlockProps) {
  const lines = code.split(/\r?\n/);
  const [activeLine, setActiveLine] = useState<number>(annotations[0]?.line ?? 1);

  const annotationMap = new Map<number, CodeLineAnnotation>();
  for (const ann of annotations) {
    annotationMap.set(ann.line, ann);
  }

  const selectedAnnotation = annotationMap.get(activeLine) ?? annotations[0];

  return (
    <div className="surface-glass-panel overflow-hidden rounded-2xl border border-white/12">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-4">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <Code2 className="h-4 w-4 text-[#FF9F3F]" />
            <span>{title}</span>
          </h3>
          <p className="mt-1 text-xs text-[#B8C0EB]">{summary}</p>
        </div>

        {onLoadToSandbox && (
          <button
            type="button"
            onClick={() => onLoadToSandbox(code)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EC482C] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(236,72,44,0.35)] transition-colors hover:bg-[#F7593D]"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Muat ke Sandbox</span>
          </button>
        )}
      </div>

      <div className="overflow-x-auto bg-[#040826] py-3 font-mono-code text-xs leading-6">
        {lines.map((lineText, index) => {
          const lineNum = index + 1;
          const ann = annotationMap.get(lineNum);
          const isSelected = activeLine === lineNum;
          return (
            <div
              key={lineNum}
              onClick={() => {
                if (ann) setActiveLine(lineNum);
              }}
              className={`flex items-start px-4 transition-colors ${
                ann ? "cursor-pointer" : ""
              } ${
                isSelected
                  ? "bg-[#1D2480]/85"
                  : ann
                    ? "hover:bg-[#131861]/70"
                    : ""
              }`}
            >
              <span className="mr-4 w-6 shrink-0 select-none text-right tabular-nums text-[#8A94CC]">
                {lineNum}
              </span>
              <span className="flex-1 whitespace-pre">{renderHighlightedLine(lineText)}</span>
              {ann && (
                <span
                  className={`ml-3 shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-sans font-semibold ${
                    isSelected
                      ? "bg-[#EC482C] text-white"
                      : "bg-[#181E72] text-[#FFCF8B] ring-1 ring-white/10"
                  }`}
                >
                  {ann.label}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {selectedAnnotation && (
        <div className="border-t border-white/10 bg-[#141A64]/85 px-5 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#EC482C] px-2.5 py-0.5 font-mono-code text-[11px] font-semibold tabular-nums text-white">
              Baris {selectedAnnotation.line}
            </span>
            <span className="text-sm font-bold text-white">{selectedAnnotation.label}</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#DCE2FF]">
            {selectedAnnotation.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
