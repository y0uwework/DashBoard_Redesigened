// Shape your API should return (one salesperson's data). Totals are NOT sent –
// the component rolls customers -> city -> state -> region up itself.

import type { TreeNodeBase } from "@/components/tree/collapsible-tree-table";
import type {
  Product as SalesByCategoryProduct,
  Group as SalesByCategoryGroup,
  Category as SalesByCategoryCategory,
} from "@/config/sales-by-category.config";

export interface Customer {
  id: string;
  name: string;
  orders: number;
  lastOrder: string; // display string e.g. "12 Dec"
  sales: number; // in Lacs
}

export interface CitySales {
  name: string;
  lat: number;
  lng: number;
  customers: Customer[];
}

export interface StateSales {
  name: string; // must match the names in india-map.json, e.g. "Odisha", "Uttarakhand"
  cities: CitySales[];
}

export interface RegionSales {
  name: string;
  color: string;
  states: StateSales[];
}

export interface IndiaMapData {
  w: number;
  h: number;
  proj: { k: number; minx: number; miny: number; s: number };
  s: Record<string, { d: string; c: [number, number] }>;
}

// ---- IndiaMap types ----
export interface StateInfo {
  region: string;
  color: string;
  total: number;
}

export interface CityDot {
  name: string;
  lat: number;
  lng: number;
  total: number;
  color: string;
}

export interface IndiaMapProps {
  periodLabel?: string;
  className?: string;
  level: 0 | 1 | 2 | 3; // 0 regions · 1 states · 2 cities · 3 customers
  activeRegion?: string;
  activeState?: string;
  activeCity?: string;
  stateInfo: Record<string, StateInfo>;
  regionTotals: Record<string, number>;
  cities: CityDot[]; // dots shown once a state is selected
  highlight: string[]; // states lit up from list hover
  highlightCity?: string;
  format: (v: number) => string;
  onRegion: (r: string) => void;
  onState: (s: string) => void;
  onCity: (c: string) => void;
  onBack?: () => void;
  initialView?: "grid" | "map";
  view?: "grid" | "map";
  onViewChange?: (v: "grid" | "map") => void;
  fillGrid?: boolean;
}

// ---- RegionalSales types ----
export interface Node {
  name: string;
  total: number;
  color: string;
  customers: number;
  children: Node[];
  customer?: Customer; // set only on leaf rows
  lat?: number;
  lng?: number;
}

export interface RegionalSalesRowProps {
  node: Node;
  pct: number;
  index: number;
  leaf: boolean;
  onClick: () => void;
  onHover: (on: boolean) => void;
}

export interface RegionalSalesProps {
  data: RegionSales[];
}

// ---- MyTeam types ----
export interface MyTeamRow {
  segment: string;
  tier: string;
  location: string;
  prevMonth: string;
  curMonth: string;
  targetNov: string;
  fy: string;
  targetFy: string;
  mnAchvd: string;
  fyAchvd: string;
  children?: MyTeamRow[];
}

export interface MyTeamProps {
  team?: MyTeamRow[];
}

export interface TeamNode extends TreeNodeBase {
  segment: string;
  tier: string;
  location: string;
  prevMonth: string;
  curMonth: string;
  targetNov: string;
  fy: string;
  targetFy: string;
  mnAchvd: string;
  fyAchvd: string;
  children?: TeamNode[];
}

// ---- SalesByCategory types ----
export type Product = SalesByCategoryProduct;
export type Group = SalesByCategoryGroup;
export type Category = SalesByCategoryCategory;
export type GroupV = Group & { m: number; fy: number };
export type CategoryV = {
  name: string;
  groups: GroupV[];
  m: number;
  fy: number;
};
export interface SalesByCategoryProps {
  data?: Category[];
}
