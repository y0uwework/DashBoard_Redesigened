"use client";

import SalesPerformance from "@/components/SalesDashboard/SalesPerformance";
import SalesOrders from "@/components/SalesDashboard/SalesOrders";
import KpiRow2 from "@/components/SalesDashboard/KpiRow2";
import SalesByCategory from "@/components/SalesDashboard/SalesByCategory";
import RegionalSales from "@/components/SalesDashboard/RegionalSales";
import { buildMockRegionalSales } from "@/components/SalesDashboard/mock";
import MonthlySales from "@/components/SalesDashboard/MonthlySales";
import MyTeam from "@/components/SalesDashboard/MyTeam";
import Header from "@/components/layout/Header";

export default function DashboardNew() {
  return (
    <>
      <div className="mx-auto w-full rounded-3xl border  border-white/70 bg-white/70 backdrop-blur-xl shadow-2xl shadow-black/10 overflow-hidden flex">
        <div className="flex-1 min-w-0 flex flex-col">
          <Header />
          <main className="m-3 space-y-4 mt-3">
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SalesPerformance />
              <SalesOrders />
            </section>
            <KpiRow2 />
            <div className="flex gap-4 items-start">
              <div className="min-w-0 flex-1">
                <RegionalSales data={buildMockRegionalSales()} />
              </div>
              <div className="min-w-0 flex-[2] overflow-x-auto">
                <SalesByCategory />
              </div>
            </div>
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-4 items-start">
              <MonthlySales />
            </section>
            <MyTeam
              team={[
                {
                  segment: "SuperAdmin",
                  tier: "TOP LEVEL",
                  location: "Uttarakhand - H…",
                  prevMonth: "₹11,079.51 Lacs",
                  curMonth: "₹8,956.84 Lacs",
                  targetNov: "40,645.00",
                  fy: "₹1,07,024.70 Lacs",
                  targetFy: "487,730.00",
                  mnAchvd: "22.0%",
                  fyAchvd: "21.9%",
                },
              ]}
            />
          </main>
        </div>
      </div>
    </>
  );
}
