"use client";

import {
  DashboardData,
  OpenFn,
  Scale,
  fmt,
  GRADS,
  initials,
} from "@/config/mdDashboardData";
const cardBase =
  "relative flex min-h-0 flex-col rounded-2xl p-3 shadow-[0_1px_2px_rgba(15,23,42,.04),0_4px_16px_-6px_rgba(15,23,42,.08)]";
const card = `${cardBase} bg-white ring-1 ring-slate-200/70`;
const ttl = "text-[13px] font-semibold tracking-tight text-slate-800";
const sub = "text-[11px] text-slate-400";
const chip =
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold";
const tap =
  "cursor-pointer transition duration-150 hover:-translate-y-px hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400";

export default function FieldOps({
  d,
  sc,
  open,
}: {
  d: DashboardData;
  sc: Scale;
  open: OpenFn;
}) {
  const tot = d.attendance.reduce((a, r) => a + r.count, 0);
  const mx = Math.max(...d.heat);
  const dot = {
    active: "bg-emerald-500",
    low: "bg-amber-400",
    absent: "bg-rose-500",
  } as const;
  const label = {
    active: "Active",
    low: "Low activity",
    absent: "Absent",
  } as const;
  const tone = {
    active: "text-emerald-600",
    low: "text-amber-600",
    absent: "text-rose-600",
  } as const;
  let off = 0;
  return (
    <article className={`${card} overflow-hidden md:col-span-3 lg:col-span-5`}>
      <div className="mb-1.5 flex shrink-0 items-start justify-between">
        <div>
          <h3 className={ttl}>Field operations</h3>
          <p className={sub}>Attendance, visits &amp; who is doing what</p>
        </div>
        <span className={`${chip} bg-teal-50 text-teal-700`}>
          {Math.round((d.attendance[0].count / tot) * 100)}% present
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-5 sm:grid-rows-[minmax(0,1fr)]">
        <div className="flex flex-col items-center justify-center gap-1.5 sm:col-span-2 sm:min-h-0">
          <div className="relative h-16 w-16 [@media(max-height:820px)]:h-12 [@media(max-height:820px)]:w-12 2xl:h-20 2xl:w-20">
            <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15.9"
                fill="none"
                stroke="#f1f5f9"
                strokeWidth="4"
              />
              {d.attendance.map((r) => {
                const p = (r.count / tot) * 100,
                  o = off;
                off += p;
                return (
                  <circle
                    key={r.label}
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke={r.color}
                    strokeWidth="4"
                    strokeDasharray={`${p - 1} ${101 - p}`}
                    strokeDashoffset={-o}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm font-extrabold leading-none [@media(max-height:820px)]:text-[11px]">
                {d.attendance[0].count}
              </span>
              <span className="text-[9px] text-slate-400 [@media(max-height:820px)]:hidden">
                of {tot} in field
              </span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-x-2 gap-y-0.5 text-[10px]">
            {d.attendance.map((r) => (
              <span key={r.label} className="flex items-center gap-1">
                <i
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: r.color }}
                />
                {r.label} <b>{r.count}</b>
              </span>
            ))}
          </div>
          <div className="w-full">
            <div className="mb-0.5 flex justify-between text-[10px] text-slate-400">
              <span>Visits by hour</span>
              <span className="font-semibold text-slate-600">
                {sc(d.visits.done)} / {sc(d.visits.planned)} visits
              </span>
            </div>
            <div className="grid grid-cols-10 gap-0.5">
              {d.heat.map((v, i) => (
                <div
                  key={i}
                  title={`${9 + i}:00 · ${v} visits`}
                  className="h-4 rounded bg-indigo-500 [@media(max-height:820px)]:h-3"
                  style={{ opacity: 0.12 + (v / mx) * 0.88 }}
                />
              ))}
            </div>
            <div className="mt-0.5 flex justify-between text-[9px] text-slate-400">
              <span>9a</span>
              <span>1p</span>
              <span>6p</span>
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-col sm:col-span-3">
          <p className="mb-1 shrink-0 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Salesperson activity
          </p>
          <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain pr-0.5">
            {d.reps.map((r, i) => (
              <li key={r.name} className="shrink-0">
                <button
                  onClick={() =>
                    open(`${r.name} · visits`, sc(r.visits), "REP")
                  }
                  className={`${tap} relative flex w-full shrink-0 items-center gap-2 overflow-hidden rounded-lg px-2 py-1.5 text-left ring-1 ring-slate-100`}
                >
                  <span
                    className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${GRADS[i % 5]} text-[10px] font-bold text-white`}
                  >
                    {initials(r.name)}
                    <i
                      className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${dot[r.status]}`}
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
                    <span className="flex items-baseline justify-between gap-1.5 text-[11px] font-semibold leading-none">
                      <span className="truncate">{r.name}</span>
                      <span className="shrink-0 tabular-nums">
                        {sc(r.visits)}
                        <span className="font-medium text-slate-300">
                          /{sc(r.planned)}
                        </span>
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] leading-none">
                      <span className={`shrink-0 font-medium ${tone[r.status]}`}>
                        {label[r.status]}
                      </span>
                      <span className="h-1 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <i
                          className={`block h-full rounded-full ${dot[r.status]}`}
                          style={{
                            width: `${Math.min(100, (r.visits / r.planned) * 100)}%`,
                          }}
                        />
                      </span>
                      <span className="shrink-0 text-slate-400">
                        {sc(r.orders)} orders
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
