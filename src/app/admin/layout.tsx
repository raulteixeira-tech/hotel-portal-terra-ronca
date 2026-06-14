import type { Metadata } from "next";
import { Lock } from "lucide-react";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Painel administrativo",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="flex h-16 items-center justify-between gap-4 border-b border-border bg-card px-4 sm:px-6">
          <div>
            <h1 className="font-serif text-lg font-semibold">Dashboard</h1>
            <p className="text-xs text-muted-foreground">
              Visão geral da operação
            </p>
          </div>
          <Badge variant="secondary" className="gap-1.5">
            <Lock className="size-3" />
            Área protegida (em breve)
          </Badge>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
