import Link from "next/link";
import { Calendar, Mail, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { Logo } from "./Logo";

const colunas = [
  {
    titulo: "Consultoria",
    links: [
      { href: "/sobre", rotulo: "Metodologia" },
      { href: "/pacotes", rotulo: "Pacotes" },
      { href: "/diagnostico", rotulo: "Diagnóstico gratuito" },
    ],
  },
  {
    titulo: "Serviços",
    links: [
      { href: "/concierge", rotulo: "Concierge de chegada" },
      { href: "/apps", rotulo: "Apps BizHub (em breve)" },
      { href: "/contato", rotulo: "Contato" },
    ],
  },
];

export function Footer() {
  const { contato, brand } = siteConfig;
  return (
    <footer className="border-t border-navy-700/70 bg-navy-950">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Consultoria de internacionalização para empresas brasileiras que querem crescer nos Estados Unidos.
          </p>
        </div>
        {colunas.map((c) => (
          <div key={c.titulo}>
            <h3 className="mb-4 text-sm font-semibold text-white">{c.titulo}</h3>
            <ul className="space-y-3 text-sm text-muted">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-brand">
                    {l.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Fale com a gente</h3>
          <ul className="space-y-3 text-sm text-muted">
            <li>
              <a href={`mailto:${contato.email}`} className="flex items-center gap-2 hover:text-brand">
                <Mail size={16} /> {contato.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink("Olá! Vim pelo site da BizHub.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand">
                <MessageCircle size={16} /> {contato.whatsappExibicao}
              </a>
            </li>
            <li>
              <a href={contato.agendaUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand">
                <Calendar size={16} /> Agendar conversa
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:px-8">
          <p>© 2026 {brand.razaoSocial}. Todos os direitos reservados.</p>
          <div className="flex gap-5 sm:ml-auto">
            <Link href="/privacidade" className="hover:text-brand">Privacidade</Link>
            <Link href="/termos" className="hover:text-brand">Termos de uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
