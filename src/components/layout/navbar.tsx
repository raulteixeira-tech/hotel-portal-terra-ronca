"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/brand/logo";
import { mainNav, siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        // Faixa azul-marinho sólida sempre (paleta da logo)
        "sticky top-0 z-50 w-full border-b border-white/10 bg-[#0f1d3a] transition-shadow duration-300",
        scrolled && "shadow-lg shadow-black/20",
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo + nome — logo inteira, proporção preservada */}
          <Link href="/" className="flex items-center gap-3">
            <Logo
              priority
              className="h-14 shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-semibold tracking-tight text-white">
                Portal Terra Ronca
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                Hotel · Guarani de Goiás
              </span>
            </span>
          </Link>

          {/* Menu */}
          <nav className="hidden items-center gap-8 md:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/85 transition-colors hover:text-accent"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button asChild variant="accent" size="sm">
              <Link href="/reservas">Reservar agora</Link>
            </Button>
          </div>

          <button
            className="inline-flex size-10 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Menu mobile — mesma faixa marinho */}
      {open && (
        <div className="border-t border-white/10 bg-[#0f1d3a] md:hidden">
          <Container>
            <nav className="flex flex-col gap-1 py-4">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-accent"
                >
                  {item.title}
                </Link>
              ))}
              <Button asChild variant="accent" className="mt-2">
                <Link href="/reservas" onClick={() => setOpen(false)}>
                  Reservar agora
                </Link>
              </Button>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}

export { siteConfig };
