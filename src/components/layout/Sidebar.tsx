"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  ListChecks,
  Trophy,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Дашборд", href: "/home" },
  { icon: BookOpen, label: "Мои курсы", href: "/courses" },
  { icon: ListChecks, label: "Прогресс", href: "/dashboard/progress" },
  { icon: Trophy, label: "Достижения", href: "/dashboard/achievements" },
  { icon: Settings, label: "Настройки", href: "/dashboard/settings" },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 w-72",
          "bg-white/5 backdrop-blur-xl border-r border-white/10",
          "transform transition-transform duration-300",
          "lg:relative lg:translate-x-0 lg:z-auto",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <Logo size="md" />
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-8 space-y-1 overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={[
                    "flex items-center gap-3 px-4 py-3.5 rounded-xl",
                    "text-white/90 transition-all duration-200",
                    active
                      ? "bg-white/15 border border-white/20 shadow-sm"
                      : "hover:bg-white/10",
                  ].join(" ")}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                  {active && (
                    <ChevronRight className="ml-auto w-4 h-4 opacity-70" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/10">
            <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-white/80 hover:bg-white/10 transition-all">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Выйти</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
