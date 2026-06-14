import Link from "next/link";
import { Phone, AtSign, MapPin, Mail } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/brand/logo";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { mainNav, siteConfig, whatsappLink } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-[#0f1d3a] text-white/80">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Logo className="h-14 shrink-0" />
              <span className="font-serif text-base font-semibold text-white">
                Portal Terra Ronca
              </span>
            </Link>
            <p className="max-w-xs text-sm text-white/70">
              {siteConfig.description}
            </p>
          </div>

          {/* Links rápidos */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wide text-white">
              Links rápidos
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/reservas"
                  className="transition-colors hover:text-accent"
                >
                  Reservas
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wide text-white">
              Contato
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" />
                  WhatsApp · {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="size-4 text-accent" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="size-4 text-accent" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <AtSign className="size-4 text-accent" />
                  {siteConfig.social.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          {/* Endereço */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wide text-white">
              Endereço
            </h4>
            <p className="flex items-start gap-2.5 text-sm text-white/70">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{siteConfig.address.full}</span>
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-xs text-white/60">
          <p>
            © {year} {siteConfig.legal.displayName}. Todos os direitos
            reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
