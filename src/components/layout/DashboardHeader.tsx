"use client";

import { Bell, Search, Menu } from "lucide-react";
import type { User } from "@/types/user";

interface DashboardHeaderProps {
  user?: User | null;
  onMenuClick: () => void;
}

export default function DashboardHeader({
  user,
  onMenuClick,
}: DashboardHeaderProps) {
  const initials = user?.FullName?.[0]?.toUpperCase() ?? "G";

  return (
    <header className="bg-white/5 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center gap-4">
      {/* Mobile menu button */}
      <button
        className="lg:hidden text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0"
        onClick={onMenuClick}
        aria-label="Открыть меню"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Search bar */}
      <div className="relative flex-1 max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 pointer-events-none" />
        <input
          type="text"
          placeholder="Поиск курсов..."
          className="pl-11 w-full pr-4 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 transition-all"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 ml-auto">
        {/* Notification bell */}
        <button className="relative text-white/80 hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center font-bold select-none">
            3
          </span>
        </button>

        {/* User avatar */}
        <div
          className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0 select-none"
          title={user?.FullName ?? "Гость"}
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
