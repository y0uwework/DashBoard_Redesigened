import {
  Network,
  IndianRupee,
  MapPin,
  ListChecks,
  type LucideIcon,
} from "lucide-react";

export type KpiFooterItem = {
  label: string;
  value?: string;
  dot?: "up" | "down";
  chevronDown?: boolean;
  tone?: "default" | "down";
  bold?: boolean;
};

export type KpiCardData = {
  id: string;
  label: string;
  value: string;
  unit?: string;
  icon: LucideIcon;
  color: "emerald" | "pink" | "orange" | "violet";
  footer: {
    left: KpiFooterItem;
    right: KpiFooterItem;
  };
};

export const kpiCards: KpiCardData[] = [
  {
    id: "network",
    label: "My Network",
    value: "1,992",
    icon: Network,
    color: "emerald",
    footer: {
      left: { label: "Active", value: "589", dot: "up" },
      right: { label: "Inactive", value: "1,403", dot: "down" },
    },
  },
  {
    id: "collection",
    label: "Collection · C. Month",
    value: "₹13,627.92",
    unit: "Lacs",
    icon: IndianRupee,
    color: "pink",
    footer: {
      left: { label: "Overdue" },
      right: { label: "₹27,310.26 Lacs", chevronDown: true, tone: "down" },
    },
  },
  {
    id: "field-visits",
    label: "Field Visits · This Month",
    value: "12,295",
    icon: MapPin,
    color: "orange",
    footer: {
      left: { label: "Today" },
      right: { label: "311", bold: true },
    },
  },
  {
    id: "activities",
    label: "Activities · Planned",
    value: "842",
    icon: ListChecks,
    color: "violet",
    footer: {
      left: { label: "Completed" },
      right: { label: "8,853", bold: true },
    },
  },
];
