import { ChevronDown } from "lucide-react";
import { kpiCards } from "@/config/kpi.config";
import type { KpiFooterItem } from "@/config/kpi.config";

const colorMap = {
  emerald: {
    gradient: "from-emerald-100/70 to-white",
    icon: "text-emerald-600",
  },
  pink: { gradient: "from-pink-100/80 to-white", icon: "text-pink-500" },
  orange: { gradient: "from-orange-100/70 to-white", icon: "text-accent-500" },
  violet: { gradient: "from-violet-100/80 to-white", icon: "text-brand-600" },
} as const;

function FooterItem({ item }: { item: KpiFooterItem }) {
  const toneClass =
    item.tone === "down" ? "text-xs font-semibold text-down" : "";
  return (
    <span className={`flex items-center gap-1 ${toneClass}`}>
      {item.dot && (
        <span
          className={`size-1.5 rounded-full ${
            item.dot === "up" ? "bg-up" : "bg-down"
          }`}
        />
      )}
      {item.chevronDown && <ChevronDown className="size-3" />}
      {item.bold ? (
        <b className="text-xs text-ink-900">{item.label}</b>
      ) : item.value ? (
        <>
          {item.label} <b className="ml-1 text-xs text-ink-900">{item.value}</b>
        </>
      ) : (
        item.label
      )}
    </span>
  );
}

export default function KpiRow2() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {kpiCards.map((card) => {
        const c = colorMap[card.color];
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className={`rounded-2xl border border-white/80 p-3 shadow-sm bg-gradient-to-r ${c.gradient} transition hover:shadow-md`}
          >
            <div className="flex items-center gap-3 justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <div className="size-9 rounded-lg bg-white shadow-md shadow-black/5 grid place-items-center shrink-0">
                  <Icon className={`size-4 stroke-[1.75] ${c.icon}`} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-ink-500 truncate">
                    {card.label}
                  </div>
                  <div className="text-lg font-bold text-ink-900 leading-tight">
                    {card.value}
                    {card.unit && (
                      <span className="text-xs font-normal text-ink-500">
                        {" "}
                        {card.unit}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              {(() => {
                const twoDetails =
                  !!(card.footer.left.value || card.footer.left.bold) &&
                  !!(card.footer.right.value || card.footer.right.bold);
                return twoDetails ? (
                  <div className="flex flex-col items-end gap-0.5 text-xs text-ink-500 shrink-0">
                    <FooterItem item={card.footer.left} />
                    <FooterItem item={card.footer.right} />
                  </div>
                ) : (
                  <div className="flex flex-col items-end text-xs text-ink-500 shrink-0">
                    <span>{card.footer.left.label}</span>
                    <FooterItem item={card.footer.right} />
                  </div>
                );
              })()}
            </div>
          </div>
        );
      })}
    </section>
  );
}
