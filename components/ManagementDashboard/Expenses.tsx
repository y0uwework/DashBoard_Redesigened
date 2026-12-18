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

export default function Expenses({
  d,
  sc,
  open,
}: {
  d: DashboardData;
  sc: Scale;
  open: OpenFn;
}) {
  const e = d.expenses.map((r) => ({ ...r, count: sc(r.count) }));
  const mx = Math.max(...e.map((r) => r.lakh));
  return (
    <article className={`${card} md:col-span-6 lg:col-span-4`}>
      <div className="mb-1.5 flex items-start justify-between">
        <div>
          <h3 className={ttl}>Expense claims</h3>
          <p className={sub}>Auto-generated from field visits</p>
        </div>
        <span className={`${chip} bg-violet-50 text-violet-700`}>
          ₹{(e[0].lakh + e[1].lakh).toFixed(1)} L pending
        </span>
      </div>
      <div className="flex min-h-0 flex-1 items-end gap-2 pt-4">
        {e.map((r) => (
          <button
            key={r.status}
            onClick={() => open(`${r.status} claims`, r.count, "EX")}
            className={`${tap} group flex h-full flex-1 flex-col items-center justify-end gap-1 rounded-lg`}
          >
            <span className="text-[10px] font-semibold text-slate-600">
              ₹{r.lakh}L
            </span>
            <span
              className={`w-full rounded-t-lg ${r.bar} transition-all group-hover:opacity-80`}
              style={{ height: `${Math.max(8, (r.lakh / mx) * 100)}%` }}
            />
            <span className="text-[10px] font-medium text-slate-500">
              {r.status}
            </span>
            <span className="text-[10px] text-slate-400">{r.count} claims</span>
          </button>
        ))}
      </div>
      <div className="mt-2 grid shrink-0 grid-cols-3 gap-2 border-t border-dashed border-slate-200 pt-2">
        {[
          ["Avg / visit", "₹148"],
          ["Oldest pending", "11 days"],
          ["Policy flags", "3"],
        ].map(([l, v]) => (
          <div key={l} className="rounded-lg bg-slate-50 px-2 py-1">
            <p className="text-[10px] text-slate-400">{l}</p>
            <p className="text-xs font-bold">{v}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
