"use client";

import { DashboardData, OpenFn, Scale, fmt } from "@/config/mdDashboardData";
const cardBase =
  "relative flex min-h-0 flex-col rounded-2xl p-3 shadow-[0_1px_2px_rgba(15,23,42,.04),0_4px_16px_-6px_rgba(15,23,42,.08)]";
const card = `${cardBase} bg-white ring-1 ring-slate-200/70`;
const ttl = "text-[13px] font-semibold tracking-tight text-slate-800";
const sub = "text-[11px] text-slate-400";
const chip =
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold";
const tap =
  "cursor-pointer transition duration-150 hover:-translate-y-px hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";

export default function LeadFunnel({
  d,
  sc,
  open,
}: {
  d: DashboardData;
  sc: Scale;
  open: OpenFn;
}) {
  const f = d.funnel.map((r) => ({ ...r, count: sc(r.count) }));
  const max = f[0].count,
    won = f[f.length - 1].count,
    lost = sc(d.lost);
  return (
    <article className={`${card} md:col-span-3 lg:col-span-4`}>
      <div className="mb-1.5 flex items-start justify-between">
        <div>
          <h3 className={ttl}>Lead funnel</h3>
          <p className={sub}>Click a stage to see the leads</p>
        </div>
        <span className={`${chip} bg-indigo-50 text-indigo-700`}>
          {fmt(max)} in pipeline
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-1">
        {f.map((r, i) => {
          const w = 38 + 62 * (r.count / max);
          const inset = (100 - w) * 0.04 + 3;
          const conv = i ? Math.round((r.count / f[i - 1].count) * 100) : null;
          return (
            <div
              key={r.stage}
              className="flex min-h-[22px] flex-1 items-center gap-2"
            >
              <div className="flex w-6 shrink-0 justify-end text-[10px] font-semibold text-slate-400">
                {conv !== null ? `${conv}%` : ""}
              </div>
              <div className="flex h-full flex-1 justify-center">
                <button
                  onClick={() => open(`${r.stage} leads`, r.count, "LD")}
                  style={{
                    width: `${w}%`,
                    clipPath: `polygon(0 0,100% 0,${100 - inset}% 100%,${inset}% 100%)`,
                  }}
                  className={`${tap} flex h-full items-center justify-between bg-gradient-to-r ${r.grad} px-3 text-[11px] font-semibold text-white`}
                >
                  <span>{r.stage}</span>
                  <span className="tabular-nums">{fmt(r.count)}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex shrink-0 items-center justify-between border-t border-dashed border-slate-200 pt-2">
        <button
          onClick={() => open("Lost leads", lost, "LD")}
          className={`${chip} bg-rose-50 text-rose-600 hover:bg-rose-100`}
        >
          ✕ Lost {lost}
        </button>
        <span className="text-[11px] text-slate-500">
          Win rate{" "}
          <b className="text-emerald-600">
            {Math.round((won / (won + lost)) * 100)}%
          </b>
        </span>
        <span className="text-[11px] text-slate-500">
          Top source <b className="text-slate-700">Website 38%</b>
        </span>
      </div>
    </article>
  );
}
