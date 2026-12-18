export type SidebarChild = { label: string; href: string };

export type SidebarItem = {
  id: string;
  label: string;
  icon: string;
  href: string;
  children?: SidebarChild[];
};

export const sidebarItems: SidebarItem[] = [
  {
    id: "sales-dashboard",
    label: "Sales Dashboard",
    icon: "layout-dashboard",
    href: "/",
  },
  {
    id: "management-dashboard",
    label: "Management Dashboard",
    icon: "layout-dashboard",
    href: "/management-dashboard",
  },
  // {
  //   id: "customers",
  //   label: "My Customers",
  //   icon: "users",
  //   href: "/customers",
  //   children: [
  //     { label: "My Network", href: "/customer  s/network" },
  //     { label: "My Database", href: "/customers/database" },
  //   ],
  // },
  // {
  //   id: "leads",
  //   label: "Lead Management",
  //   icon: "id-card",
  //   href: "/lead-management",
  // },
  // {
  //   id: "customer-requests",
  //   label: "Customer Requests",
  //   icon: "handshake",
  //   href: "/customer-requests",
  // },
  // { id: "activity", label: "Activity", icon: "target", href: "/activity" },
  // { id: "scheme", label: "Scheme", icon: "gift", href: "/scheme" },
  // {
  //   id: "sales-requests",
  //   label: "Sales & Requests",
  //   icon: "briefcase",
  //   href: "/sales-requests",
  // },
  // {
  //   id: "reports",
  //   label: "Reports",
  //   icon: "bar-chart-3",
  //   href: "/reports",
  //   children: [{ label: "Sales Report", href: "/reports/sales" }],
  // },
  // { id: "advance", label: "Advance", icon: "hand-coins", href: "/advance" },
  // {
  //   id: "field-operations",
  //   label: "Field Operations",
  //   icon: "map-pin",
  //   href: "/field-operations",
  //   children: [
  //     { label: "Attendance", href: "/field-operations/attendance" },
  //     { label: "Visit", href: "/field-operations/visit" },
  //     { label: "Live Tracking", href: "/field-operations/live-tracking" },
  //   ],
  // },
  // { id: "support", label: "Support", icon: "life-buoy", href: "/support" },
  // { id: "masters", label: "Masters", icon: "layers", href: "/masters" },
  // {
  //   id: "audit-logs",
  //   label: "Audit & Logs",
  //   icon: "clipboard-list",
  //   href: "/audit-logs",
  // },
  // { id: "settings", label: "Settings", icon: "settings", href: "/settings" },
];
