// Types + mock data for <MDDashboard />.
// Replace `mockData` with the response from your API (same shape) and pass it as the `data` prop.

export interface Kpi {
  label: string;
  value: number;
  pre?: string;
  suf?: string;
  dec?: number;
  // true = value is a count that should follow the Today / Week / Month range
  scale?: boolean;
  // optional second value for "Electrician Meet"-style amount cards
  planned?: number;
  actual?: number;
  sub: string;
  delta: string;
  up: boolean;
  spark: number[];
  // tailwind text colour class, e.g. "text-sky-500"
  color: string;
}

export interface ElectricianMeetDetail {
  id: string;
  title: string;
  city: string;
  month: string;
  plannedElectricians: number;
  attendedElectricians: number;
  plannedAmount: number;
  actualAmount: number;
  status: "held" | "planned" | "cancelled";
  date: string;
}

export interface DashboardData {
  kpis: Kpi[];
  electricianMeet: {
    plannedMeets: number;
    plannedElectricians: number;
    actualMeets: number;
    actualElectricians: number;
    plannedAmount: number;
    actualAmount: number;
    meets?: ElectricianMeetDetail[];
  };
  funnel: { stage: string; count: number; grad: string }[];
  lost: number;
  salesOrders: { stage: string; count: number; value: string; color: string }[];
  steps: {
    name: string;
    count: number;
    avg: string;
    state: "ok" | "slow" | "done";
  }[];
  attendance: { label: string; count: number; color: string }[];
  visits: { done: number; planned: number };
  heat: number[];
  reps: {
    name: string;
    visits: number;
    planned: number;
    orders: number;
    status: "active" | "low" | "absent";
  }[];
  expenses: { status: string; count: number; lakh: number; bar: string }[];
  alerts: {
    level: "crit" | "warn" | "info";
    title: string;
    detail: string;
    count: number;
  }[];
}

export const mockData: DashboardData = {
  kpis: [
    {
      label: "Aging  Amounts",
      value: 11.8,
      pre: "₹",
      suf: " Cr",
      dec: 1,
      sub: "312 open orders",
      delta: "+8.4%",
      up: true,
      spark: [4, 5, 5, 6, 7, 6, 8, 9, 9, 11, 10, 12],
      color: "text-sky-500",
    },
    {
      label: "New leads",
      value: 392,
      scale: true,
      sub: "vs last month",
      delta: "+12%",
      up: true,
      spark: [3, 4, 3, 5, 6, 5, 7, 6, 8, 7, 9, 10],
      color: "text-violet-500",
    },
    {
      label: "Lead → order",
      value: 14.6,
      suf: "%",
      dec: 1,
      sub: "conversion rate",
      delta: "+1.2 pt",
      up: true,
      spark: [9, 10, 9, 11, 12, 11, 12, 13, 13, 14, 14, 15],
      color: "text-emerald-500",
    },
    {
      label: "Meet completion",
      value: 75,
      suf: "%",
      sub: "18 of 24 planned meetings held",
      delta: "6 remaining",
      up: false,
      spark: [15, 22, 29, 36, 42, 48, 53, 57, 61, 65, 70, 75],
      color: "text-amber-500",
    },
  ],
  electricianMeet: {
    plannedMeets: 24,
    plannedElectricians: 186,
    actualMeets: 18,
    actualElectricians: 142,
    plannedAmount: 18.5,
    actualAmount: 14.2,
    meets: [
      {
        id: "EM-1001",
        title: "Electrician meet - Delhi",
        city: "Delhi",
        month: "Jul 2026",
        plannedElectricians: 7,
        attendedElectricians: 6,
        plannedAmount: 0.7,
        actualAmount: 0.7,
        status: "held",
        date: "21 Jul",
      },
      {
        id: "EM-1002",
        title: "Electrician meet - Mumbai",
        city: "Mumbai",
        month: "Aug 2026",
        plannedElectricians: 8,
        attendedElectricians: 7,
        plannedAmount: 0.9,
        actualAmount: 0.9,
        status: "held",
        date: "26 Aug",
      },
      {
        id: "EM-1003",
        title: "Electrician meet - Pune",
        city: "Pune",
        month: "Sep 2026",
        plannedElectricians: 8,
        attendedElectricians: 8,
        plannedAmount: 0.9,
        actualAmount: 0.9,
        status: "held",
        date: "24 Sep",
      },
      {
        id: "EM-1004",
        title: "Electrician meet - Lucknow",
        city: "Lucknow",
        month: "Oct 2026",
        plannedElectricians: 6,
        attendedElectricians: 6,
        plannedAmount: 0.9,
        actualAmount: 0.8,
        status: "held",
        date: "19 Oct",
      },
      {
        id: "EM-1005",
        title: "Electrician meet - Jaipur",
        city: "Jaipur",
        month: "Nov 2026",
        plannedElectricians: 8,
        attendedElectricians: 8,
        plannedAmount: 0.8,
        actualAmount: 0.7,
        status: "held",
        date: "9 Nov",
      },
      {
        id: "EM-1006",
        title: "Electrician meet - Ahmedabad",
        city: "Ahmedabad",
        month: "Dec 2026",
        plannedElectricians: 8,
        attendedElectricians: 8,
        plannedAmount: 0.8,
        actualAmount: 0.8,
        status: "held",
        date: "10 Dec",
      },
      {
        id: "EM-1007",
        title: "Electrician meet - Surat",
        city: "Surat",
        month: "Jul 2026",
        plannedElectricians: 10,
        attendedElectricians: 10,
        plannedAmount: 0.8,
        actualAmount: 0.7,
        status: "held",
        date: "2 Jul",
      },
      {
        id: "EM-1008",
        title: "Electrician meet - Nagpur",
        city: "Nagpur",
        month: "Aug 2026",
        plannedElectricians: 7,
        attendedElectricians: 5,
        plannedAmount: 0.8,
        actualAmount: 0.8,
        status: "held",
        date: "9 Aug",
      },
      {
        id: "EM-1009",
        title: "Electrician meet - Indore",
        city: "Indore",
        month: "Sep 2026",
        plannedElectricians: 8,
        attendedElectricians: 8,
        plannedAmount: 0.9,
        actualAmount: 0.8,
        status: "held",
        date: "7 Sep",
      },
      {
        id: "EM-1010",
        title: "Electrician meet - Bhopal",
        city: "Bhopal",
        month: "Oct 2026",
        plannedElectricians: 10,
        attendedElectricians: 10,
        plannedAmount: 0.9,
        actualAmount: 0.9,
        status: "held",
        date: "9 Oct",
      },
      {
        id: "EM-1011",
        title: "Electrician meet - Chandigarh",
        city: "Chandigarh",
        month: "Nov 2026",
        plannedElectricians: 9,
        attendedElectricians: 9,
        plannedAmount: 0.6,
        actualAmount: 0.6,
        status: "held",
        date: "10 Nov",
      },
      {
        id: "EM-1012",
        title: "Electrician meet - Ludhiana",
        city: "Ludhiana",
        month: "Dec 2026",
        plannedElectricians: 7,
        attendedElectricians: 7,
        plannedAmount: 1,
        actualAmount: 0.8,
        status: "held",
        date: "28 Dec",
      },
      {
        id: "EM-1013",
        title: "Electrician meet - Delhi",
        city: "Delhi",
        month: "Jul 2026",
        plannedElectricians: 8,
        attendedElectricians: 7,
        plannedAmount: 1,
        actualAmount: 0.8,
        status: "held",
        date: "26 Jul",
      },
      {
        id: "EM-1014",
        title: "Electrician meet - Mumbai",
        city: "Mumbai",
        month: "Aug 2026",
        plannedElectricians: 8,
        attendedElectricians: 8,
        plannedAmount: 0.8,
        actualAmount: 0.8,
        status: "held",
        date: "24 Aug",
      },
      {
        id: "EM-1015",
        title: "Electrician meet - Pune",
        city: "Pune",
        month: "Sep 2026",
        plannedElectricians: 10,
        attendedElectricians: 10,
        plannedAmount: 0.7,
        actualAmount: 0.7,
        status: "held",
        date: "27 Sep",
      },
      {
        id: "EM-1016",
        title: "Electrician meet - Lucknow",
        city: "Lucknow",
        month: "Oct 2026",
        plannedElectricians: 8,
        attendedElectricians: 8,
        plannedAmount: 0.9,
        actualAmount: 0.8,
        status: "held",
        date: "6 Oct",
      },
      {
        id: "EM-1017",
        title: "Electrician meet - Jaipur",
        city: "Jaipur",
        month: "Nov 2026",
        plannedElectricians: 8,
        attendedElectricians: 8,
        plannedAmount: 1,
        actualAmount: 1,
        status: "held",
        date: "5 Nov",
      },
      {
        id: "EM-1018",
        title: "Electrician meet - Ahmedabad",
        city: "Ahmedabad",
        month: "Dec 2026",
        plannedElectricians: 9,
        attendedElectricians: 9,
        plannedAmount: 0.7,
        actualAmount: 0.7,
        status: "held",
        date: "17 Dec",
      },
      {
        id: "EM-1019",
        title: "Electrician meet - Surat",
        city: "Surat",
        month: "Jul 2026",
        plannedElectricians: 6,
        attendedElectricians: 0,
        plannedAmount: 0.5,
        actualAmount: 0,
        status: "planned",
        date: "18 Jul",
      },
      {
        id: "EM-1020",
        title: "Electrician meet - Nagpur",
        city: "Nagpur",
        month: "Aug 2026",
        plannedElectricians: 7,
        attendedElectricians: 0,
        plannedAmount: 0.5,
        actualAmount: 0,
        status: "planned",
        date: "22 Aug",
      },
      {
        id: "EM-1021",
        title: "Electrician meet - Indore",
        city: "Indore",
        month: "Sep 2026",
        plannedElectricians: 7,
        attendedElectricians: 0,
        plannedAmount: 0.7,
        actualAmount: 0,
        status: "planned",
        date: "9 Sep",
      },
      {
        id: "EM-1022",
        title: "Electrician meet - Bhopal",
        city: "Bhopal",
        month: "Oct 2026",
        plannedElectricians: 7,
        attendedElectricians: 0,
        plannedAmount: 0.6,
        actualAmount: 0,
        status: "planned",
        date: "18 Oct",
      },
      {
        id: "EM-1023",
        title: "Electrician meet - Chandigarh",
        city: "Chandigarh",
        month: "Nov 2026",
        plannedElectricians: 5,
        attendedElectricians: 0,
        plannedAmount: 0.5,
        actualAmount: 0,
        status: "planned",
        date: "3 Nov",
      },
      {
        id: "EM-1024",
        title: "Electrician meet - Ludhiana",
        city: "Ludhiana",
        month: "Dec 2026",
        plannedElectricians: 7,
        attendedElectricians: 0,
        plannedAmount: 0.6,
        actualAmount: 0,
        status: "planned",
        date: "15 Dec",
      },
    ],
  },
  funnel: [
    { stage: "New", count: 142, grad: "from-sky-500 to-sky-400" },
    { stage: "Contacted", count: 108, grad: "from-indigo-500 to-indigo-400" },
    { stage: "Qualified", count: 74, grad: "from-violet-500 to-violet-400" },
    { stage: "Quoted", count: 41, grad: "from-fuchsia-500 to-fuchsia-400" },
    { stage: "Won", count: 29, grad: "from-emerald-500 to-emerald-400" },
  ],
  lost: 22,
  salesOrders: [
    { stage: "Draft", count: 22, value: "₹0.9 Cr", color: "#94a3b8" },
    { stage: "Under review", count: 14, value: "₹1.6 Cr", color: "#f59e0b" },
    { stage: "Approved", count: 11, value: "₹1.2 Cr", color: "#6366f1" },
    { stage: "Sent to SAP", count: 87, value: "₹6.8 Cr", color: "#10b981" },
    { stage: "SAP failed", count: 2, value: "₹0.2 Cr", color: "#f43f5e" },
    { stage: "Rejected", count: 5, value: "₹0.4 Cr", color: "#fda4af" },
  ],
  steps: [
    { name: "Request submitted", count: 9, avg: "0.3 d", state: "ok" },
    { name: "Sales head review", count: 6, avg: "1.1 d", state: "ok" },
    { name: "Credit / finance check", count: 4, avg: "3.4 d", state: "slow" },
    {
      name: "Approved & created in SAP",
      count: 31,
      avg: "0.4 d",
      state: "done",
    },
  ],
  attendance: [
    { label: "Present", count: 46, color: "#14b8a6" },
    { label: "On leave", count: 7, color: "#f59e0b" },
    { label: "Absent", count: 5, color: "#f43f5e" },
  ],
  visits: { done: 212, planned: 260 },
  heat: [1, 3, 6, 8, 7, 4, 6, 9, 5, 2],
  reps: [
    {
      name: "Rohit Sharma",
      visits: 14,
      planned: 16,
      orders: 4,
      status: "active",
    },
    {
      name: "Neha Kapoor",
      visits: 12,
      planned: 14,
      orders: 3,
      status: "active",
    },
    {
      name: "Amit Patel",
      visits: 11,
      planned: 15,
      orders: 2,
      status: "active",
    },
    { name: "Sunita Rao", visits: 3, planned: 12, orders: 0, status: "low" },
    {
      name: "Vikas Mehta",
      visits: 0,
      planned: 10,
      orders: 0,
      status: "absent",
    },
  ],
  expenses: [
    { status: "Draft", count: 12, lakh: 0.6, bar: "bg-slate-300" },
    { status: "Submitted", count: 22, lakh: 1.9, bar: "bg-amber-400" },
    { status: "Approved", count: 41, lakh: 3.4, bar: "bg-indigo-500" },
    { status: "Paid", count: 96, lakh: 8.2, bar: "bg-emerald-500" },
    { status: "Rejected", count: 4, lakh: 0.3, bar: "bg-rose-400" },
  ],
  alerts: [
    {
      level: "crit",
      title: "SAP sync failed",
      detail: "2 orders · SO-10482, SO-10497",
      count: 2,
    },
    {
      level: "crit",
      title: "Absent reps with planned visits",
      detail: "5 reps · 17 visits at risk",
      count: 5,
    },
    {
      level: "warn",
      title: "Credit check stuck > 3 days",
      detail: "4 customer requests",
      count: 4,
    },
    {
      level: "warn",
      title: "SO review pending > 48 h",
      detail: "5 orders · ₹82 L",
      count: 5,
    },
    {
      level: "info",
      title: "Leads with no follow-up > 7 days",
      detail: "19 leads",
      count: 19,
    },
    {
      level: "info",
      title: "Expense claims waiting > 10 days",
      detail: "6 claims · ₹48 K",
      count: 6,
    },
  ],
};

/* ───────────── shared types for the management dashboard ───────────── */
export type Range = "today" | "week" | "month";
export type OpenFn = (title: string, count: number, kind: string) => void;
export type Scale = (n: number) => number;
export type Drawer = { title: string; count: number; kind: string } | null;

/* ───────────── shared constants ───────────── */
export const RANGE_SCALE: Record<Range, number> = {
  today: 0.15,
  week: 0.55,
  month: 1,
};

export const RANGES: [Range, string][] = [
  ["today", "Today"],
  ["week", "This week"],
  ["month", "This month"],
];

export const GRADS = [
  "from-indigo-500 to-violet-500",
  "from-sky-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-400",
  "from-rose-500 to-pink-400",
];

export const COMPANIES = [
  "Tata Agro",
  "Sunrise Traders",
  "Kiran Enterprises",
  "Apex Polymers",
  "Bharat Foods",
  "Metro Distributors",
  "Orbit Steels",
  "Green Valley",
  "Shree Textiles",
  "Vertex Pharma",
];

export const OWNERS = [
  "Rohit S.",
  "Neha K.",
  "Amit P.",
  "Sunita R.",
  "Vikas M.",
];

export const fmt = (n: number) => n.toLocaleString("en-IN");

export const initials = (s: string) =>
  s
    .split(" ")
    .map((w) => w[0])
    .join("");
