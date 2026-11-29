"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ButtonLink } from "@/components/ui/Button";

const links = [
  { href: "/sobre", rotulo: "Consultoria" },
  { href: "/pacotes", rotulo: "Pacotes" },
  { href: "/concierge", rotulo: "Concierge" },
  { href: "/apps", rotulo: "Apps", badge: "em breve" },
  { href: "/contato", rotulo: "Contato" },
];

export function Header() {
  const pathname = usePathname();
  // Menu aberto vale só para a rota em que foi aberto: navegar fecha automaticamente.
  const [menuEm, setMenuEm] = useState<string | null>(null);
  const aberto = menuEm === pathname;
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        rolou || aberto ? "border-b border-navy-700/70 bg-navy-900/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center gap-8 px-5 py-3 sm:px-8">
        <Logo />
        <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-1.5 text-sm transition-colors hover:text-white ${
                pathname === l.href ? "text-white" : "text-muted"
              }`}
            >
              {l.rotulo}
              {l.badge && (
                <span className="rounded-full bg-brand/15 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-brand">
                  {l.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/diagnostico" className="!px-4 !py-2.5">
            Fazer diagnóstico
          </ButtonLink>
        </div>
        <button
          type="button"
          className="ml-auto rounded-lg p-2 text-ink lg:hidden"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          onClick={() => setMenuEm(aberto ? null : pathname)}
        >
          {aberto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {aberto && (
        <nav className="border-t border-navy-700/70 px-5 pb-6 pt-2 lg:hidden" aria-label="Menu móvel">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="flex items-center gap-2 border-b border-navy-800 py-3.5 text-ink">
              {l.rotulo}
              {l.badge && <span className="text-xs text-brand">{l.badge}</span>}
            </Link>
          ))}
          <ButtonLink href="/diagnostico" className="mt-5 w-full">
            Fazer diagnóstico gratuito
          </ButtonLink>
        </nav>
      )}
    </header>
  );
}
