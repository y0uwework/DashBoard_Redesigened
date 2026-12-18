"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Briefcase,
  ChevronDown,
  ClipboardList,
  Gift,
  HandCoins,
  Handshake,
  IdCard,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  MapPin,
  Settings,
  Target,
  Users,
  X,
} from "lucide-react";

import { sidebarItems, type SidebarItem } from "@/config/sidebar.config";

const icons: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  users: Users,
  "id-card": IdCard,
  handshake: Handshake,
  target: Target,
  gift: Gift,
  briefcase: Briefcase,
  "bar-chart-3": BarChart3,
  "hand-coins": HandCoins,
  "map-pin": MapPin,
  "life-buoy": LifeBuoy,
  layers: Layers,
  "clipboard-list": ClipboardList,
  settings: Settings,
};

function isActive(pathname: string, item: SidebarItem) {
  if (item.href === "/") return pathname === "/";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export default function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname() || "/";
  const [expanded, setExpanded] = useState<string | null>(null);

  // Open the group that owns the current route.
  useEffect(() => {
    const owner = sidebarItems.find(
      (item) =>
        item.children?.some((child) => pathname === child.href) ||
        (item.children && pathname.startsWith(`${item.href}/`)),
    );
    if (owner) setExpanded(owner.id);
  }, [pathname]);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/30 transition-opacity duration-150 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-line bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center gap-2 px-5">
          <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#1E1B4B] to-[#4C1D95] font-bold text-white">
            V
          </div>
          <span className="text-lg font-bold tracking-tight text-ink-900">
            V-MARC
          </span>
          <button
            onClick={onClose}
            className="ml-auto grid size-8 place-items-center rounded-lg text-ink-500 hover:bg-raised lg:hidden"
            aria-label="Close menu"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {sidebarItems.map((item) => {
            const Icon = icons[item.icon] ?? LayoutDashboard;
            const active = isActive(pathname, item);
            const isOpen = expanded === item.id;

            return (
              <div key={item.id}>
                {item.children ? (
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "bg-gradient-to-b from-[#1E1B4B] to-[#4C1D95] text-white shadow-[0_6px_16px_-4px_rgba(249,115,22,0.6)]"
                        : "text-ink-900/80 hover:bg-raised"
                    }`}
                  >
                    <Icon className="size-4 shrink-0 stroke-[1.75]" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronDown
                      className={`size-4 transition-transform duration-150 ${
                        active ? "text-white/70" : "text-ink-500"
                      } ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "bg-gradient-to-b from-[#1E1B4B] to-[#4C1D95] text-white shadow-[0_6px_16px_-4px_rgba(249,115,22,0.6)]"
                        : "text-ink-900/80 hover:bg-raised"
                    }`}
                  >
                    <Icon className="size-4 shrink-0 stroke-[1.75]" />
                    <span className="flex-1">{item.label}</span>
                  </Link>
                )}

                {item.children && isOpen && (
                  <div className="mt-1 ml-6 space-y-0.5 border-l border-line pl-3">
                    {item.children.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          aria-current={childActive ? "page" : undefined}
                          className={`block rounded-lg px-2.5 py-1.5 text-[13px] transition-colors duration-150 ${
                            childActive
                              ? "bg-copper-soft font-medium text-copper-dark"
                              : "text-ink-500 hover:bg-raised hover:text-ink-900"
                          }`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="shrink-0 border-t border-line p-3">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-100 py-2.5 text-sm font-semibold text-rose-600 transition-colors duration-150 hover:bg-rose-200"
          >
            <LogOut className="size-4 stroke-[1.75]" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
