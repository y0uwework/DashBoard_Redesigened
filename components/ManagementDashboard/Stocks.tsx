"use client";
import { useState } from "react";
import { STAGES, FAMILIES, STOCK_ROWS } from "@/config/StockConfig";

const total = (list: { value?: string | number }[]) =>
  list.reduce((sum, r) => sum + Number(r.value || 0), 0);
const money = (v: number) =>
  v >= 1e7 ? `₹${(v / 1e7).toFixed(2)} Cr` : `₹${(v / 1e5).toFixed(1)} L`;
export default function StockStageCards({ rows = STOCK_ROWS }) {
  const [family, setFamily] = useState("All");
  const [open, setOpen] = useState<string | null>(null);

  const data =
    family === "All"
      ? rows
      : rows.filter((r: { family: string }) => r.family === family);
  const stage = STAGES.find((s: { key: string }) => s.key === open);
  const items = data.filter((r: { stage: string }) => r.stage === open);
  const depots = [...new Set(items.map((r) => r.depot))]
    .map((name) => {
      const list = items.filter((r: { depot: string }) => r.depot === name);
      return { name, list, value: total(list) };
    })
    .sort((a, b) => b.value - a.value);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-medium text-slate-800">Stock by stage</h2>
        <div className="flex gap-1">
          {FAMILIES.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={family === f}
              onClick={() => setFamily(f)}
              className={`rounded-full px-2.5 py-0.5 text-xs ${family === f ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {STAGES.map((s) => {
          const list = data.filter((r: { stage: string }) => r.stage === s.key);
          return (
            <button
              key={s.key}
              type="button"
              aria-expanded={open === s.key}
              onClick={() => setOpen(open === s.key ? null : s.key)}
              className={`rounded-lg px-3 py-2 text-left transition hover:-translate-y-0.5 ${s.card} ${open === s.key ? "ring-2" : ""}`}
            >
              <span className="block text-xs">{s.label}</span>
              <span className="block text-2xl font-semibold">
                {money(total(list))}
              </span>
              <span className="block text-xs opacity-70">
                {new Set(list.map((r) => r.depot)).size} locations
              </span>
            </button>
          );
        })}
      </div>

      {stage && (
        <div className="mt-3 max-h-64 space-y-3 overflow-y-auto">
          {depots.length === 0 && (
            <p className="text-xs text-slate-500">No stock here</p>
          )}
          {depots.map(
            (d: { name: string; list: typeof items; value: number }) => (
              <div key={d.name}>
                <div className="flex justify-between text-xs font-medium text-slate-800">
                  <span>{d.name}</span>
                  <span>{money(d.value)}</span>
                </div>
                <div className="my-1 h-1.5 rounded-full bg-slate-100">
                  <div
                    className={`h-1.5 rounded-full ${stage.bar}`}
                    style={{
                      width: `${(d.value / (total(items) || 1)) * 100}%`,
                    }}
                  />
                </div>
                <ul>
                  {d.list.map(
                    (
                      r: {
                        item: string;
                        qty: string | number;
                        unit: string;
                        value?: string | number;
                      },
                      i,
                    ) => (
                      <li
                        key={i}
                        className="grid grid-cols-[1fr_auto_5rem] gap-3 py-0.5 text-xs text-slate-600"
                      >
                        <span className="truncate">{r.item}</span>
                        <span>
                          {Number(r.qty).toLocaleString("en-IN")} {r.unit}
                        </span>
                        <span className="text-right">
                          {money(Number(r.value || 0))}
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ),
          )}
        </div>
      )}
    </section>
  );
}
