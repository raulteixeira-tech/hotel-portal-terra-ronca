import {
  TrendingUp,
  BedDouble,
  Wallet,
  LogIn,
  LogOut,
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";

import { StatCard } from "@/components/admin/stat-card";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatBRL } from "@/lib/utils";
import {
  dashboardStats,
  recentBookings,
  roomAvailability,
  todayMovements,
  totalRooms,
} from "@/data/admin";

const statusVariant = {
  confirmada: "success",
  pendente: "accent",
  "check-in": "default",
} as const;

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Cards de métricas */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Taxa de ocupação"
          value={`${Math.round(dashboardStats.occupancyRate * 100)}%`}
          hint={`${dashboardStats.occupiedRooms} de ${totalRooms} quartos`}
          icon={TrendingUp}
        />
        <StatCard
          label="Quartos disponíveis"
          value={String(dashboardStats.availableRooms)}
          hint="Prontos para reserva"
          icon={BedDouble}
          accentClass="bg-primary/10 text-primary"
        />
        <StatCard
          label="Faturamento do dia"
          value={formatBRL(dashboardStats.revenueToday)}
          hint="Reservas confirmadas hoje"
          icon={Wallet}
          accentClass="bg-accent/12 text-accent"
        />
        <StatCard
          label="Check-ins / Check-outs"
          value={`${dashboardStats.checkInsToday} / ${dashboardStats.checkOutsToday}`}
          hint="Movimentações de hoje"
          icon={LogIn}
          accentClass="bg-primary/10 text-primary"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Reservas recentes */}
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Reservas recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="pb-3 font-medium">Reserva</th>
                    <th className="pb-3 font-medium">Hóspede</th>
                    <th className="pb-3 font-medium">Quarto</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 text-right font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((b) => (
                    <tr
                      key={b.id}
                      className="border-b border-border/60 last:border-0"
                    >
                      <td className="py-3 font-medium">{b.id}</td>
                      <td className="py-3">{b.guest}</td>
                      <td className="py-3 text-muted-foreground">{b.room}</td>
                      <td className="py-3">
                        <Badge variant={statusVariant[b.status]}>
                          {b.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-right font-medium">
                        {formatBRL(b.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quartos disponíveis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Ocupação por tipo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {roomAvailability.map((room) => {
              const free = room.total - room.occupied;
              const pct = Math.round((room.occupied / room.total) * 100);
              return (
                <div key={room.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{room.name}</span>
                    <span className="text-muted-foreground">
                      {free} livre{free === 1 ? "" : "s"} / {room.total}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Movimentações do dia */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ArrowDownLeft className="size-5 text-primary" />
              Check-ins de hoje
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayMovements.checkIns.map((m) => (
              <Movement
                key={m.guest}
                name={m.guest}
                room={m.room}
                time={m.time}
                icon={LogIn}
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ArrowUpRight className="size-5 text-accent" />
              Check-outs de hoje
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayMovements.checkOuts.map((m) => (
              <Movement
                key={m.guest}
                name={m.guest}
                room={m.room}
                time={m.time}
                icon={LogOut}
              />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Movement({
  name,
  room,
  time,
  icon: Icon,
}: {
  name: string;
  room: string;
  time: string;
  icon: typeof LogIn;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border/60 p-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{room}</p>
      </div>
      <span className="text-sm font-medium text-muted-foreground">{time}</span>
    </div>
  );
}
