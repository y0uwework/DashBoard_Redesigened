import { ChevronUp, TrendingUp } from "lucide-react";

export default function SalesPerformance() {
  return (
    <div className="md:col-span-2 rounded-2xl border border-white/80 shadow-sm bg-gradient-to-br from-orange-50 via-amber-50 to-white transition hover:shadow-md h-full flex flex-col">
      <div className="flex items-center gap-4 flex-1">
        {/* <div className="flex items-center gap-3 shrink-0">
          <div className="size-9 rounded-xl bg-white shadow-md shadow-black/5 grid place-items-center text-accent-500">
            <TrendingUp className="size-4 stroke-[1.75]" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink-900">
              Sales Performance
            </h2>
            <p className="text-xs text-ink-500">Target vs achieved</p>
          </div>
        </div> */}

        <div className="grid grid-cols-2 border border-line/70 rounded-lg overflow-hidden text-xs flex-1">
          <div className="bg-brand-50 px-2 py-1 font-semibold text-ink-900 border-b border-r border-line/70">
            Monthly Target
          </div>
          <div className="bg-brand-50 px-2 py-1 font-semibold text-ink-900 border-b border-line/70">
            Yearly Target
          </div>

          <div className="px-2 py-1 border-b border-r border-line/70 flex justify-between items-center">
            <div className="text-ink-500 font-semibold">Target</div>
            <div className="font-medium text-red-800">₹40,645 L</div>
          </div>
          <div className="px-2 py-1 border-b border-line/70 flex justify-between items-center">
            <div className="text-ink-500 font-semibold">Target</div>
            <div className="font-medium text-red-800">₹487,730 L</div>
          </div>

          <div className="px-2 py-1 border-r border-line/70 flex justify-between items-center">
            <div className="text-ink-500 font-semibold">Achieved</div>
            <div className="flex items-center gap-1 font-bold text-green-600">
              ₹8,956.84 L
              <span className="flex items-center gap-0.5 text-ink-500">
                <ChevronUp className="size-3 text-up" />
                22.0%
              </span>
            </div>
          </div>
          <div className="px-2 py-1 flex justify-between items-center">
            <div className="text-ink-500 font-semibold">Achieved</div>
            <div className="flex items-center gap-1 font-bold text-green-600">
              ₹1,07,024.70 L
              <span className="flex items-center gap-0.5 text-ink-500">
                <ChevronUp className="size-3 text-up" />
                21.9%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
