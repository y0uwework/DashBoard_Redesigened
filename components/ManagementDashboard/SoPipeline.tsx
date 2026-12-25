"use client";

import { DashboardData, OpenFn, Scale, fmt } from "@/config/mdDashboardData";
import { Ring } from "@/components/ManagementDashboard/Primitives";
const cardBase =
  "relative flex min-h-0 flex-col rounded-2xl p-3 shadow-[0_1px_2px_rgba(15,23,42,.04),0_4px_16px_-6px_rgba(15,23,42,.08)]";
const card = `${cardBase} bg-white ring-1 ring-slate-200/70`;
const ttl = "text-[13px] font-semibold tracking-tight text-slate-800";
const sub = "text-[11px] text-slate-400";
const chip =
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold";
const tap =
  "cursor-pointer transition duration-150 hover:-translate-y-px hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";

export default function SoPipeline({
  d,
  sc,
  open,
}: {
  d: DashboardData;
  sc: Scale;
  open: OpenFn;
}) {
  const so = d.salesOrders.map((r) => ({ ...r, count: sc(r.count) }));
  const tot = so.reduce((a, r) => a + r.count, 0);
  const failed = sc(2);
  return (
    <article className={`${card} overflow-hidden md:col-span-3 lg:col-span-5`}>
      <div className="mb-1.5 flex shrink-0 items-start justify-between">
        <div>
          <h3 className={ttl}>Sales order pipeline</h3>
          <p className={sub}>Review → Approval → SAP</p>
        </div>
        <span className={`${chip} bg-emerald-50 text-emerald-700`}>
          {tot} orders · ₹11.1 Cr
        </span>
      </div>
      <div className="mb-1.5 flex h-2.5 shrink-0 overflow-hidden rounded-full bg-slate-100">
        {so.map((r) => (
          <div
            key={r.stage}
            title={`${r.stage}: ${r.count}`}
            style={{ width: `${(r.count / tot) * 100}%`, background: r.color }}
            className="h-full transition-all"
          />
        ))}
      </div>
      <div className="grid min-h-0 flex-1 auto-rows-fr grid-cols-2 gap-2 sm:grid-cols-3">
        {so.map((r) => (
          <button
            key={r.stage}
            onClick={() => open(`${r.stage} orders`, r.count, "SO")}
            className={`${tap} flex min-h-0 flex-col justify-center gap-0.5 overflow-hidden rounded-lg bg-slate-50 px-2 py-1 text-left ring-1 ring-slate-100`}
          >
            <span className="flex items-center gap-1.5 text-[10px] font-medium leading-none text-slate-500">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: r.color }}
              />
              <span className="truncate">{r.stage}</span>
            </span>
            <span className="flex items-baseline justify-between gap-1">
              <span className="text-base font-extrabold leading-none tabular-nums 2xl:text-lg">
                {fmt(r.count)}
              </span>
              <span className="text-[10px] leading-none text-slate-400">
                {r.value}
              </span>
            </span>
          </button>
        ))}
      </div>
      {/* <div className="mt-2 flex shrink-0 items-center gap-3 rounded-xl bg-slate-50 px-3 py-1.5">
        <div className="h-8 w-8 shrink-0">
          <Ring pct={97.7} color="#10b981" className="h-full w-full" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold">SAP sync health · 97.7%</p>
          <p className="truncate text-[10px] text-slate-400">
            Last sync 2 min ago · avg 4.2 s per order
          </p>
        </div>
        <button
          onClick={() => open("SAP failed orders", failed, "SO")}
          className={`${chip} bg-rose-50 text-rose-600 hover:bg-rose-100`}
        >
          {failed} failed
        </button>
      </div> */}
    </article>
  );
}
