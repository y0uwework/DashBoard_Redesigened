"use client";

import { Range, RANGES } from "@/config/mdDashboardData";

export default function Header({
  greet,
  now,
  range,
  setRange,
  busy,
  refresh,
}: {
  greet: string;
  now: Date | null;
  range: Range;
  setRange: (r: Range) => void;
  busy: boolean;
  refresh: () => void | Promise<void>;
}) {
  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-fuchsia-500 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/30">
          MD
        </div>
        <div>
          <h1 className="text-[15px] font-bold leading-tight tracking-tight 2xl:text-lg">
            {greet}, here is your day today
          </h1>
          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            {/* <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span> */}
            {/* <span suppressHydrationWarning>
              Live
              {now
                ? ` · ${now.toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`
                : ""}{" "}
              · press 1 / 2 / 3 for range, R to refresh
            </span> */}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex rounded-xl bg-slate-200/60 p-0.5 text-[11px] font-semibold">
          {RANGES.map(([k, l]) => (
            <button
              key={k}
              onClick={() => setRange(k)}
              className={`rounded-[10px] px-3 py-1.5 transition ${range === k ? "bg-white text-indigo-700 shadow" : "text-slate-500 hover:text-slate-800"}`}
            >
              {l}
            </button>
          ))}
        </div>
        {/* <button
          onClick={refresh}
          className="flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-slate-700"
        >
          <svg
            className={`h-3.5 w-3.5 ${busy ? "animate-spin" : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
          Refresh
        </button> */}
      </div>
    </header>
  );
}