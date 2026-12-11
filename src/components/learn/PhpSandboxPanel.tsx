"use client";

import { useRef, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Terminal,
} from "lucide-react";
import { executePhp } from "@/lib/php-engine";
import {
  INITIAL_LARAVEL_TASKS,
  simulateLaravelFlow,
  type SimulatedTask,
} from "@/lib/php-engine/laravel-simulator";
import type { ExecutionContextInput, PhpExecutionResult } from "@/lib/php-engine/index";

interface PhpSandboxPanelProps {
  code: string;
  onChangeCode: (next: string) => void;
  defaultCode: string;
  isLaravelMode?: boolean;
  showRequestControls?: boolean;
  externalResult?: PhpExecutionResult | null;
  onClearExternalResult?: () => void;
}

export function PhpSandboxPanel({
  code,
  onChangeCode,
  defaultCode,
  isLaravelMode = false,
  showRequestControls = false,
  externalResult,
  onClearExternalResult,
}: PhpSandboxPanelProps) {
  const [activeTab, setActiveTab] = useState<"output" | "trace" | "laravel">("output");
  const gutterRef = useRef<HTMLDivElement>(null);
  const [manualResult, setManualResult] = useState<PhpExecutionResult | null>(() =>
    executePhp(code)
  );
  const [traceIdx, setTraceIdx] = useState(0);
  const [renderHtmlMode, setRenderHtmlMode] = useState(false);

  // Simulated HTTP Request inputs ($_GET / $_POST)
  const [showHttpBar, setShowHttpBar] = useState(showRequestControls);
  const [reqMethod, setReqMethod] = useState<"GET" | "POST">("GET");
  const [getQueryKey, setGetQueryKey] = useState("kursus");
  const [getQueryVal, setGetQueryVal] = useState("Laravel");
  const [postKey, setPostKey] = useState("nama");
  const [postVal, setPostVal] = useState("Rani");

  // Laravel interactive simulator state
  const [laravelTasks, setLaravelTasks] = useState<SimulatedTask[]>(INITIAL_LARAVEL_TASKS);
  const [laravelFilter, setLaravelFilter] = useState<"all" | "pending" | "done">("all");
  const [newTaskTitle, setNewTaskTitle] = useState("Bangun CRUD Laravel");
  const [newTaskPriority, setNewTaskPriority] = useState<"tinggi" | "sedang" | "rendah">("tinggi");
  const [bladeSnippet, setBladeSnippet] = useState(`<ul>
@foreach($tasks as $task)
  <li>[{{ $task->done ? 'SELESAI' : 'AKTIF' }}] {{ $task->title }} ({{ $task->priority }})</li>
@endforeach
</ul>`);
  const [laravelSim, setLaravelSim] = useState(() =>
    simulateLaravelFlow({ method: "GET", path: "/tasks", filterDone: "all" })
  );

  const activeResult = externalResult ?? manualResult ?? executePhp(code);

  const buildReqContext = (): ExecutionContextInput => ({
    method: reqMethod,
    get: getQueryKey.trim() ? { [getQueryKey.trim()]: getQueryVal } : {},
    post: reqMethod === "POST" && postKey.trim() ? { [postKey.trim()]: postVal } : {},
  });

  const handleRun = (targetCode?: string) => {
    const res = executePhp(targetCode ?? code, buildReqContext());
    onClearExternalResult?.();
    setManualResult(res);
    setTraceIdx(Math.max(0, res.trace.length - 1));
  };

  const handleReset = () => {
    onChangeCode(defaultCode);
    const res = executePhp(defaultCode, buildReqContext());
    onClearExternalResult?.();
    setManualResult(res);
    setTraceIdx(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = code.substring(0, start) + "    " + code.substring(end);
      onChangeCode(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleRun();
    }
  };

  const runLaravelGet = (filter: "all" | "pending" | "done") => {
    setLaravelFilter(filter);
    setLaravelSim(
      simulateLaravelFlow({
        method: "GET",
        path: "/tasks",
        filterDone: filter,
        bladeTemplate: bladeSnippet,
        currentTasks: laravelTasks,
      })
    );
  };

  const runLaravelPost = () => {
    const res = simulateLaravelFlow({
      method: "POST",
      path: "/tasks",
      newTitle: newTaskTitle,
      newPriority: newTaskPriority,
      bladeTemplate: bladeSnippet,
      currentTasks: laravelTasks,
    });
    if (res.statusCode === 302) {
      setLaravelTasks(res.records);
      setNewTaskTitle("");
    }
    setLaravelSim(res);
  };

  const lineCount = code.split(/\r?\n/).length;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#060B3B]/95 shadow-[0_28px_72px_rgba(2,4,24,0.78)] backdrop-blur-xl">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EC482C]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF9F3F]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
          </div>
          <Terminal className="ml-1 h-4 w-4 text-[#FF9F3F]" />
          <span className="font-mono-code text-xs font-semibold text-white">sandbox.php</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHttpBar((v) => !v)}
            title="Simulasi Request $_GET / $_POST"
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              showHttpBar
                ? "border-[#FF9F3F] bg-[#FF9F3F]/15 text-[#FFCF8B]"
                : "border-white/15 bg-white/[0.04] text-[#B8C0EB] hover:text-white"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Request</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#B8C0EB] transition-colors hover:border-white/40 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() => handleRun()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EC482C] px-4 py-1.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(236,72,44,0.4)] transition-colors hover:bg-[#F7593D]"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Jalankan</span>
          </button>
        </div>
      </div>

      {/* Simulated HTTP Request Input Bar */}
      {showHttpBar && (
        <div className="border-b border-white/10 bg-[#12175E] px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-[#B8C0EB]">
              Method:
              <select
                value={reqMethod}
                onChange={(e) => setReqMethod(e.target.value as "GET" | "POST")}
                className="ml-1.5 rounded-lg border border-white/20 bg-[#050A32] px-2 py-1 text-white"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
              </select>
            </label>

            <label className="flex items-center gap-1 text-[#B8C0EB]">
              <span>$_GET[</span>
              <input
                type="text"
                value={getQueryKey}
                onChange={(e) => setGetQueryKey(e.target.value)}
                className="w-16 rounded-lg border border-white/20 bg-[#050A32] px-2 py-1 font-mono-code text-white"
              />
              <span>]=</span>
              <input
                type="text"
                value={getQueryVal}
                onChange={(e) => setGetQueryVal(e.target.value)}
                className="w-24 rounded-lg border border-white/20 bg-[#050A32] px-2 py-1 font-mono-code text-white"
              />
            </label>

            {reqMethod === "POST" && (
              <label className="flex items-center gap-1 text-[#B8C0EB]">
                <span>$_POST[</span>
                <input
                  type="text"
                  value={postKey}
                  onChange={(e) => setPostKey(e.target.value)}
                  className="w-16 rounded-lg border border-white/20 bg-[#050A32] px-2 py-1 font-mono-code text-white"
                />
                <span>]=</span>
                <input
                  type="text"
                  value={postVal}
                  onChange={(e) => setPostVal(e.target.value)}
                  className="w-24 rounded-lg border border-white/20 bg-[#050A32] px-2 py-1 font-mono-code text-white"
                />
              </label>
            )}
          </div>
        </div>
      )}

      {/* Code Editor with Line Gutter */}
      <div className="relative flex min-h-[210px] max-h-[290px] border-b border-white/10 bg-[#040826]">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="select-none overflow-hidden border-r border-white/10 bg-[#050A32] px-3 py-3 text-right font-mono-code text-xs leading-6 tabular-nums text-[#8A94CC]"
        >
          {Array.from({ length: Math.max(lineCount, 6) }).map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => onChangeCode(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={(e) => {
            if (gutterRef.current) {
              gutterRef.current.scrollTop = e.currentTarget.scrollTop;
            }
          }}
          wrap="off"
          spellCheck={false}
          aria-label="Editor kode PHP"
          className="w-full resize-none overflow-auto whitespace-pre bg-transparent p-3 font-mono-code text-xs leading-6 text-[#EEF1FF] focus:outline-none"
        />
      </div>

      {/* Result Tabs */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("output")}
            className={`px-3 py-2.5 text-xs font-semibold transition-colors border-b-2 ${
              activeTab === "output"
                ? "border-[#EC482C] text-white"
                : "border-transparent text-[#8A94CC] hover:text-white"
            }`}
          >
            Output PHP
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("trace")}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold transition-colors border-b-2 ${
              activeTab === "trace"
                ? "border-[#EC482C] text-white"
                : "border-transparent text-[#8A94CC] hover:text-white"
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            <span className="tabular-nums">Trace Memori ({activeResult.trace.length})</span>
          </button>
          {isLaravelMode && (
            <button
              type="button"
              onClick={() => setActiveTab("laravel")}
              className={`px-3 py-2.5 text-xs font-semibold transition-colors border-b-2 ${
                activeTab === "laravel"
                  ? "border-[#FF9F3F] text-[#FFCF8B]"
                  : "border-transparent text-[#8A94CC] hover:text-white"
              }`}
            >
              Simulasi Laravel
            </button>
          )}
        </div>

        {activeTab === "output" && (
          <button
            type="button"
            onClick={() => setRenderHtmlMode((v) => !v)}
            className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#B8C0EB] hover:text-[#FF9F3F]"
          >
            {renderHtmlMode ? "Teks Mentah" : "Pratinjau HTML"}
          </button>
        )}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto p-4">
        {activeTab === "output" && (
          <div className="space-y-3">
            {!activeResult.success && activeResult.errors.length > 0 && (
              <div className="rounded-xl border border-[#EC482C]/60 bg-[#EC482C]/15 p-3.5 text-xs">
                {activeResult.errors.map((err, i) => (
                  <div key={i} className="space-y-1">
                    <p className="flex items-center gap-1.5 font-bold text-[#FF9A85]">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span>
                        {err.type} (Baris {err.line})
                      </span>
                    </p>
                    <p className="text-white">{err.message}</p>
                    {err.hint && <p className="text-[#FFD6A5]">Tips: {err.hint}</p>}
                  </div>
                ))}
              </div>
            )}

            {renderHtmlMode ? (
              <div
                className="prose prose-invert max-w-none rounded-xl border border-white/10 bg-[#050A32] p-4 text-sm text-white"
                dangerouslySetInnerHTML={{
                  __html:
                    activeResult.output || "<p class='text-[#8A94CC]'>(Belum ada output HTML)</p>",
                }}
              />
            ) : (
              <pre className="min-h-[100px] whitespace-pre-wrap break-words rounded-xl border border-white/10 bg-[#040826] p-3.5 font-mono-code text-xs leading-relaxed text-[#6EE7B7]">
                {activeResult.output || "(Belum ada output — tekan Jalankan atau Ctrl+Enter)"}
              </pre>
            )}

            {Object.keys(activeResult.finalVariables).length > 0 && (
              <div className="rounded-xl border border-white/10 bg-[#0E1352]/80 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#FF9F3F]">
                  Variabel Memori Akhir
                </p>
                <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {Object.entries(activeResult.finalVariables).map(([name, val]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between gap-2 rounded-lg bg-[#050A32] px-3 py-1.5 font-mono-code text-[11px]"
                    >
                      <span className="font-semibold text-[#7DD3FC]">{name}</span>
                      <span className="truncate text-[#FFC77D]">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "trace" && (
          <div className="space-y-3">
            {activeResult.trace.length === 0 ? (
              <p className="text-xs text-[#B8C0EB]">
                Jalankan kode yang berhasil tanpa error sintaks untuk melihat Trace Memori langkah
                demi langkah.
              </p>
            ) : (
              <>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0E1352] p-2.5">
                  <button
                    type="button"
                    onClick={() => setTraceIdx((i) => Math.max(0, i - 1))}
                    disabled={traceIdx === 0}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-xs text-white disabled:opacity-30"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Mundur</span>
                  </button>

                  <span className="font-mono-code text-xs font-semibold tabular-nums text-[#FF9F3F]">
                    Langkah {Math.min(traceIdx, activeResult.trace.length - 1) + 1} /{" "}
                    {activeResult.trace.length} (Baris{" "}
                    {activeResult.trace[Math.min(traceIdx, activeResult.trace.length - 1)]?.line})
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setTraceIdx((i) => Math.min(activeResult.trace.length - 1, i + 1))
                    }
                    disabled={traceIdx >= activeResult.trace.length - 1}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-xs text-white disabled:opacity-30"
                  >
                    <span>Maju</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {(() => {
                  const safeTrace =
                    activeResult.trace[Math.min(traceIdx, activeResult.trace.length - 1)];
                  if (!safeTrace) return null;
                  return (
                    <div className="space-y-3">
                      <div className="rounded-xl border border-white/10 bg-[#040826] p-3">
                        <p className="text-[11px] font-semibold text-[#8A94CC]">
                          Perintah Baris {safeTrace.line}:
                        </p>
                        <p className="mt-1 font-mono-code text-xs text-white">
                          {safeTrace.statement}
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#0E1352] p-3">
                        <p className="text-[11px] font-semibold text-[#FF9F3F]">
                          Isi Variabel Saat Ini:
                        </p>
                        {Object.keys(safeTrace.variables).length === 0 ? (
                          <p className="mt-1 text-xs text-[#B8C0EB]">(Belum ada variabel)</p>
                        ) : (
                          <div className="mt-2 space-y-1">
                            {Object.entries(safeTrace.variables).map(([k, v]) => (
                              <div
                                key={k}
                                className="flex items-center justify-between gap-2 rounded-lg bg-[#050A32] px-3 py-1.5 font-mono-code text-[11px]"
                              >
                                <span className="text-[#7DD3FC]">{k}</span>
                                <span className="truncate text-[#FFC77D]">{v}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        )}

        {activeTab === "laravel" && isLaravelMode && (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#B8C0EB]">GET /tasks Filter:</span>
              {(["all", "pending", "done"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => runLaravelGet(f)}
                  className={`rounded-full px-3 py-1 font-medium transition-colors ${
                    laravelFilter === f
                      ? "bg-[#EC482C] text-white"
                      : "bg-white/[0.06] text-[#B8C0EB] hover:text-white"
                  }`}
                >
                  {f === "all" ? "Semua" : f === "pending" ? "Aktif" : "Selesai"}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0E1352] p-3.5">
              <p className="font-semibold text-[#FF9F3F]">
                Simulasi POST /tasks (Validation + Eloquent)
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Judul tugas (min 3 huruf)..."
                  className="flex-1 min-w-[140px] rounded-xl border border-white/20 bg-[#050A32] px-3 py-1.5 text-white"
                />
                <select
                  value={newTaskPriority}
                  onChange={(e) =>
                    setNewTaskPriority(e.target.value as "tinggi" | "sedang" | "rendah")
                  }
                  className="rounded-xl border border-white/20 bg-[#050A32] px-2.5 py-1.5 text-white"
                >
                  <option value="tinggi">tinggi</option>
                  <option value="sedang">sedang</option>
                  <option value="rendah">rendah</option>
                </select>
                <button
                  type="button"
                  onClick={runLaravelPost}
                  className="rounded-full bg-[#EC482C] px-4 py-1.5 font-semibold text-white hover:bg-[#F7593D]"
                >
                  Kirim POST
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#040826] p-3 font-mono-code text-[11px] space-y-1.5">
              <p className="text-[#FF9F3F]">
                HTTP {laravelSim.statusCode} · {laravelSim.matchedRoute}
              </p>
              <p className="text-[#7DD3FC]">SQL: {laravelSim.generatedSql}</p>
            </div>

            <div className="space-y-1.5">
              {laravelSim.lifecycleSteps.map((st) => (
                <div key={st.stage} className="rounded-xl bg-[#0E1352] px-3.5 py-2.5">
                  <p className="font-semibold text-white">{st.stage}</p>
                  <p className="text-[#B8C0EB]">{st.detail}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-1.5 font-semibold text-[#FF9F3F]">
                Output Blade Terkompilasi (Auto Anti-XSS):
              </p>
              <div
                className="rounded-xl border border-white/10 bg-[#050A32] p-3.5 text-[#E2E8FF] [&_ul]:list-disc [&_ul]:pl-5 [&_li]:py-0.5"
                dangerouslySetInnerHTML={{ __html: laravelSim.bladeOutputHtml }}
              />
            </div>

            <div>
              <label className="mb-1.5 block font-semibold text-[#8A94CC]">
                Template Blade (.blade.php):
              </label>
              <textarea
                rows={4}
                value={bladeSnippet}
                onChange={(e) => setBladeSnippet(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#040826] p-3 font-mono-code text-[11px] text-white"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
