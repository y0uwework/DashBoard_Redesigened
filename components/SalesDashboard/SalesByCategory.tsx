"use client";

import { useState } from "react";
import { categories, type Category, type Group } from "@/config/sales-categories.config";

export default function SalesByCategory() {
  const [catIdx, setCatIdx] = useState(0);
  const cat: Category = categories[catIdx];

  return (
    <section className="rounded-2xl border border-line bg-white p-6 transition hover:shadow-md">
      <h2 className="text-xl font-semibold text-ink-900 mb-4">
        Sales by Category
      </h2>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {categories.map((c, i) => (
          <button
            key={c.name}
            onClick={() => setCatIdx(i)}
            className={`shrink-0 rounded-md px-3 py-1.5 text-left transition-colors duration-150 ${
              i === catIdx
                ? "bg-brand-600 text-white"
                : "bg-brand-100 text-ink-900 hover:bg-brand-100/70"
            }`}
          >
            <div className="text-sm font-semibold">{c.name}</div>
            <div
              className={`text-xs ${i === catIdx ? "text-white/80" : "text-ink-500"}`}
            >
              ₹ {c.m} Lacs / ₹ {c.fy} Lacs
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {cat.groups.length ? (
          cat.groups.map((g: Group) => (
            <div
              key={g.name}
              className="rounded-xl border border-line p-4 bg-gradient-to-r from-violet-50/70 to-white"
            >
              <div className="pb-2 mb-3 border-b border-line text-sm font-semibold text-ink-900">
                {g.name}{" "}
                <span className="text-brand-600">₹ {g.m} Lacs</span>{" "}
                <span className="font-normal text-ink-500">
                  / ₹ {g.fy} Lacs
                </span>
              </div>
              <div
                className={`grid grid-cols-1 gap-3 ${
                  g.items.length > 1 ? "sm:grid-cols-2" : "sm:grid-cols-1"
                }`}
              >
                {g.items.map(([n, m, fy]) => (
                  <div
                    key={n}
                    className="rounded-lg border border-line bg-white px-3 py-3 text-center"
                  >
                    <div className="text-xs font-semibold text-ink-900">
                      {n}
                    </div>
                    <div className="text-sm text-ink-500">
                      <b className="text-ink-900">₹ {m} Lacs</b> / ₹{" "}
                      {fy} Lacs
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-ink-500 xl:col-span-2">
            No group breakdown available for {cat.name}.
          </p>
        )}
      </div>
    </section>
  );
}