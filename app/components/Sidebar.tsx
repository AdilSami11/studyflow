"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CalendarCheck, Layers, BookOpen } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Planner", href: "/planner", icon: CalendarCheck },
  { name: "Flashcards", href: "/flashcards", icon: Layers },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-white p-5 flex flex-col">
      <div className="flex items-center gap-2.5 mb-8 px-2">
        <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
          <BookOpen className="h-5 w-5" />
        </div>
        <span className="text-lg font-bold text-slate-900">StudyFlow</span>
      </div>

      <nav className="flex flex-col gap-1.5">
        {navItems.map(({ name, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="h-4 w-4" />
              {name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
