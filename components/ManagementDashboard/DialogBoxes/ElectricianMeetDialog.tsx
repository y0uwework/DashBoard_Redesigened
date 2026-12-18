"use client";

import { useEffect } from "react";
import { DashboardData, fmt } from "@/config/mdDashboardData";

const MONTHS = ["Jul 2026", "Aug 2026", "Sep 2026", "Oct 2026", "Nov 2026", "Dec 2026"];

function fmtL(n: number) {
  return `₹${n.toFixed(1)} L`;
}

export function ElectricianMeetDialog({
  d,
  onClose,
}: {
  d: DashboardData;
  onClose: () => void;
}) {
  const meet = d.electricianMeet;
  const meets = meet.meets ?? [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const monthly = MONTHS.map((m) => {
    const rows = meets.filter((x) => x.month === m);
    return {
      month: m,
      plannedMeets: rows.length,
      heldMeets: rows.filter((x) => x.status === "held").length,
      plannedElec: rows.reduce((a, r) => a + r.plannedElectricians, 0),
      attendedElec: rows.reduce((a, r) => a + r.attendedElectricians, 0),
      plannedAmt: rows.reduce((a, r) => a + r.plannedAmount, 0),
      actualAmt: rows.reduce((a, r) => a + r.actualAmount, 0),
    };
  });

  const completion = meet.plannedMeets
    ? Math.round((meet.actualMeets / meet.plannedMeets) * 100)
    : 0;
  const attendance = meet.plannedElectricians
    ? Math.round((meet.actualElectricians / meet.plannedElectricians) * 100)
    : 0;
  const spend = meet.plannedAmount
    ? Math.round((meet.actualAmount / meet.plannedAmount) * 100)
    : 0;
  const avgPerMeet = meet.plannedMeets
    ? (meet.plannedElectricians / meet.plannedMeets).toFixed(1)
    : "0";
  const costPerAttended =
    meet.actualElectricians > 0
      ? ((meet.actualAmount * 100000) / meet.actualElectricians).toFixed(0)
      : "0";
  const bestMeet = meets
    .filter((m) => m.status === "held")
    .sort(
      (a, b) =>
        b.attendedElectricians / (b.plannedElectricians || 1) -
        a.attendedElectricians / (a.plannedElectricians || 1),
    )[0];
  const topCityMap = new Map<string, number>();
  meets.forEach((m) => {
    if (m.status === "held")
      topCityMap.set(
        m.city,
        (topCityMap.get(m.city) ?? 0) + m.attendedElectricians,
      );
  });
  const topCity = [...topCityMap.entries()].sort((a, b) => b[1] - a[1])[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 p-4">
          <div>
            <h2 className="text-base font-bold tracking-tight text-slate-900">
              Electrician meets · detailed
            </h2>
            <p className="text-[11px] text-slate-400">
              {meet.plannedMeets} planned · {meet.actualMeets} held ·{" "}
              {meets.length} records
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

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          <section>
            <h3 className="mb-2 text-[12px] font-semibold text-slate-700">
              Summary
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Planned meets", fmt(meet.plannedMeets)],
                ["Meets held", fmt(meet.actualMeets)],
                ["Planned electricians", fmt(meet.plannedElectricians)],
                ["Attended electricians", fmt(meet.actualElectricians)],
                ["Planned amount", fmtL(meet.plannedAmount)],
                ["Total spent", fmtL(meet.actualAmount)],
                ["Meet completion", `${completion}%`],
                ["Attendance rate", `${attendance}%`],
              ].map(([l, v]) => (
                <div
                  key={l}
                  className="rounded-lg bg-slate-50 px-2.5 py-2 ring-1 ring-slate-100"
                >
                  <p className="text-[9px] font-semibold text-slate-400">{l}</p>
                  <p className="mt-0.5 text-sm font-extrabold tabular-nums text-slate-800">
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-1 flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-600">Spend vs planned</span>
              <span className="font-bold text-emerald-700">{spend}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${Math.min(100, spend)}%` }}
              />
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-[12px] font-semibold text-slate-700">
              Meets planned by month
            </h3>
            <div className="overflow-x-auto rounded-xl ring-1 ring-slate-100">
              <table className="w-full text-[11px]">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-2 py-1.5 text-left font-semibold">Month</th>
                    <th className="px-2 py-1.5 text-right font-semibold">Planned</th>
                    <th className="px-2 py-1.5 text-right font-semibold">Held</th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Electricians planned
                    </th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Attended
                    </th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Planned amt
                    </th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Spent
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {monthly.map((m) => (
                    <tr key={m.month} className="border-t border-slate-100">
                      <td className="px-2 py-1.5 font-semibold text-slate-700">
                        {m.month}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums">
                        {m.plannedMeets}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums text-emerald-700">
                        {m.heldMeets}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums">
                        {m.plannedElec}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums text-emerald-700">
                        {m.attendedElec}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums">
                        ₹{m.plannedAmt.toFixed(1)}L
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums text-emerald-700">
                        ₹{m.actualAmt.toFixed(1)}L
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t border-slate-200 bg-slate-50 font-bold">
                    <td className="px-2 py-1.5">Total</td>
                    <td className="px-2 py-1.5 text-right tabular-nums">
                      {meet.plannedMeets}
                    </td>
                    <td className="px-2 py-1.5 text-right tabular-nums text-emerald-700">
                      {meet.actualMeets}
                    </td>
                    <td className="px-2 py-1.5 text-right tabular-nums">
                      {meet.plannedElectricians}
                    </td>
                    <td className="px-2 py-1.5 text-right tabular-nums text-emerald-700">
                      {meet.actualElectricians}
                    </td>
                    <td className="px-2 py-1.5 text-right tabular-nums">
                      ₹{meet.plannedAmount.toFixed(1)}L
                    </td>
                    <td className="px-2 py-1.5 text-right tabular-nums text-emerald-700">
                      ₹{meet.actualAmount.toFixed(1)}L
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-[12px] font-semibold text-slate-700">
              Meet-wise detail
            </h3>
            <div className="max-h-64 overflow-y-auto rounded-xl ring-1 ring-slate-100">
              <table className="w-full text-[11px]">
                <thead className="sticky top-0 bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-2 py-1.5 text-left font-semibold">Meet</th>
                    <th className="px-2 py-1.5 text-left font-semibold">Date</th>
                    <th className="px-2 py-1.5 text-left font-semibold">Status</th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Planned E.
                    </th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Attended
                    </th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Plan amt
                    </th>
                    <th className="px-2 py-1.5 text-right font-semibold">
                      Spent
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {meets.map((m) => (
                    <tr key={m.id} className="border-t border-slate-100">
                      <td className="px-2 py-1.5">
                        <p className="font-semibold text-slate-700">{m.city}</p>
                        <p className="text-[9px] text-slate-400">{m.id}</p>
                      </td>
                      <td className="px-2 py-1.5 tabular-nums text-slate-500">
                        {m.date}
                      </td>
                      <td className="px-2 py-1.5">
                        <span
                          className={`inline-flex rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                            m.status === "held"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {m.status === "held" ? "Held" : "Planned"}
                        </span>
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums">
                        {m.plannedElectricians}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums text-emerald-700">
                        {m.attendedElectricians}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums">
                        ₹{m.plannedAmount.toFixed(1)}L
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums text-emerald-700">
                        {m.status === "held"
                          ? `₹${m.actualAmount.toFixed(1)}L`
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-[12px] font-semibold text-slate-700">
              Insights
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                ["Avg electricians per meet", avgPerMeet],
                ["Cost per attended electrician", `₹${fmt(Number(costPerAttended))}`],
                [
                  "Best attended meet",
                  bestMeet
                    ? `${bestMeet.city} (${Math.round(
                        (bestMeet.attendedElectricians /
                          bestMeet.plannedElectricians) *
                          100,
                      )}%)`
                    : "—",
                ],
                [
                  "Top city by attendance",
                  topCity ? `${topCity[0]} (${topCity[1]})` : "—",
                ],
                ["Held vs planned meets", `${meet.actualMeets} / ${meet.plannedMeets}`],
                ["Spend efficiency", `${spend}%`],
              ].map(([l, v]) => (
                <div
                  key={l}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-2 ring-1 ring-slate-100"
                >
                  <span className="text-[10px] text-slate-500">{l}</span>
                  <span className="text-[11px] font-bold tabular-nums text-slate-800">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="border-t border-slate-100 p-3">
          <button
            onClick={onClose}
            className="w-full rounded-xl bg-indigo-600 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ElectricianMeetDialog;
