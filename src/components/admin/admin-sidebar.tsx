"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  CalendarCheck,
  BedDouble,
  Users,
  Settings,
  ArrowLeft,
} from "lucide-react";

import { Logo } from "@/components/brand/logo";

const nav = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard, active: true },
  { title: "Reservas", href: "/admin", icon: CalendarCheck },
  { title: "Quartos", href: "/admin", icon: BedDouble },
  { title: "Hóspedes", href: "/admin", icon: Users },
  { title: "Configurações", href: "/admin", icon: Settings },
];

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-6">
        <Logo className="h-10 shrink-0" />
        <span className="font-serif text-sm font-semibold leading-tight">
          Portal Terra Ronca
          <span className="block text-[10px] font-normal uppercase tracking-wider text-muted-foreground">
            Painel
          </span>
        </span>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {nav.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className={
              item.active
                ? "flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-medium text-primary"
                : "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            }
          >
            <item.icon className="size-4" />
            {item.title}
          </Link>
        ))}
      </nav>

      <div className="border-t border-border p-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Voltar ao site
        </Link>
      </div>
    </aside>
  );
}
