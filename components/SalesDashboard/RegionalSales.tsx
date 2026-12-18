import { Map } from "lucide-react";
import { regions } from "@/config/regional-sales.config";

export default function RegionalSales() {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 transition hover:shadow-md">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-semibold text-ink-900">
          Regional Sales
        </h2>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-600">
            Current Month
          </span>
          <button className="flex items-center gap-1 rounded-md bg-brand-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-brand-500 transition-colors duration-150">
            <Map className="size-3" />
            India Map
          </button>
        </div>
      </div>
      <div className="space-y-5">
        {regions.map(([n, v, p, col]) => (
          <div key={n} className="flex items-center gap-3">
            <span className="flex w-20 items-center gap-2 text-sm font-medium text-ink-900">
              <span
                className="size-2 rounded-full"
                style={{ background: col }}
              />
              {n}
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-brand-100">
              <div
                className="h-full rounded-full"
                style={{ width: `${p}%`, background: col }}
              />
            </div>
            <span className="text-[11px] text-ink-500 w-9 text-right">
              {p}%
            </span>
            <span className="w-28 text-right text-sm font-semibold text-ink-900">
              ₹{v} Lacs
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}