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
];
