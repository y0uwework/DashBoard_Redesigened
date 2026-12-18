"use client";

import { Kpi, Scale } from "@/config/mdDashboardData";
import { CountUp, Spark } from "@/components/ManagementDashboard/Primitives";

const cardBase =
  "relative flex min-h-0 flex-col rounded-2xl p-3 shadow-[0_1px_2px_rgba(15,23,42,.04),0_4px_16px_-6px_rgba(15,23,42,.08)]";
const card = `${cardBase} bg-white ring-1 ring-slate-200/70`;
const chip =
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold";
const tap =
  "cursor-pointer transition duration-150 hover:-translate-y-px hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";

export default function KpiCard({
  k,
  sc,
  run,
}: {
  k: Kpi;
  sc: Scale;
  run: number;
}) {
  return (
    <div
      tabIndex={0}
      title={k.label}
      className={`${card} ${tap} xl:col-span-2`}
    >
      <span
        className={`absolute right-3 top-3 ${chip} ${k.up ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}
      >
        ▲ {k.delta}
      </span>
      <p className="truncate text-[11px] font-medium text-slate-500">
        {k.label}
      </p>
      {k.planned != null && k.actual != null ? (
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
              Planned
            </span>
            <span className="text-lg font-extrabold tabular-nums tracking-tight 2xl:text-xl">
              <CountUp
                to={k.planned}
                pre={k.pre}
                suf={k.suf}
                dec={k.dec}
                run={run}
              />
            </span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
              Actual
            </span>
            <span className="text-lg font-extrabold tabular-nums tracking-tight 2xl:text-xl">
              <CountUp
                to={k.actual}
                pre={k.pre}
                suf={k.suf}
                dec={k.dec}
                run={run}
              />
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-baseline gap-1.5">
          <span className="text-xl font-extrabold tabular-nums tracking-tight 2xl:text-2xl">
            <CountUp
              to={k.scale ? sc(k.value) : k.value}
              pre={k.pre}
              suf={k.suf}
              dec={k.dec}
              run={run}
            />
          </span>
        </div>
      )}
      <p className="truncate text-[10px] text-slate-400">{k.sub}</p>
      <div className="mt-auto">
        <Spark data={k.spark} className={k.color} />
      </div>
    </div>
  );
}
