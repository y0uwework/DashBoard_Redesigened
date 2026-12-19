"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import IndiaMap from "./IndiaMap";
import type { Customer, RegionSales, Node, StateInfo, CityDot, RegionalSalesProps, RegionalSalesRowProps } from "./types";


const sum = (n: Node[]) => n.reduce((a, x) => a + x.total, 0);
const byTotal = (a: Node, b: Node) => b.total - a.total;
const initials = (s: string) =>
  s
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
const lacs = (v: number) =>
  `₹${v.toLocaleString("en-IN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Lacs`;
const LEVELS = ["Regions", "States", "Cities", "Customers"];

function buildTree(data: RegionSales[]): Node {
  const regions = data
    .map<Node>((r) => {
      const states = r.states
        .map<Node>((s) => {
          const cities = s.cities
            .map<Node>((c) => {
              const cust = c.customers
                .map<Node>((x) => ({
                  name: x.name,
                  total: x.sales,
                  color: r.color,
                  customers: 1,
                  children: [],
                  customer: x,
                }))
                .sort(byTotal);
              return {
                name: c.name,
                total: sum(cust),
                color: r.color,
                customers: cust.length,
                children: cust,
                lat: c.lat,
                lng: c.lng,
              };
            })
            .sort(byTotal);
          return {
            name: s.name,
            total: sum(cities),
            color: r.color,
            customers: cities.reduce((a, c) => a + c.customers, 0),
            children: cities,
          };
        })
        .sort(byTotal);
      return {
        name: r.name,
        total: sum(states),
        color: r.color,
        customers: states.reduce((a, s) => a + s.customers, 0),
        children: states,
      };
    })
    .sort(byTotal);
  return {
    name: "India",
    total: sum(regions),
    color: "#4f46e5",
    customers: regions.reduce((a, r) => a + r.customers, 0),
    children: regions,
  };
}

// one list row (animated in + animated bar)
function Row({
  node,
  pct,
  index,
  leaf,
  onClick,
  onHover,
}: RegionalSalesRowProps) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <button
      type="button"
      disabled={leaf}
      onClick={onClick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      style={{ transitionDelay: `${index * 35}ms` }}
      className={`group flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition duration-300 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      } ${leaf ? "cursor-default" : "hover:bg-brand-100/50"}`}
    >
      {leaf ? (
        <span
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
          style={{ background: `${node.color}22`, color: node.color }}
        >
          {initials(node.name)}
        </span>
      ) : (
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ background: node.color }}
        />
      )}

      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium text-ink-900">
          {node.name}
        </div>
        {node.customer && (
          <div className="text-[11px] text-ink-500">
            {node.customer.orders} orders · last {node.customer.lastOrder}
          </div>
        )}
        <div className="mt-1.5 h-1.5 rounded-full bg-brand-100">
          <div
            className="h-full rounded-full transition-[width] duration-700 ease-out"
            style={{ width: shown ? `${pct}%` : 0, background: node.color }}
          />
        </div>
      </div>

      <span className="w-9 text-right text-[11px] text-ink-500">{pct}%</span>
      <span className="w-28 text-right text-sm font-semibold text-ink-900">
        {lacs(node.total)}
      </span>
      {!leaf && (
        <ChevronRight className="size-4 text-ink-500 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
      )}
    </button>
  );
}

// main component
export default function RegionalSales({
  data,
}: RegionalSalesProps) {
  const root = useMemo(() => buildTree(data), [data]);
  const [path, setPath] = useState<string[]>([]);
  const [hoverRow, setHoverRow] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [view, setView] = useState<"grid" | "map">("grid");
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("indiaMapView");
      if (stored === "grid" || stored === "map") setView(stored);
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    try {
      window.localStorage.setItem("indiaMapView", view);
    } catch {
      /* ignore */
    }
  }, [view]);

  // reset if the data (e.g. month filter) changes underneath us
  useEffect(() => setPath([]), [data]);
  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPath([]);
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded]);

  const level = path.length as 0 | 1 | 2 | 3;
  const nodeAt = (p: string[]) =>
    p.reduce<Node>((n, k) => n.children.find((c) => c.name === k) ?? n, root);
  const node = nodeAt(path);
  const parent = level ? nodeAt(path.slice(0, -1)) : null;
  const share = parent ? Math.round((node.total / parent.total) * 100) : 100;

  // data handed to the map
  const { stateInfo, regionTotals } = useMemo(() => {
    const si: Record<string, StateInfo> = {},
      rt: Record<string, number> = {};
    root.children.forEach((r) => {
      rt[r.name] = r.total;
      r.children.forEach(
        (s) =>
          (si[s.name] = { region: r.name, color: r.color, total: s.total }),
      );
    });
    return { stateInfo: si, regionTotals: rt };
  }, [root]);

  const cities: CityDot[] =
    level >= 2
      ? nodeAt(path.slice(0, 2)).children.map((c) => ({
          name: c.name,
          lat: c.lat!,
          lng: c.lng!,
          total: c.total,
          color: c.color,
        }))
      : [];

  // which map states to light up when a list row is hovered
  const highlight = !hoverRow
    ? []
    : level === 0
      ? Object.entries(stateInfo)
          .filter(([, i]) => i.region === hoverRow)
          .map(([n]) => n)
      : level === 1
        ? [hoverRow]
        : [];

  const crumbs = [
    ["India", [] as string[]] as const,
    ...path.map((p, i) => [p, path.slice(0, i + 1)] as const),
  ];
  const go = (p: string[]) => {
    setHoverRow(null);
    setPath(p);
    if (p.length > 0) setExpanded(true);
    else setExpanded(false);
  };
  const close = () => {
    setPath([]);
    setExpanded(false);
  };

  const mapProps = {
    level,
    activeRegion: path[0],
    activeState: path[1],
    activeCity: path[2],
    stateInfo,
    regionTotals,
    cities,
    highlight,
    highlightCity: level === 2 ? (hoverRow ?? undefined) : undefined,
    format: lacs,
    onRegion: (r: string) => go([r]),
    onState: (s: string) => go([stateInfo[s].region, s]),
    onCity: (c: string) => level >= 2 && go([...path.slice(0, 2), c]),
  };

  const panel = (
    <div className="flex min-h-0 flex-col">
      <nav className="mb-3 flex flex-wrap items-center gap-1 text-xs">
        {crumbs.map(([name, p], i) => (
          <span key={name} className="flex items-center gap-1">
            {i > 0 && <span className="text-ink-500">/</span>}
            <button
              onClick={() => go(p as string[])}
              className={`rounded-md px-1.5 py-0.5 font-medium transition ${
                i === crumbs.length - 1
                  ? "bg-brand-100 text-brand-600"
                  : "text-ink-500 hover:bg-brand-100/50 hover:text-brand-600"
              }`}
            >
              {name}
            </button>
          </span>
        ))}
      </nav>

      <div className="mb-4 rounded-xl bg-brand-100/50 p-4">
        <div className="text-xs font-medium uppercase tracking-wide text-ink-500">
          {level === 0 ? "Total sales" : `${node.name} sales`}
        </div>
        <div className="mt-1 text-2xl font-semibold text-ink-900">
          {lacs(node.total)}
        </div>
        <div className="mt-0.5 text-xs text-ink-500">
          {level === 0
            ? `${node.children.length} regions · ${node.customers} customers`
            : `${share}% of ${parent!.name} · ${node.customers} customer${node.customers === 1 ? "" : "s"}`}
        </div>
      </div>

      <div className="mb-1 px-1 text-[11px] font-medium uppercase tracking-wide text-ink-500">
        {LEVELS[level]} ({node.children.length})
      </div>
      <div className="flex-1 space-y-1 overflow-y-auto pr-1 max-h-[60vh]">
        {node.children.map((c, i) => (
          <Row
            key={`${path.join("/")}/${c.name}`}
            node={c}
            index={i}
            leaf={level === 3}
            pct={Math.round((c.total / node.total) * 100)}
            onClick={() => go([...path, c.name])}
            onHover={(on) => setHoverRow(on ? c.name : null)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* compact in-flow card: map only, no right-side data by default */}
      {/* <div> */}
        <IndiaMap {...mapProps} view={view} onViewChange={setView} fillGrid onBack={() => (level > 0 ? go(path.slice(0, -1)) : undefined)} />
      {/* </div> */}

      {/* expanded overlay: map + right-side data, high z-index, no page deformation */}
      {expanded &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 p-4"
            onClick={close}
          >
            <div
              className="relative flex h-[min(88vh,920px)] w-[min(1280px,96vw)] flex-col rounded-2xl bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {level > 0 && (
                    <button
                      onClick={() => go(path.slice(0, -1))}
                      aria-label="Back"
                      className="flex size-8 items-center justify-center rounded-lg border border-line text-ink-500 transition hover:bg-brand-100/50 hover:text-brand-600"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                  )}
                  <h2 className="text-xl font-semibold text-ink-900">Regional Sales</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={close}
                    aria-label="Close"
                    className="flex size-8 items-center justify-center rounded-lg border border-line text-ink-500 transition hover:bg-brand-100/50 hover:text-brand-600"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              <div className="grid min-h-0 flex-1 gap-6 lg:grid-cols-5">
                <div className="min-h-0 lg:col-span-3">
                  <IndiaMap {...mapProps} view={view} onViewChange={setView} className="h-full" onBack={() => level > 0 ? go(path.slice(0, -1)) : undefined} />
                </div>
                <div className="min-h-0 lg:col-span-2">{panel}</div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
