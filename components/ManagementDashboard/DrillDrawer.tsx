"use client";

import { Drawer, COMPANIES, OWNERS, GRADS, initials } from "@/config/mdDashboardData";
const chip =
  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold";

export default function DrillDrawer({
  drawer,
  onClose,
}: {
  drawer: Drawer;
  onClose: () => void;
}) {
  const lvl = {
    crit: "bg-rose-50 text-rose-600",
    warn: "bg-amber-50 text-amber-600",
    ok: "bg-emerald-50 text-emerald-600",
  } as const;
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] transition-opacity ${drawer ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-white shadow-2xl transition-transform duration-300 sm:w-[420px] ${drawer ? "translate-x-0" : "translate-x-full"}`}
        aria-hidden={!drawer}
      >
        <div className="flex items-start justify-between border-b border-slate-100 p-4">
          <div>
            <h2 className="text-base font-bold tracking-tight">
              {drawer?.title}
            </h2>
            <p className="text-[11px] text-slate-400">
              {drawer?.count} records · showing latest 8
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ul className="flex-1 space-y-2 overflow-y-auto p-4">
          {drawer &&
            Array.from({ length: 8 }, (_, i) => {
              const co = COMPANIES[(i + drawer.title.length) % 10];
              const age = ((i * 7 + drawer.title.length) % 9) + 1;
              const l = age > 6 ? "crit" : age > 3 ? "warn" : "ok";
              return (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-xl p-2.5 ring-1 ring-slate-100 transition hover:bg-slate-50"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${GRADS[i % 5]} text-[11px] font-bold text-white`}
                  >
                    {initials(co)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">{co}</p>
                    <p className="text-[11px] text-slate-400">
                      {drawer.kind}-{10400 + i * 13} · {OWNERS[i % 5]}
                    </p>
                  </div>
                  <span className={`${chip} ${lvl[l]}`}>{age}d</span>
                </li>
              );
            })}
        </ul>
        <div className="border-t border-slate-100 p-3">
          <button className="w-full rounded-xl bg-indigo-600 py-2 text-xs font-semibold text-white hover:bg-indigo-500">
            Open full list in CRM
          </button>
        </div>
      </aside>
    </>
  );
}