import type { Metadata } from "next";
import { Suspense } from "react";
import { Calendar, Mail, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site";
import { PageHero, Section } from "@/components/ui/Section";
import { FormContato } from "./FormContato";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a BizHub: WhatsApp, e-mail ou agende uma conversa.",
};

export default function ContatoPage() {
  const { contato } = siteConfig;
  const canais = [
    { icone: MessageCircle, titulo: "WhatsApp", valor: contato.whatsappExibicao, href: whatsappLink("Olá! Vim pelo site da BizHub.") },
    { icone: Calendar, titulo: "Agendar conversa", valor: "Escolha um horário no Google Agenda", href: contato.agendaUrl },
    { icone: Mail, titulo: "E-mail", valor: contato.email, href: `mailto:${contato.email}` },
  ];
  return (
    <>
      <PageHero eyebrow="Contato" titulo={<>Vamos conversar sobre os seus planos nos EUA.</>} />
      <Section className="!pt-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <ul className="space-y-4">
            {canais.map((c) => (
              <li key={c.titulo}>
                <a
                  href={c.href}
                  target={c.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 rounded-2xl border border-navy-700 bg-navy-800/50 p-6 transition-colors hover:border-brand/60"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/15">
                    <c.icone className="text-brand" size={22} />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{c.titulo}</span>
                    <span className="text-sm text-muted">{c.valor}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="rounded-3xl border border-navy-700 bg-navy-800/50 p-8 md:p-10">
            <h2 className="mb-6 font-display text-2xl font-bold text-white">Envie uma mensagem</h2>
            <Suspense>
              <FormContato />
            </Suspense>
          </div>
        </div>
      </Section>
    </>
  );
}
