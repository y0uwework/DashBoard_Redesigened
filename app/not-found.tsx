import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-1 min-w-0 flex-col items-center justify-center bg-gradient-to-b from-violet-50/70 to-white px-6 py-16 text-center">
      <div className="grid size-14 place-items-center rounded-2xl border border-copper-line bg-copper-soft text-copper">
        <Construction className="size-6 stroke-[1.75]" />
      </div>

      <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-400">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink-900">
        Page not made
      </h1>
      <p className="mt-2 max-w-sm text-sm text-ink-500">
        This page hasn&apos;t been built yet. Pick another option from the
        sidebar or head back to the Dashboard.
      </p>

      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#1E1B4B] to-[#4C1D95] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_16px_-4px_rgba(249,115,22,0.6)] transition-opacity duration-150 hover:opacity-90"
      >
        <ArrowLeft className="size-4 stroke-[1.75]" />
        Back to Dashboard
      </Link>
    </div>
  );
}
