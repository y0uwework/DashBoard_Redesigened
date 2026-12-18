"use client";

import { useState } from "react";
import { DashboardData } from "@/config/mdDashboardData";
import { CountUp } from "@/components/ManagementDashboard/Primitives";
import { ElectricianMeetDialog } from "@/components/ManagementDashboard/DialogBoxes/ElectricianMeetDialog";

const cardBase =
  "relative flex min-h-0 flex-col rounded-2xl p-2.5 shadow-[0_1px_2px_rgba(15,23,42,.04),0_4px_16px_-6px_rgba(15,23,42,.08)]";

export default function ElectricianMeetCard({
  d,
  run,
}: {
  d: DashboardData;
  run: number;
}) {
  const [open, setOpen] = useState(false);
  const meet = d.electricianMeet;
  const amountProgress = meet.plannedAmount
    ? Math.min(100, (meet.actualAmount / meet.plannedAmount) * 100)
    : 0;

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className={`${cardBase} col-span-2 cursor-pointer overflow-hidden bg-blue-950 text-white transition hover:ring-2 hover:ring-blue-300/40 sm:col-span-4 xl:col-span-4`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-white">Electrician meets</p>
          </div>
          <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
            {amountProgress.toFixed(0)}% of planned spend
          </div>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-2">
            <p className="text-[10px] font-semibold text-slate-300">Planned</p>
            <div className="mt-1 grid grid-cols-2 gap-1">
              <div>
                <p className="text-lg font-bold leading-tight tabular-nums">
                  <CountUp to={meet.plannedMeets} run={run} />
                </p>
                <p className="text-[9px] leading-tight text-slate-400">meetings</p>
              </div>
              <div>
                <p className="text-lg font-bold leading-tight tabular-nums">
                  <CountUp to={meet.plannedElectricians} run={run} />
                </p>
                <p className="text-[9px] leading-tight text-slate-400">
                  electricians planned
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-2">
            <p className="text-[10px] font-semibold text-emerald-200">
              Held · attended
            </p>
            <div className="mt-1 grid grid-cols-2 gap-1">
              <div>
                <p className="text-lg font-bold leading-tight tabular-nums">
                  <CountUp to={meet.actualMeets} run={run} />
                </p>
                <p className="text-[9px] leading-tight text-emerald-100">
                  meetings held
                </p>
              </div>
              <div>
                <p className="text-lg font-bold leading-tight tabular-nums">
                  <CountUp to={meet.actualElectricians} run={run} />
                </p>
                <p className="text-[9px] leading-tight text-emerald-100">
                  electricians attended
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2 rounded-lg bg-white px-2.5 py-1.5 text-slate-950">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[9px] font-semibold text-slate-500">
                Planned total
              </p>
              <p className="mt-0.5 text-base font-extrabold leading-tight tabular-nums">
                <CountUp to={meet.plannedAmount} pre="₹" suf=" L" dec={1} run={run} />
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-semibold text-emerald-700">
                Total spent
              </p>
              <p className="mt-0.5 text-base font-extrabold leading-tight tabular-nums text-emerald-700">
                <CountUp to={meet.actualAmount} pre="₹" suf=" L" dec={1} run={run} />
              </p>
            </div>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: `${amountProgress}%` }}
            />
          </div>
        </div>
      </div>
      {open && <ElectricianMeetDialog d={d} onClose={() => setOpen(false)} />}
    </>
  );
}
