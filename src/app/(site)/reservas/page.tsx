import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { ReservationFlow } from "@/components/booking/reservation-flow";

export const metadata: Metadata = {
  title: "Reservas",
  description:
    "Reserve sua estadia no Hotel Portal Terra Ronca. Escolha as datas, o quarto e finalize sua reserva online.",
};

export default function ReservasPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0f1b35] via-[#13223f] to-[#0a1326]" />
        <div className="bg-grain absolute inset-0 -z-10 opacity-30" />
        <Container>
          <div className="space-y-4 py-16 text-center sm:py-20">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Reservas
            </span>
            <h1 className="font-serif text-4xl font-semibold text-white sm:text-5xl">
              Finalize sua reserva
            </h1>
            <p className="mx-auto max-w-xl text-balance text-white/80">
              Confirme as datas, escolha o quarto e preencha seus dados. O
              pagamento online (Pix / cartão) será habilitado em breve.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <Suspense fallback={<div className="text-muted-foreground">Carregando…</div>}>
            <ReservationFlow />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
