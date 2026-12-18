"use client";

import { useEffect, useRef } from "react";
import { ChevronUp } from "lucide-react";
import { Chart, registerables } from "chart.js";

import {
  months,
  thisFY,
  lastFY,
  deltas,
  num,
} from "@/config/monthly-sales.config";

Chart.register(...registerables);

export default function MonthlySales() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bestThisFY = thisFY.indexOf(Math.max(...thisFY));
  const bestLastFY = lastFY.indexOf(Math.max(...lastFY));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const g = ctx.createLinearGradient(0, 0, 0, 340);
    g.addColorStop(0, "#6D28D926");
    g.addColorStop(1, "#6D28D900");
    const best = bestThisFY;

    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: months,
        datasets: [
          {
            type: "bar",
            label: "Monthly Sales",
            data: thisFY,
            backgroundColor: thisFY.map((_, i) =>
              i === best ? "#F97316" : "#A78BFA66",
            ),
            borderRadius: { topLeft: 6, topRight: 6 },
            barPercentage: 0.7,
            order: 3,
          },
          {
            type: "line",
            label: "This FY Monthly",
            data: thisFY,
            borderColor: "#6D28D9",
            backgroundColor: g,
            fill: true,
            tension: 0.4,
            borderWidth: 1.5,
            pointRadius: 3.5,
            pointBackgroundColor: "#fff",
            pointBorderColor: "#6D28D9",
            pointBorderWidth: 1.5,
            pointHoverRadius: 6,
            order: 1,
          },
          {
            type: "line",
            label: "Last FY 2025–2026",
            data: lastFY,
            borderColor: "#F97316",
            borderDash: [5, 4],
            tension: 0.4,
            borderWidth: 1.5,
            pointRadius: 3.5,
            pointBackgroundColor: "#fff",
            pointBorderColor: "#F97316",
            pointBorderWidth: 1.5,
            pointHoverRadius: 6,
            order: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#fff",
            titleColor: "#0F0F1A",
            bodyColor: "#0F0F1A",
            borderColor: "#E5E7EB",
            borderWidth: 1,
            padding: 10,
            cornerRadius: 12,
            usePointStyle: true,
            boxPadding: 4,
            callbacks: {
              label: (c) => ` ${c.dataset.label}: ₹${num(c.parsed.y ?? 0)} L`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: "#6B7280", font: { size: 11 } },
          },
          y: {
            beginAtZero: true,
            border: { display: false },
            grid: { color: "#E5E7EB" },
            title: {
              display: true,
              text: "Monthly (₹ L)",
              color: "#6B7280",
              font: { size: 10 },
            },
            ticks: {
              color: "#6B7280",
              font: { size: 11 },
              callback: (v) => "₹" + Number(v).toLocaleString("en-IN") + " L",
            },
          },
        },
      },
    });

    return () => chart.destroy();
  }, [bestThisFY]);

  return (
    <div className="xl:col-span-2 rounded-2xl border border-line bg-white p-6 transition hover:shadow-md">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-ink-500 items-center gap-2  ">
          <div className="mt-1 text-2xl font-bold text-red-500">
            ₹ 107,024.70 L
          </div>
          <div className="text-xs text-ink-500">FY 2026–2027</div>
        </span>

        <span className="text-xs text-ink-500 flex flex-col-reverse  items-end">
          <div>Last FY </div>
          <div className="mt-1 text-2xl font-bold text-orange-500">
            ₹62,185.5 L
          </div>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-4">
        <div>
          <div className="mb-3 flex flex-wrap gap-4 text-xs text-ink-500">
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-sm bg-brand-400" />
              Monthly Sales (₹ L)
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full border-2 border-brand-600" />
              This FY Monthly (₹ L)
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full border-2 border-accent-500" />
              Last FY 2025–2026 (₹ L)
            </span>
          </div>

          <div className="relative h-[340px]">
            <canvas ref={canvasRef} />
          </div>
        </div>

        <div className="space-y-3">
          <div className="mt-3 flex items-center justify-center gap-1 rounded-lg bg-blue-300 text-black py-1.5 text-sm font-semibold">
            <ChevronUp className="size-3 text-blue-95000" /> 72.1%
            <span className="text-[10px] font-normal ">vs Last FY</span>
          </div>

          <div className="rounded-xl border border-line overflow-hidden">
            <div className="grid grid-cols-[40px_1fr_1fr] px-3 py-2 text-[10px] font-semibold uppercase text-ink-500 border-b border-line">
              <span />
              <span>This FY</span>
              <span className="text-right">Last FY</span>
            </div>
            <div className="max-h-[250px] overflow-y-auto">
              {months
                .map((m, i) => months.length - 1 - i)
                .map((i) => {
                  const m = months[i];
                  const up = deltas[i] >= 0;
                  return (
                    <div
                      key={m}
                      className="px-3 py-2 border-b border-line last:border-0"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-ink-900">
                          {m.slice(0, 3)}
                        </span>
                        <span
                          className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                            up ? "bg-green-100 text-up" : "bg-red-100 text-down"
                          }`}
                        >
                          {up ? "▲" : "▼"} {Math.abs(deltas[i])}%
                        </span>
                      </div>
                      <div className="mt-1 grid grid-cols-2 gap-1.5 text-[11px]">
                        <span
                          className={`rounded-md px-1.5 py-1 text-center ${
                            i === bestThisFY
                              ? "bg-[#A78BFA] font-semibold text-white"
                              : "bg-brand-50 font-semibold text-brand-600"
                          }`}
                        >
                          ₹{num(thisFY[i])} L
                        </span>
                        <span
                          className={`rounded-md px-1.5 py-1 text-center ${
                            i === bestLastFY
                              ? "bg-[#F97316] font-semibold text-white"
                              : "bg-gray-100 text-ink-500"
                          }`}
                        >
                          ₹{num(lastFY[i])} L
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
