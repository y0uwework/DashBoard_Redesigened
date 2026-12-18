"use client";

import type { LucideIcon } from "lucide-react";

import { useSidebar } from "@/components/layout/AppShell";
import {
  Bell,
  Calendar,
  ChevronDown,
  LayoutDashboard,
  Menu,
  Target,
  Trophy,
} from "lucide-react";

const ticker: { icon: LucideIcon; text: string }[] = [
  { icon: Calendar, text: "Month Sale: ₹ 8,956.84 L" },
  { icon: Target, text: "Month Target: 0 L" },
  {
    icon: Trophy,
    text: "Top Category: LT Cables | HT Cables | FAN | LDC Cable | MVCC",
  },
];

interface HeaderProps {
  onMenu?: () => void;
}

export default function Header({ onMenu }: HeaderProps) {
  const sidebar = useSidebar();
  const handleMenu = onMenu ?? sidebar?.openSidebar;
  const marqueeItems = [...ticker, ...ticker, ...ticker, ...ticker];

  return (
    <header className="flex items-center gap-4 px-5 py-4">
      <button
        onClick={handleMenu}
        className="lg:hidden size-10 shrink-0 rounded-xl border border-line bg-white/80 grid place-items-center"
        aria-label="Menu"
      >
        <Menu className="size-4" />
      </button>
      <h1 className="shrink-0 flex items-center gap-2 text-xl font-bold text-brand-600">
        <LayoutDashboard className="size-5 stroke-[1.75]" />
        CRM Portal
      </h1>

      <div className="hidden md:block h-8 w-px bg-line shrink-0" />

      {/* Marquee */}
      <div className="group relative flex-1 min-w-0 overflow-hidden rounded-full border border-line bg-white/80 h-10 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        <div className="flex w-max h-full items-center gap-10 whitespace-nowrap pl-6 text-sm text-ink-900 animate-marquee group-hover:[animation-play-state:paused]">
          {marqueeItems.map(({ icon: Icon, text }, i) => (
            <span key={i} className="flex items-center gap-2">
              <Icon className="size-4 stroke-[1.75] text-brand-600" />
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="hidden md:block h-8 w-px bg-line shrink-0" />

      <div className="flex items-center gap-3 shrink-0">
        <button
          className="relative size-10 rounded-xl border border-line bg-white/80 grid place-items-center hover:bg-brand-50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
          aria-label="Notifications"
        >
          <Bell className="size-4 stroke-[1.75]" />
          <span className="absolute top-2 right-2.5 size-2 rounded-full bg-accent-500" />
        </button>
        <div className="size-10 rounded-full bg-gradient-to-br from-brand-600 to-indigo-500 text-white grid place-items-center text-sm font-semibold">
          S
        </div>
        <div className="hidden sm:block leading-tight">
          <div className="text-sm font-semibold text-ink-900">SuperAdmin</div>
          <div className="text-xs text-ink-500">admin@gmail.com</div>
        </div>
        <ChevronDown className="hidden sm:block size-4 text-ink-500" />
      </div>
    </header>
  );
}
