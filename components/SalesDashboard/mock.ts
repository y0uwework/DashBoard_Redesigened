import { REGION_COLORS, REGION_STATES, STATE_CITIES, type RegionName } from "@/config/india-cities.config";
import type { RegionSales } from "./types";

// Demo data generator. Delete once the real API is wired in.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SURNAMES = "Sharma,Gupta,Patel,Reddy,Iyer,Nair,Singh,Das,Mehta,Joshi,Khan,Verma,Rao,Bose,Kapoor,Agarwal,Menon,Shah,Banerjee,Chopra,Naidu,Pillai,Jain,Malhotra".split(",");
const BUSINESS = "Traders,Electronics,Enterprises,Distributors,Agencies,Hardware,Motors,Industries,Pharma,Retail,Solutions,Mart".split(",");

export function buildMockRegionalSales(regionFilter?: RegionName[]): RegionSales[] {
  const rand = rng(42);
  const names = (Object.keys(REGION_STATES) as RegionName[]).filter((r) => !regionFilter || regionFilter.includes(r));

  return names.map((region) => ({
    name: region,
    color: REGION_COLORS[region],
    states: REGION_STATES[region].map((state) => ({
      name: state,
      cities: (STATE_CITIES[state] ?? []).map(([name, lat, lng]) => {
        const count = 5 + Math.floor(rand() * 4);
        const cityTotal = 10 + rand() * 70;
        const w = Array.from({ length: count }, () => 0.4 + rand());
        const ws = w.reduce((a, b) => a + b, 0);
        const used = new Set<string>();
        return {
          name,
          lat,
          lng,
          customers: w.map((x, i) => {
            let nm: string;
            do nm = `${SURNAMES[Math.floor(rand() * SURNAMES.length)]} ${BUSINESS[Math.floor(rand() * BUSINESS.length)]}`;
            while (used.has(nm));
            used.add(nm);
            return { id: `${name}-${i}`, name: nm, orders: 2 + Math.floor(rand() * 13), lastOrder: `${1 + Math.floor(rand() * 17)} Dec`, sales: (cityTotal * x) / ws };
          }),
        };
      }),
    })),
  }));
}
