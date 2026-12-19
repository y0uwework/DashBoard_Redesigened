import { ChevronUp, TrendingUp } from "lucide-react";

export default function SalesPerformance() {
  return (
    <div className="md:col-span-2 rounded-2xl border border-white/80 p-4 shadow-sm bg-gradient-to-br from-orange-50 via-amber-50 to-white transition hover:shadow-md h-full flex flex-col">
      <div className="flex items-center gap-3">
        <div className="size-12 rounded-2xl bg-white shadow-md shadow-black/5 grid place-items-center text-accent-500">
          <TrendingUp className="size-6 stroke-[1.75]" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-ink-900">
            Sales Performance
          </h2>
          <p className="text-xs text-ink-500">Target vs achieved</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
        <div>
          <div className="flex justify-between text-sm text-ink-500">
            <span>Monthly Target</span>
            <span className="font-medium text-ink-900">₹40,645 L</span>
          </div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-ink-900">
              ₹8,956.84
            </span>
            <span className="text-xs text-ink-500">L</span>
            <span className="flex items-center gap-1 text-xs text-ink-500">
              <ChevronUp className="size-3 text-up" />
              22.0%
            </span>
          </div>
          <div className="mt-1 h-1.5 w-full rounded-full bg-brand-100">
            <div
              className="h-full rounded-full bg-accent-500"
              style={{ width: "22%" }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm text-ink-500">
            <span>Yearly Target</span>
            <span className="font-medium text-ink-900">₹487,730 L</span>
          </div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-ink-900">
              ₹1,07,024.70
            </span>
            <span className="text-xs text-ink-500">L</span>
            <span className="flex items-center gap-1 text-xs text-ink-500">
              <ChevronUp className="size-3 text-up" />
              21.9%
            </span>
          </div>
          <div className="mt-1 h-1.5 w-full rounded-full bg-brand-100">
            <div
              className="h-full rounded-full bg-brand-600"
              style={{ width: "21.9%" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}