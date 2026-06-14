import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { RoomCard } from "@/components/rooms/room-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { rooms } from "@/data/rooms";

export function RoomsSection({ limit }: { limit?: number }) {
  const list = limit ? rooms.slice(0, limit) : rooms;

  return (
    <section id="quartos" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Acomodações"
          title="Quartos para cada tipo de viagem"
          subtitle="Do viajante solo à família inteira — todos com café da manhã incluso, ar-condicionado, Smart TV, Wi-Fi, banheiro privativo e cama confortável."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        {limit ? (
          <div className="mt-10 flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/quartos">Ver todos os quartos</Link>
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
