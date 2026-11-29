import type { Metadata } from "next";
import { Building2, HeartPulse, Home, Landmark, MapPinned, Smartphone } from "lucide-react";
import { formatUSD, siteConfig } from "@/config/site";
import { PageHero, Section } from "@/components/ui/Section";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Concierge de chegada",
  description: "Moradia, ponto comercial, plano de saúde, celular e conta bancária: apoio para quem está chegando aos EUA.",
};

const icones: Record<string, typeof Home> = {
  moradia: Home,
  "ponto-comercial": Building2,
  saude: HeartPulse,
  celular: Smartphone,
  banco: Landmark,
  "dia-a-dia": MapPinned,
};

export default function ConciergePage() {
  const { concierge } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Concierge de chegada · serviço avulso"
        titulo={<>Chegue aos EUA com tudo resolvido, do aluguel ao plano de celular.</>}
        subtitulo={
          <>
            Contrate só o que você precisa, com ou sem um pacote de consultoria. A partir de{" "}
            <strong className="text-white">{formatUSD(concierge.precoDesde)}</strong> por serviço.
          </>
        }
      />
      <Section className="!pt-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {concierge.servicos.map((s) => {
            const Icone = icones[s.id] ?? Home;
            return (
              <article key={s.id} className="rounded-2xl border border-navy-700 bg-navy-800/60 p-7 transition-colors hover:border-brand/50">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15">
                  <Icone className="text-brand" size={24} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{s.nome}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.descricao}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="solicitar" className="!pt-0">
        <div className="grid gap-12 rounded-3xl border border-navy-700 bg-navy-800/50 p-8 md:p-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-4">Solicite uma proposta</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-white">Conte o que você precisa.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Respondemos com uma proposta sob medida, com os serviços escolhidos e o prazo. Sem compromisso.
            </p>
            <p className="mt-6 text-sm text-muted">
              Já tem estrutura própria em algumas frentes? Ótimo: o concierge é modular, e você contrata só as lacunas.
            </p>
          </div>
          <LeadForm
            tipo="concierge"
            campos={["nome", "email", "whatsapp", "servicos", "chegada", "mensagem"]}
            whatsappObrigatorio
            botao="Solicitar proposta"
            sucesso="Recebemos seu pedido! Vamos responder com uma proposta em breve."
          />
        </div>
      </Section>
    </>
  );
}
