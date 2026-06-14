import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { whatsappLink } from "@/lib/config";

export function CtaSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1b35] via-[#13223f] to-[#0a1326] px-6 py-16 text-center sm:px-12">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(70% 60% at 80% 20%, rgba(158,43,43,.32), transparent 60%)",
            }}
          />
          <div className="bg-grain absolute inset-0 opacity-30" />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <h2 className="text-balance font-serif text-3xl font-semibold text-white sm:text-4xl">
              Pronto para conhecer Terra Ronca?
            </h2>
            <p className="text-balance text-white/80 sm:text-lg">
              Garanta sua estadia com antecedência. Reserve online ou fale
              direto com a nossa equipe pelo WhatsApp.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild variant="accent" size="lg">
                <Link href="/reservas">Reservar agora</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-4" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
