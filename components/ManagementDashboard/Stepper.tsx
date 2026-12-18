"use client";

import { DashboardData, OpenFn, Scale } from "@/config/mdDashboardData";
const cardBase =
  "relative flex min-h-0 flex-col rounded-2xl p-3 shadow-[0_1px_2px_rgba(15,23,42,.04),0_4px_16px_-6px_rgba(15,23,42,.08)]";
const card = `${cardBase} bg-white ring-1 ring-slate-200/70`;
const ttl = "text-[13px] font-semibold tracking-tight text-slate-800";
const sub = "text-[11px] text-slate-400";
const chip =
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold";
const tap =
  "cursor-pointer transition duration-150 hover:-translate-y-px hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";

export default function Stepper({
  d,
  sc,
  open,
}: {
  d: DashboardData;
  sc: Scale;
  open: OpenFn;
}) {
  return (
    <article className={`${card} md:col-span-3 lg:col-span-3`}>
      <div className="mb-1.5 flex items-start justify-between">
        <div>
          <h3 className={ttl}>Customer onboarding</h3>
          <p className={sub}>Approval flow</p>
        </div>
        <span className={`${chip} bg-amber-50 text-amber-700`}>
          Avg 1.8 days
        </span>
      </div>
      <ol className="relative min-h-0 flex-1 overflow-y-auto">
        <div className="absolute bottom-3 left-[13px] top-3 w-px bg-slate-200" />
        {d.steps.map((r, i) => {
          const slow = r.state === "slow",
            done = r.state === "done",
            count = sc(r.count);
          return (
            <li key={r.name}>
              <button
                onClick={() => open(r.name, count, "CU")}
                className={`${tap} relative mb-1 flex w-full items-center gap-2.5 rounded-xl p-1.5 text-left ${slow ? "bg-amber-50 ring-1 ring-amber-200" : ""}`}
              >
                <span
                  className={`relative z-10 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${done ? "bg-emerald-500 text-white" : slow ? "bg-amber-500 text-white" : "bg-white text-indigo-600 ring-2 ring-indigo-300"}`}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold">
                    {r.name}
                  </span>
                  <span
                    className={`block text-[10px] ${slow ? "font-semibold text-amber-600" : "text-slate-400"}`}
                  >
                    {slow ? "⚠ Bottleneck · " : "Avg "}
                    {r.avg}
                  </span>
                </span>
                <span
                  className={`text-base font-extrabold tabular-nums ${slow ? "text-amber-600" : "text-slate-700"}`}
                >
                  {count}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </article>
  );
}
