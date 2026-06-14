"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Users, BedDouble, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { rooms } from "@/data/rooms";
import { cn } from "@/lib/utils";

/**
 * Barra de busca de reservas. No momento apenas coleta os dados e
 * redireciona para /reservas com os parâmetros — a verificação real
 * de disponibilidade será conectada (Supabase) futuramente.
 */
export function BookingSearchBar({
  className,
  variant = "floating",
}: {
  className?: string;
  variant?: "floating" | "inline";
}) {
  const router = useRouter();
  const today = new Date().toISOString().split("T")[0];

  const [checkIn, setCheckIn] = React.useState("");
  const [checkOut, setCheckOut] = React.useState("");
  const [guests, setGuests] = React.useState("2");
  const [roomType, setRoomType] = React.useState("qualquer");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    params.set("guests", guests);
    params.set("room", roomType);
    router.push(`/reservas?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "w-full rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur-md sm:p-5",
        variant === "floating" && "ring-1 ring-black/5",
        className,
      )}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.2fr_auto] lg:items-end">
        <Field label="Entrada" icon={CalendarDays}>
          <Input
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            required
          />
        </Field>

        <Field label="Saída" icon={CalendarDays}>
          <Input
            type="date"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            required
          />
        </Field>

        <Field label="Hóspedes" icon={Users}>
          <Select value={guests} onValueChange={setGuests}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} {n === 1 ? "hóspede" : "hóspedes"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label="Tipo de quarto" icon={BedDouble}>
          <Select value={roomType} onValueChange={setRoomType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="qualquer">Qualquer quarto</SelectItem>
              {rooms.map((room) => (
                <SelectItem key={room.id} value={room.id}>
                  {room.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Button type="submit" variant="accent" size="lg" className="w-full lg:w-auto">
          <Search className="size-4" />
          Ver disponibilidade
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">
        <Icon className="size-3.5 text-primary" />
        {label}
      </Label>
      {children}
    </div>
  );
}
