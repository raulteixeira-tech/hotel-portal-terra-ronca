import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { RoomCard } from "@/components/rooms/room-card";
import { BookingSearchBar } from "@/components/booking/booking-search-bar";
import { SectionHeading } from "@/components/sections/section-heading";
import { CtaSection } from "@/components/sections/cta-section";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = {
  title: "Quartos",
  description:
    "Conheça os quartos do Hotel Portal Terra Ronca: casal, solteiro, duplo, triplo e família — todos com café da manhã incluso, ar-condicionado, Smart TV, Wi-Fi, banheiro privativo e cama confortável.",
};

export default function QuartosPage() {
  return (
    <>
      {/* Cabeçalho */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0f1b35] via-[#13223f] to-[#0a1326]" />
        <div className="bg-grain absolute inset-0 -z-10 opacity-30" />
        <Container>
          <div className="space-y-4 py-20 text-center sm:py-24">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Acomodações
            </span>
            <h1 className="font-serif text-4xl font-semibold text-white sm:text-5xl">
              Nossos Quartos
            </h1>
            <p className="mx-auto max-w-xl text-balance text-white/80 sm:text-lg">
              8 quartos cuidadosamente preparados para diferentes perfis de
              viagem. Escolha o seu e reserve em poucos cliques.
            </p>
          </div>
        </Container>
      </section>

      {/* Busca */}
      <Container className="relative z-10 -mt-10">
        <BookingSearchBar />
      </Container>

      {/* Lista */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Disponibilidade"
            title="Escolha sua acomodação"
            subtitle="Preços e disponibilidade em tempo real serão habilitados em breve."
            className="mb-10"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
