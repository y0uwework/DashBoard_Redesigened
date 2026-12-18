"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, LayoutGrid, Map as MapIcon } from "lucide-react";
import rawMap from "@/config/india-map.json";
import rawCityMap from "@/config/india-city-map.json";
import { ISLAND_STATES } from "@/config/india-cities.config";
import type { IndiaMapData, StateInfo, CityDot, IndiaMapProps } from "./types";

export type { StateInfo, CityDot } from "./types";

type Props = IndiaMapProps;

const MAP = rawMap as unknown as IndiaMapData;
const CITY_MAP = ((rawCityMap as unknown as { s: Record<string, { d: string; c: number[] | null }> }).s ?? {}) as Record<string, { d: string; c: [number, number] | null }>;
const GREY = "#eceef3";

const project = (lat: number, lng: number): [number, number] => {
  const { k, minx, miny, s } = MAP.proj;
  return [(lng * k - minx) * s, (-lat - miny) * s];
};

export default function IndiaMap(p: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const vbRef = useRef<number[]>([0, 0, MAP.w, MAP.h]);
  const raf = useRef(0);

  const [box, setBox] = useState<number[]>([0, 0, MAP.w, MAP.h]); // target viewBox (drives label size)
  const [ready, setReady] = useState(true); // labels appear after the zoom finishes
  const [hover, setHover] = useState<string | null>(null);
  const [tip, setTip] = useState({ x: 0, y: 0 });
  const [tick, setTick] = useState(0);
  const [internalView, setInternalView] = useState<"grid" | "map">(p.initialView ?? "grid");
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("indiaMapView");
      if (stored === "grid" || stored === "map") {
        if (p.onViewChange) p.onViewChange(stored);
        else setInternalView(stored);
      }
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const view = p.view ?? internalView;
  const setView = (v: "grid" | "map") => {
    if (p.onViewChange) p.onViewChange(v);
    else setInternalView(v);
    try {
      window.localStorage.setItem("indiaMapView", v);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    const onResize = () => setTick((t) => t + 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── zoom to the active region / state ──
  useEffect(() => {
    if (view !== "map") return;
    const svg = svgRef.current;
    if (!svg) return;
    const known = Object.keys(p.stateInfo);
    const names =
      p.level === 0
        ? known.filter((s) => !ISLAND_STATES.has(s))
        : p.level === 1
          ? known.filter(
              (s) =>
                p.stateInfo[s].region === p.activeRegion &&
                !ISLAND_STATES.has(s),
            )
          : [p.activeState!];
    const list = names.length
      ? names
      : known.filter((s) => p.stateInfo[s].region === p.activeRegion);

    let x0 = 1e9,
      y0 = 1e9,
      x1 = -1e9,
      y1 = -1e9;
    list.forEach((n) => {
      const b = pathRefs.current[n]?.getBBox();
      if (!b) return;
      x0 = Math.min(x0, b.x);
      y0 = Math.min(y0, b.y);
      x1 = Math.max(x1, b.x + b.width);
      y1 = Math.max(y1, b.y + b.height);
    });
    if (x1 < x0) return;
    let w = (x1 - x0) * 1.18,
      h = (y1 - y0) * 1.18;
    const ar = svg.clientWidth / svg.clientHeight || 1;
    if (w / h < ar) w = h * ar;
    else h = w / ar;
    const to = [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h];

    setReady(false);
    setBox(to);
    cancelAnimationFrame(raf.current);
    const from = vbRef.current.slice();
    const t0 = performance.now();
    const ease = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 650),
        e = ease(k);
      vbRef.current = from.map((f, i) => f + (to[i] - f) * e);
      svg.setAttribute("viewBox", vbRef.current.join(" "));
      if (k < 1) raf.current = requestAnimationFrame(step);
      else setReady(true);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [p.level, p.activeRegion, p.activeState, p.stateInfo, tick, view]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── per-state paint ──
  const paint = (name: string) => {
    const info = p.stateInfo[name];
    if (!info) return { fill: GREY, opacity: 1, clickable: false };
    const maxS =
      p.level >= 1
        ? Math.max(
            ...Object.values(p.stateInfo)
              .filter((i) => i.region === p.activeRegion)
              .map((i) => i.total),
          )
        : 1;
    if (p.level === 0)
      return { fill: info.color, opacity: 0.9, clickable: true };
    if (info.region !== p.activeRegion)
      return { fill: GREY, opacity: 1, clickable: false };
    if (p.level === 1)
      return {
        fill: info.color,
        opacity: 0.4 + (0.55 * info.total) / maxS,
        clickable: true,
      };
    return name === p.activeState
      ? { fill: info.color, opacity: 1, clickable: false }
      : { fill: info.color, opacity: 0.22, clickable: true };
  };

  const onClick = (name: string) => {
    const info = p.stateInfo[name];
    if (!info) return;
    if (p.level === 0) p.onRegion(info.region);
    else if (info.region === p.activeRegion && name !== p.activeState)
      p.onState(name);
  };

  // ── tooltip text ──
  const tipText = useMemo(() => {
    if (!hover) return null;
    const info = p.stateInfo[hover];
    if (!info) return { t: hover, s: "No sales assigned" };
    return p.level === 0
      ? { t: `${info.region} region`, s: p.format(p.regionTotals[info.region]) }
      : { t: hover, s: p.format(info.total) };
  }, [hover, p.level, p.stateInfo, p.regionTotals, p.format]); // eslint-disable-line react-hooks/exhaustive-deps

  const lit = new Set(p.highlight);
  if (hover && p.stateInfo[hover]) {
    if (p.level === 0)
      Object.entries(p.stateInfo).forEach(
        ([n, i]) => i.region === p.stateInfo[hover].region && lit.add(n),
      );
    else lit.add(hover);
  }

  const vw = box[2];
  const short = (v: number) => p.format(v).replace(" Lacs", "L");

  // labels
  const labels: {
    t: string;
    sub?: string;
    x: number;
    y: number;
    fs: number;
  }[] = [];
  if (ready) {
    if (p.level === 0) {
      Object.keys(p.regionTotals).forEach((r) => {
        const pts = Object.entries(p.stateInfo)
          .filter(([n, i]) => i.region === r && !ISLAND_STATES.has(n))
          .map(([n]) => MAP.s[n].c);
        if (!pts.length) return;
        labels.push({
          t: r,
          sub: short(p.regionTotals[r]),
          x: pts.reduce((a, q) => a + q[0], 0) / pts.length,
          y: pts.reduce((a, q) => a + q[1], 0) / pts.length,
          fs: vw / 46,
        });
      });
    } else if (p.level === 1) {
      Object.entries(p.stateInfo).forEach(([n, i]) => {
        if (i.region !== p.activeRegion) return;
        const b = pathRefs.current[n]?.getBBox();
        if (!b || b.width < vw * 0.11) return; // skip tiny states, the list has them
        labels.push({
          t: n,
          sub: short(i.total),
          x: MAP.s[n].c[0],
          y: MAP.s[n].c[1],
          fs: vw / 40,
        });
      });
    } else if (p.activeState) {
      labels.push({
        t: p.activeState,
        x: box[0] + box[2] / 2,
        y: box[1] + box[3] * 0.07,
        fs: vw / 30,
      });
    }
  }

  const maxCity = Math.max(1, ...p.cities.map((c) => c.total));

  // ── grid (cards) view data ──
  const gridItems = useMemo(() => {
    if (p.level === 0) {
      const regions = Object.keys(p.regionTotals)
        .map((r) => {
          const info = Object.values(p.stateInfo).find((i) => i.region === r);
          return {
            name: r,
            total: p.regionTotals[r],
            color: info?.color ?? "#4f46e5",
            onClick: () => p.onRegion(r),
            fullWidth: false,
          };
        })
        .sort((a, b) => b.total - a.total);
      regions.push({
        name: "Miscellaneous",
        total: 0,
        color: "#94a3b8",
        onClick: () => {},
        fullWidth: true,
      });
      return regions;
    }
    if (p.level === 1) {
      return Object.entries(p.stateInfo)
        .filter(([, i]) => i.region === p.activeRegion)
        .map(([name, i]) => ({
          name,
          total: i.total,
          color: i.color,
          onClick: () => p.onState(name),
          fullWidth: false,
        }))
        .sort((a, b) => b.total - a.total);
    }
    if (p.level === 2) {
      return p.cities
        .map((c) => ({
          name: c.name,
          total: c.total,
          color: c.color,
          onClick: () => p.onCity(c.name),
          fullWidth: false,
        }))
        .sort((a, b) => b.total - a.total);
    }
    return [];
  }, [
    p.level,
    p.regionTotals,
    p.stateInfo,
    p.activeRegion,
    p.cities,
    p.onRegion,
    p.onState,
    p.onCity,
  ]);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-gradient-to-br from-brand-100/60 to-white ${p.className ?? "h-[420px] sm:h-[520px]"}`}
    >
      {/* top-left header with title */}
      <div className="absolute left-3 top-3 z-20 flex items-center gap-2">
        <h2 className="text-sm font-semibold text-ink-900 sm:text-base">
          Regional Sales
        </h2>
        {view === "grid" && p.level > 0 && p.onBack && (
          <button
            type="button"
            onClick={p.onBack}
            aria-label="Back"
            className="flex size-7 items-center justify-center rounded-md border border-line bg-white/80 text-ink-500 backdrop-blur transition hover:bg-brand-100/50 hover:text-brand-600"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}
        {p.periodLabel && (
          <span className="rounded-md bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-600">
            {p.periodLabel}
          </span>
        )}
      </div>
      {/* top-right grid / map toggle */}
      <div className="absolute right-3 top-3 z-20 flex items-center gap-2 rounded-lg border border-line bg-white/80 p-0.5 backdrop-blur">
        <button
          type="button"
          onClick={() => setView("grid")}
          aria-label="Grid view"
          aria-pressed={view === "grid"}
          className={`flex size-7 items-center justify-center rounded-md transition ${
            view === "grid"
              ? "bg-brand-100 text-brand-600"
              : "text-ink-500 hover:bg-brand-100/50 hover:text-brand-600"
          }`}
        >
          <LayoutGrid className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => setView("map")}
          aria-label="Map view"
          aria-pressed={view === "map"}
          className={`flex size-7 items-center justify-center rounded-md transition ${
            view === "map"
              ? "bg-brand-100 text-brand-600"
              : "text-ink-500 hover:bg-brand-100/50 hover:text-brand-600"
          }`}
        >
          <MapIcon className="size-4" />
        </button>
      </div>

      {view === "grid" ? (
        <div className={`absolute inset-0 px-3 pb-3 pt-14 ${p.fillGrid ? "flex flex-col overflow-auto" : "overflow-auto"}`}>
          {gridItems.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-ink-500">
              No data
            </div>
          ) : (
            <div className={`grid gap-3 ${p.fillGrid ? "flex-1 grid-cols-2 auto-rows-fr" : "grid-cols-2 sm:grid-cols-3"}`}>
              {gridItems.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={item.onClick}
                  className={`flex flex-col gap-1 rounded-xl border border-line bg-white p-3 text-left shadow-sm transition hover:border-brand-300 hover:bg-brand-50 ${item.fullWidth ? "col-span-full" : ""}`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ background: item.color }}
                    />
                    <span className="truncate text-sm font-medium text-ink-900">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-base font-semibold text-ink-900">
                    {p.format(item.total)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${MAP.w} ${MAP.h}`}
            preserveAspectRatio="xMidYMid meet"
            className="size-full"
          >
            <g>
              {Object.entries(MAP.s).map(([name, s]) => {
                const { fill, opacity, clickable } = paint(name);
                const selected = p.level >= 2 && name === p.activeState;
                return (
                  <path
                    key={name}
                    ref={(el) => {
                      pathRefs.current[name] = el;
                    }}
                    d={s.d}
                    style={{
                      fill,
                      opacity,
                      cursor: clickable ? "pointer" : "default",
                    }}
                    className={`stroke-white transition-[fill,opacity,filter] duration-500 [stroke-linejoin:round] [vector-effect:non-scaling-stroke] ${
                      selected ? "!stroke-ink-900 stroke-[1.6]" : "stroke-1"
                    } ${lit.has(name) ? "[filter:brightness(.86)_saturate(1.2)]" : ""}`}
                    onMouseEnter={() => setHover(name)}
                    onMouseMove={(e) => {
                      const b = svgRef.current!.getBoundingClientRect();
                      setTip({
                        x: Math.min(e.clientX - b.left + 14, b.width - 160),
                        y: e.clientY - b.top + 14,
                      });
                    }}
                    onMouseLeave={() => setHover(null)}
                    onClick={() => onClick(name)}
                  />
                );
              })}
            </g>

            {/* city shapes / dots (state selected) */}
            {ready && p.level >= 2 && (
              <g>
                {p.cities.map((c) => {
                  const boundary = CITY_MAP[c.name];
                  const active = c.name === p.activeCity,
                    hot = c.name === p.highlightCity;
                  if (boundary) {
                    const [cx, cy] = boundary.c ?? project(c.lat, c.lng);
                    return (
                      <g
                        key={c.name}
                        className="cursor-pointer"
                        onClick={() => p.onCity(c.name)}
                      >
                        <path
                          d={boundary.d}
                          fill={active ? "#0f172a" : c.color}
                          fillOpacity={active ? 0.85 : hot ? 0.75 : 0.45}
                          stroke={active ? "#fff" : "#0f172a"}
                          strokeWidth={1.2}
                          className="transition-[fill,fill-opacity,stroke] duration-300"
                        />
                        <text
                          x={cx}
                          y={cy}
                          textAnchor="middle"
                          fontSize={vw / 62}
                          fontWeight={600}
                          className="pointer-events-none fill-ink-900 [paint-order:stroke]"
                          stroke="#fff"
                          strokeWidth={vw / 240}
                          strokeLinejoin="round"
                        >
                          {c.name}
                        </text>
                      </g>
                    );
                  }
                  const [x, y] = project(c.lat, c.lng);
                  const r = (vw / 120) * (0.8 + (0.9 * c.total) / maxCity);
                  return (
                    <g
                      key={c.name}
                      className="cursor-pointer"
                      onClick={() => p.onCity(c.name)}
                    >
                      {(active || hot) && (
                        <circle
                          cx={x}
                          cy={y}
                          r={r * 2.4}
                          fill={c.color}
                          opacity={0.25}
                          className="animate-ping [transform-box:fill-box] [transform-origin:center]"
                        />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r={r}
                        fill={active ? "#0f172a" : "#fff"}
                        stroke={active ? "#fff" : "#0f172a"}
                        strokeWidth={r * 0.35}
                      />
                      <text
                        x={x}
                        y={y - r * 1.8}
                        textAnchor="middle"
                        fontSize={vw / 62}
                        fontWeight={600}
                        className="pointer-events-none fill-ink-900 [paint-order:stroke]"
                        stroke="#fff"
                        strokeWidth={vw / 240}
                        strokeLinejoin="round"
                      >
                        {c.name}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* labels */}
            <g className="pointer-events-none">
              {labels.map((l) => (
                <text
                  key={l.t}
                  x={l.x}
                  y={l.y}
                  textAnchor="middle"
                  fontSize={l.fs}
                  fontWeight={600}
                  className="fill-ink-900 [paint-order:stroke]"
                  stroke="#fff"
                  strokeWidth={l.fs * 0.28}
                  strokeLinejoin="round"
                >
                  {l.t}
                  {l.sub && (
                    <tspan
                      x={l.x}
                      dy={l.fs * 1.2}
                      fontWeight={500}
                      className="fill-ink-500"
                    >
                      {l.sub}
                    </tspan>
                  )}
                </text>
              ))}
            </g>
          </svg>

          {hover && tipText && (
            <div
              className="pointer-events-none absolute rounded-lg bg-ink-900 px-2.5 py-1.5 text-xs text-white shadow-lg"
              style={{ left: tip.x, top: tip.y }}
            >
              <b>{tipText.t}</b>
              <div className="text-white/70">{tipText.s}</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
