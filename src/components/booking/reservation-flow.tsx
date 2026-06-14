"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  CalendarDays,
  Users,
  BedDouble,
  ShieldCheck,
  CreditCard,
  QrCode,
  Info,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { rooms, getRoom } from "@/data/rooms";
import { whatsappLink } from "@/lib/config";
import { formatBRL } from "@/lib/utils";

function formatDatePt(value: string) {
  if (!value) return "—";
  const d = new Date(value + "T00:00:00");
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function ReservationFlow() {
  const params = useSearchParams();
  const today = new Date().toISOString().split("T")[0];

  const [checkIn, setCheckIn] = React.useState(params.get("checkin") ?? "");
  const [checkOut, setCheckOut] = React.useState(params.get("checkout") ?? "");
  const [guests, setGuests] = React.useState(params.get("guests") ?? "2");
  const [roomType, setRoomType] = React.useState(
    params.get("room") ?? "qualquer",
  );

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [notes, setNotes] = React.useState("");

  const selectedRoom =
    roomType !== "qualquer" ? getRoom(roomType) : undefined;

  const nights = React.useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const a = new Date(checkIn);
    const b = new Date(checkOut);
    const diff = Math.round((b.getTime() - a.getTime()) / 86_400_000);
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const estimatedTotal =
    selectedRoom && selectedRoom.priceFrom != null && nights
      ? selectedRoom.priceFrom * nights
      : null;

  // Monta a mensagem completa do WhatsApp com todos os dados do formulário.
  const whatsappMessage = React.useMemo(() => {
    const fallback = "(não informado)";
    const lines = [
      "Olá! Gostaria de solicitar uma reserva no Hotel Portal Terra Ronca.",
      "",
      "Dados da reserva:",
      `- Nome: ${name.trim() || fallback}`,
      `- E-mail: ${email.trim() || fallback}`,
      `- Telefone: ${phone.trim() || fallback}`,
      `- Quarto: ${selectedRoom ? selectedRoom.name : "A definir"}`,
      `- Entrada: ${checkIn ? formatDatePt(checkIn) : fallback}`,
      `- Saída: ${checkOut ? formatDatePt(checkOut) : fallback}`,
      `- Hóspedes: ${guests}`,
      `- Diárias: ${nights || fallback}`,
      `- Valor da diária: ${
        selectedRoom && selectedRoom.priceFrom != null
          ? formatBRL(selectedRoom.priceFrom)
          : "A combinar"
      }`,
      `- Total estimado: ${
        estimatedTotal != null ? formatBRL(estimatedTotal) : "A combinar"
      }`,
    ];

    if (notes.trim()) {
      lines.push("", "Observações:", notes.trim());
    }

    lines.push("", "Aguardo confirmação de disponibilidade.");
    return lines.join("\n");
  }, [
    name,
    email,
    phone,
    notes,
    selectedRoom,
    checkIn,
    checkOut,
    guests,
    nights,
    estimatedTotal,
  ]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      {/* Coluna principal */}
      <div className="space-y-6">
        {/* Datas e quarto */}
        <Card>
          <CardHeader>
            <CardTitle>1. Datas e acomodação</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                <CalendarDays className="size-3.5 text-primary" /> Entrada
              </Label>
              <Input
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                <CalendarDays className="size-3.5 text-primary" /> Saída
              </Label>
              <Input
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                <Users className="size-3.5 text-primary" /> Hóspedes
              </Label>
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
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                <BedDouble className="size-3.5 text-primary" /> Tipo de quarto
              </Label>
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
            </div>
          </CardContent>
        </Card>

        {/* Dados do hóspede */}
        <Card>
          <CardHeader>
            <CardTitle>2. Seus dados</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="name">Nome completo</Label>
              <Input
                id="name"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="voce@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Telefone / WhatsApp</Label>
              <Input
                id="phone"
                placeholder="(62) 9 0000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="notes">Observações (opcional)</Label>
              <Input
                id="notes"
                placeholder="Ex.: chegada após as 20h"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Pagamento (estrutura futura) */}
        <Card>
          <CardHeader>
            <CardTitle>3. Pagamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 rounded-lg border border-dashed border-border bg-muted/40 p-4 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" />
              <p>
                O pagamento online ainda não está ativo. Em breve você poderá
                pagar por <strong>Pix</strong> ou <strong>cartão</strong> com
                confirmação instantânea. Por enquanto, finalize sua solicitação
                pelo WhatsApp.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm opacity-60">
                <QrCode className="size-4 text-primary" /> Pix
                <Badge variant="secondary" className="ml-auto">
                  Em breve
                </Badge>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm opacity-60">
                <CreditCard className="size-4 text-primary" /> Cartão
                <Badge variant="secondary" className="ml-auto">
                  Em breve
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Resumo lateral */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Resumo da reserva</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <SummaryRow
              icon={BedDouble}
              label="Quarto"
              value={selectedRoom ? selectedRoom.name : "A definir"}
            />
            <SummaryRow
              icon={CalendarDays}
              label="Entrada"
              value={formatDatePt(checkIn)}
            />
            <SummaryRow
              icon={CalendarDays}
              label="Saída"
              value={formatDatePt(checkOut)}
            />
            <SummaryRow
              icon={Users}
              label="Hóspedes"
              value={`${guests} ${Number(guests) === 1 ? "hóspede" : "hóspedes"}`}
            />

            <Separator />

            {selectedRoom && selectedRoom.priceFrom != null ? (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Diária</span>
                <span className="font-medium">
                  {formatBRL(selectedRoom.priceFrom)}
                </span>
              </div>
            ) : null}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Diárias</span>
              <span className="font-medium">{nights || "—"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total estimado</span>
              <span className="font-serif text-lg font-semibold">
                {estimatedTotal != null ? formatBRL(estimatedTotal) : "—"}
              </span>
            </div>

            <Button asChild variant="accent" size="lg" className="w-full">
              <a
                href={whatsappLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-4" />
                Solicitar pelo WhatsApp
              </a>
            </Button>

            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              Sem cobrança neste momento
            </p>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4 text-primary" />
        {label}
      </span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}
