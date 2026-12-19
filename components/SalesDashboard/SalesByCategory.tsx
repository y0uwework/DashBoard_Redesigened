"use client";

import { useMemo, useState } from "react";
import { SALES_DATA } from "@/config/sales-by-category.config";
import type { Category, CategoryV, SalesByCategoryProps } from "./types";

// Re-export types so existing imports from this module keep working.
export type { Product, Group, Category } from "./types";
export { SALES_DATA };

// Group colours are by position: 1st group is always blue, 2nd green, etc.
const SEG = [
  { bar: "bg-sky-200 text-black", dot: "bg-sky-600" },
  { bar: "bg-emerald-200 text-black", dot: "bg-emerald-600" },
  { bar: "bg-amber-200 text-black", dot: "bg-amber-600" },
  { bar: "bg-violet-200 text-black", dot: "bg-violet-600" },
  { bar: "bg-slate-300 text-black", dot: "bg-slate-600" },
];

const fmtM = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const fmtFY = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 });

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const pct = (part: number, whole: number) =>
  whole > 0 ? (part / whole) * 100 : 0;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const segLabel = (name: string, p: number) =>
  p >= 20 ? `${name} ${Math.round(p)}%` : p >= 10 ? `${Math.round(p)}%` : "";

const enrich = (data: Category[]): CategoryV[] =>
  data.map((c) => {
    const groups = c.groups.map((g) => ({
      ...g,
      m: sum(g.products.map((p) => p.m)),
      fy: sum(g.products.map((p) => p.fy)),
    }));
    return {
      name: c.name,
      groups,
      m: sum(groups.map((g) => g.m)),
      fy: sum(groups.map((g) => g.fy)),
    };
  });

/* Column layout shared by header, category rows and detail rows,
   so every number lines up in one vertical grid. */
const COLS =
  "grid grid-cols-[88px_minmax(0,1fr)_60px_68px_44px] items-center gap-x-2";
const INNER =
  "col-span-4 grid grid-cols-[minmax(0,1fr)_60px_68px_44px] gap-x-2";

export default function SalesByCategory({
  data = SALES_DATA,
}: SalesByCategoryProps) {
  const cats = useMemo(() => enrich(data), [data]);
  const [open, setOpen] = useState<string | null>(null);
  const [highlighted, setHighlighted] = useState<Record<string, string | null>>(
    {},
  );

  const totalM = sum(cats.map((c) => c.m));
  const totalFY = sum(cats.map((c) => c.fy));

  const toggle = (name: string) =>
    setOpen((prev) => (prev === name ? null : name));

  return (
    <section className="rounded-lg border border-line bg-white p-3 max-h-[420px] sm:max-h-[520px] overflow-y-auto">
      {/* Title bar */}
      <div className="mb-1 flex items-baseline justify-between px-1">
        <h2 className="text-sm font-semibold text-red-500">
          Sales by category
        </h2>
        <div className="flex items-center gap-3 text-[11px] text-ink-500">
          <span>₹ Lacs · Month / FY</span>
          <button
            type="button"
            onClick={() => setOpen(open ? null : (cats[0]?.name ?? null))}
            className="rounded px-1.5 py-0.5 font-medium text-brand-600 hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            {open ? "Collapse all" : "Expand all"}
          </button>
        </div>
      </div>

      {/* Column header */}
      <div
        className={`${COLS} border-b border-line px-1 pb-1 text-[11px] text-ink-500`}
      >
        <span>Category</span>
        <span>Group share of FY</span>
        <span className="text-right">Month</span>
        <span className="text-right">FY</span>
        <span />
      </div>

      {cats.length === 0 && (
        <p className="py-4 text-center text-xs text-ink-500">
          No sales data available.
        </p>
      )}

      {/* Categories */}
      {cats.map((c) => {
        const isOpen = open === c.name;
        const panelId = `${slug(c.name)}-panel`;
        const activeGroup = highlighted[c.name] ?? null;
        const orderedGroups = activeGroup
          ? [
              ...c.groups.filter((g) => g.name === activeGroup),
              ...c.groups.filter((g) => g.name !== activeGroup),
            ]
          : c.groups;

        return (
          <div key={c.name} className="border-b border-line last:border-b-0">
            <button
              type="button"
              onClick={() => toggle(c.name)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className={`${COLS} w-full rounded-md px-1 py-1.5 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600`}
            >
              <span className="truncate text-xs font-semibold text-ink-900">
                {c.name}
              </span>

              {/* Composition strip */}
              <span className="flex h-5 gap-px overflow-hidden rounded">
                {c.fy > 0 ? (
                  c.groups.map((g, i) => {
                    const p = pct(g.fy, c.fy);
                    return (
                      <span
                        key={g.name}
                        role="button"
                        tabIndex={0}
                        title={`${g.name}: ₹ ${fmtFY.format(g.fy)} Lacs FY (${Math.round(p)}%)`}
                        style={{ flexGrow: g.fy, flexBasis: 0 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpen(c.name);
                          setHighlighted((prev) => ({
                            ...prev,
                            [c.name]: prev[c.name] === g.name ? null : g.name,
                          }));
                        }}
                        className={`flex min-w-0 cursor-pointer items-center truncate px-1.5 text-[11px] ${SEG[i % SEG.length].bar}`}
                      >
                        {segLabel(g.name, p)}
                      </span>
                    );
                  })
                ) : (
                  <span className="flex flex-1 items-center bg-slate-100 px-1.5 text-[11px] text-ink-500">
                    No sales yet
                  </span>
                )}
              </span>

              <span className="text-right text-xs font-medium tabular-nums text-ink-900">
                {fmtM.format(c.m)}
              </span>
              <span className="text-right text-xs tabular-nums text-ink-500">
                {fmtFY.format(c.fy)}
              </span>
              <span className="flex justify-end text-ink-500">
                <svg
                  viewBox="0 0 20 20"
                  className={`h-4 w-4 transition-transform duration-150 ${isOpen ? "rotate-90" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 4l6 6-6 6" />
                </svg>
              </span>
            </button>

            {/* Detail: groups → products */}
            {isOpen && (
              <div id={panelId} className="mb-1.5 px-1">
                <div className={`${COLS} h-5 text-[11px] text-ink-500`}>
                  <span />
                  <div className={INNER}>
                    <span className="pl-2">Group / product</span>
                    <span className="text-right">Month</span>
                    <span className="text-right">FY</span>
                    <span className="text-right">% cat.</span>
                  </div>
                </div>

                {orderedGroups.map((g, gi) => {
                  const colorIndex = c.groups.indexOf(g);
                  const isHighlighted = activeGroup === g.name;
                  return (
                    <div key={g.name}>
                      {/* Group row */}
                      <div className={`${COLS} mt-0.5`}>
                        <span />
                        <div
                          className={`${INNER} h-6 rounded text-xs font-medium text-ink-900 ${isHighlighted ? "bg-sky-100" : "bg-slate-50"}`}
                        >
                          <span className="flex items-center truncate pl-2">
                            <span
                              className={`mr-1.5 inline-block h-2 w-2 shrink-0 rounded-sm ${SEG[colorIndex % SEG.length].dot}`}
                            />
                            {g.name}
                          </span>
                          <span className="text-right tabular-nums">
                            {fmtM.format(g.m)}
                          </span>
                          <span className="text-right tabular-nums">
                            {fmtFY.format(g.fy)}
                          </span>
                          <span className="pr-1 text-right tabular-nums text-ink-500">
                            {Math.round(pct(g.fy, c.fy))}%
                          </span>
                        </div>
                      </div>

                      {/* Product rows */}
                      {g.products.map((p) => (
                        <div key={p.name} className={COLS}>
                          <span />
                          <div
                            className={`${INNER} h-6 text-xs text-ink-900 ${isHighlighted ? "bg-sky-100" : ""}`}
                          >
                            <span className="truncate border-l border-line pl-5">
                              {p.name}
                            </span>
                            <span className="text-right tabular-nums">
                              {fmtM.format(p.m)}
                            </span>
                            <span className="text-right tabular-nums text-ink-500">
                              {fmtFY.format(p.fy)}
                            </span>
                            <span className="pr-1 text-right tabular-nums text-ink-500">
                              {Math.round(pct(p.fy, c.fy))}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {/* Grand total */}
      {cats.length > 0 && (
        <div
          className={`${COLS} mt-1 border-t border-slate-300 px-1 pt-1.5 text-xs font-semibold text-ink-900`}
        >
          <span>Total</span>
          <span />
          <span className="text-right tabular-nums">{fmtM.format(totalM)}</span>
          <span className="text-right tabular-nums">
            {fmtFY.format(totalFY)}
          </span>
          <span />
        </div>
      )}
    </section>
  );
}
