/**
 * Configuração central do Hotel Portal Terra Ronca.
 *
 * Fonte única de verdade para identidade, contatos e links.
 * Tudo aqui é PLACEHOLDER temporário e neutro — ajustar quando os
 * dados reais forem confirmados. Futuramente parte destes valores pode
 * migrar para variáveis de ambiente / Supabase.
 */

export const siteConfig = {
  name: "Hotel Portal Terra Ronca",
  shortName: "Portal Terra Ronca",
  tagline: "Sua base para conhecer Terra Ronca",
  description:
    "Hotel simples, pequeno e aconchegante em Guarani de Goiás, com 8 quartos, café da manhã incluso, ar-condicionado, Smart TV, Wi-Fi e ótima localização para quem vai conhecer Terra Ronca.",
  url: "https://portalterraronca.com.br",
  locale: "pt-BR",

  // Contatos
  contact: {
    phone: "(62) 99672-5458",
    phoneRaw: "5562996725458",
    whatsapp: "5562996725458",
    email: "hotelportalterraronca571@gmail.com",
    defaultMessage: "Olá, gostaria de fazer uma reserva.",
  },

  // Endereço
  address: {
    street: "Rua Urias José Dourado, nº 35",
    district: "Centro",
    city: "Guarani de Goiás",
    state: "GO",
    zip: "73910-000",
    country: "Brasil",
    full: "Rua Urias José Dourado, nº 35 — Centro, Guarani de Goiás - GO, 73910-000",
  },

  // Identificação exibida no rodapé
  legal: {
    displayName: "Hotel Portal Terra Ronca Rede Gotex",
  },

  // Redes sociais
  social: {
    instagram: "https://instagram.com/hotelportalterraronca_gotex73",
    instagramHandle: "@hotelportalterraronca_gotex73",
  },
} as const;

/** Monta um link de WhatsApp com mensagem pré-preenchida (padrão se omitida). */
export function whatsappLink(message: string = siteConfig.contact.defaultMessage) {
  const base = `https://wa.me/${siteConfig.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Itens de navegação principal. */
export const mainNav = [
  { title: "Início", href: "/" },
  { title: "Quartos", href: "/quartos" },
  { title: "Sobre Terra Ronca", href: "/#terra-ronca" },
  { title: "Galeria", href: "/#galeria" },
  { title: "Localização", href: "/#localizacao" },
] as const;
