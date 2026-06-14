import Link from "next/link";
import { MapPin, Coffee, BedDouble, Wifi } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Fundo: gradiente natureza/caverna */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0f1b35] via-[#13223f] to-[#0a1326]" />
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(80% 60% at 70% 20%, rgba(158,43,43,.30), transparent 60%), radial-gradient(60% 50% at 10% 90%, rgba(40,60,110,.45), transparent 60%)",
        }}
      />
      <div className="bg-grain absolute inset-0 -z-10 opacity-30" />

      <Container className="relative">
        <div className="flex flex-col items-start gap-7 pb-20 pt-16 sm:gap-8 sm:pt-24 lg:pb-28 lg:pt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/85 backdrop-blur">
            <MapPin className="size-3.5 text-accent" />
            Guarani de Goiás · Região de Terra Ronca
          </div>

          <h1 className="max-w-3xl text-balance font-serif text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Descanse com conforto antes de explorar{" "}
            <span className="text-accent">Terra Ronca</span>.
          </h1>

          <p className="max-w-xl text-balance text-lg text-white/80">
            Hotel pequeno e aconchegante em Guarani de Goiás, com café da manhã
            incluso, quartos com ar-condicionado, Smart TV, Wi-Fi e tudo o que
            você precisa para uma estadia tranquila.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="accent" size="lg">
              <Link href="/reservas">Reservar agora</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/quartos">Ver quartos</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <BedDouble className="size-4 text-accent" /> 8 quartos
            </span>
            <span className="flex items-center gap-2">
              <Coffee className="size-4 text-accent" /> Café da manhã incluso
            </span>
            <span className="flex items-center gap-2">
              <Wifi className="size-4 text-accent" /> Wi-Fi em todo o hotel
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
