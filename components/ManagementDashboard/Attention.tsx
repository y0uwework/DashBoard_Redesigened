"use client";

import { DashboardData, OpenFn } from "@/config/mdDashboardData";
const cardBase =
  "relative flex min-h-0 flex-col rounded-2xl p-3 shadow-[0_1px_2px_rgba(15,23,42,.04),0_4px_16px_-6px_rgba(15,23,42,.08)]";
const chip =
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold";

export default function Attention({
  d,
  open,
}: {
  d: DashboardData;
  open: OpenFn;
}) {
  const bar = {
    crit: "bg-rose-500",
    warn: "bg-amber-400",
    info: "bg-sky-400",
  } as const;
  return (
    <article
      className={`${cardBase} bg-red-100 text-black  md:col-span-6 lg:col-span-3`}
    >
      <div className="mb-1.5 flex items-start justify-between">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">
            Needs your attention
          </h3>
          <p className="text-[11px] text-slate-400">Sorted by urgency</p>
        </div>
        <span className={`${chip} bg-red-200 text-red-600`}>
          {d.alerts.length} open
        </span>
      </div>
      <ul className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-0.5">
        {d.alerts.map((a) => (
          <li key={a.title}>
            <button
              onClick={() => open(a.title, a.count, "AL")}
              className="group flex w-full items-center gap-2.5 rounded-xl bg-white p-2 text-left text-black transition hover:bg-white"
            >
              <span
                className={`h-8 w-1 shrink-0 rounded-full ${bar[a.level]}`}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold">
                  {a.title}
                </span>
                <span className="block truncate text-[10px] text-slate-400">
                  {a.detail}
                </span>
              </span>
              <span className="text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-white">
                ›
              </span>
            </button>
          </li>
        ))}
      </ul>
    </article>
  );
}
