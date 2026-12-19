import { ClipboardList } from "lucide-react";

export default function SalesOrders() {
  return (
    <div className="rounded-2xl border border-white/80 p-4 shadow-sm bg-gradient-to-br from-violet-100/70 via-violet-50 to-white transition hover:shadow-md flex flex-col h-full">
      <div className="flex items-center gap-3 justify-between">
        <div className="flex gap-2 items-center ">
          <div className="size-12 rounded-2xl bg-white shadow-md shadow-black/5 grid place-items-center text-brand-600">
            <ClipboardList className="size-6 stroke-[1.75]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ink-900">Sales Orders</h2>
            <p className="text-xs text-ink-500">This Month</p>
          </div>
        </div>
        <div className="text-2xl font-bold tracking-tight text-ink-900">
          455
        </div>
      </div>

      {/* <div className="mt-4 text-3xl font-bold tracking-tight text-ink-900">
        455
      </div> */}

      <div className="mt-auto flex justify-between border-t border-line/70 text-xs text-ink-500 pt-2">
        <span>Pending (FY)</span>
        <span className="font-semibold text-ink-900">311</span>
      </div>
    </div>
  );
}
