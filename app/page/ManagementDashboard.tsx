"use client";

import {
  mockData,
  type DashboardData,
  Range,
  OpenFn,
  Scale,
  Drawer,
  RANGE_SCALE,
} from "@/config/mdDashboardData";
import { useCallback, useEffect, useState } from "react";
import Header from "@/components/ManagementDashboard/Header";
import ElectricianMeetCard from "@/components/ManagementDashboard/ElectricianMeetCard";
import KpiCard from "@/components/ManagementDashboard/KpiCard";
import LeadFunnel from "@/components/ManagementDashboard/LeadFunnel";
import SoPipeline from "@/components/ManagementDashboard/SoPipeline";
import Attention from "@/components/ManagementDashboard/Attention";
import Stepper from "@/components/ManagementDashboard/Stepper";
import FieldOps from "@/components/ManagementDashboard/FieldOps";
import Expenses from "@/components/ManagementDashboard/Expenses";
import DrillDrawer from "@/components/ManagementDashboard/DrillDrawer";
import StockStageCards from "@/components/ManagementDashboard/Stocks";

export default function MDDashboard({
  data = mockData,
  onRefresh,
}: {
  data?: DashboardData;
  onRefresh?: () => void | Promise<void>;
}) {
  const [range, setRange] = useState<Range>("today");
  const [now, setNow] = useState<Date | null>(null);
  const [busy, setBusy] = useState(false);
  const [run, setRun] = useState(0);
  const [drawer, setDrawer] = useState<Drawer>(null);

  const sc: Scale = useCallback(
    (n) => Math.max(1, Math.round(n * RANGE_SCALE[range])),
    [range],
  );
  const open: OpenFn = useCallback(
    (title, count, kind) => setDrawer({ title, count, kind }),
    [],
  );

  const refresh = useCallback(async () => {
    setBusy(true);
    await onRefresh?.();
    await new Promise((r) => setTimeout(r, 350));
    setNow(new Date());
    setRun((x) => x + 1);
    setBusy(false);
  }, [onRefresh]);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(refresh, 5 * 60 * 1000);
    return () => clearInterval(id);
  }, [refresh]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (
        t.tagName === "INPUT" ||
        t.tagName === "TEXTAREA" ||
        e.metaKey ||
        e.ctrlKey
      )
        return;
      if (e.key === "Escape") setDrawer(null);
      if (e.key === "1") setRange("today");
      if (e.key === "2") setRange("week");
      if (e.key === "3") setRange("month");
      if (e.key.toLowerCase() === "r") refresh();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [refresh]);

  const hour = now?.getHours() ?? 12;
  const greet =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="w-full  bg-slate-50 bg-[radial-gradient(1200px_500px_at_10%_-10%,#e0e7ff_0%,transparent_60%),radial-gradient(900px_400px_at_100%_0%,#fce7f3_0%,transparent_55%)] font-sans text-slate-800 antialiased">
      <div className="flex min-h-dvh w-full flex-col gap-2.5 text-xs lg:h-dvh lg:overflow-hidden 2xl:gap-3 2xl:p-4 2xl:text-sm">
        <Header
          greet={greet}
          now={now}
          range={range}
          setRange={setRange}
          busy={busy}
          refresh={refresh}
        />

        <section className="grid shrink-0 grid-cols-2 gap-2.5 sm:grid-cols-4 xl:h-[180px] xl:grid-cols-12 2xl:h-[190px]">
          {data.kpis.map((k) => (
            <KpiCard key={k.label} k={k} sc={sc} run={run} />
          ))}
          <ElectricianMeetCard d={data} run={run} />
        </section>

        <main
          className={`grid min-h-0 min-w-0 flex-1 grid-cols-1 gap-2.5 transition-opacity duration-300 md:grid-cols-6 lg:grid-cols-12 lg:grid-rows-2 2xl:gap-3 ${busy ? "opacity-40" : ""}`}
        >
          <LeadFunnel d={data} sc={sc} open={open} />
          <SoPipeline d={data} sc={sc} open={open} />
          <Attention d={data} open={open} />
          <Stepper d={data} sc={sc} open={open} />
          <FieldOps d={data} sc={sc} open={open} />
          <Expenses d={data} sc={sc} open={open} />
        </main>
        <StockStageCards />
      </div>
      <DrillDrawer drawer={drawer} onClose={() => setDrawer(null)} />
    </div>
  );
}
