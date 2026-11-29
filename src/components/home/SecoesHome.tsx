import { ArrowRight, Building2, Calculator, Home, LayoutDashboard, Smartphone, HeartPulse, Landmark } from "lucide-react";
import { formatUSD, siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { PacoteCard } from "@/components/pacotes/PacoteCard";

export function PacotesResumo() {
  return (
    <Section
      id="pacotes"
      className="bg-navy-950/60"
      eyebrow="Pacotes"
      titulo="Um pacote para cada momento da sua empresa."
      subtitulo="Preços claros, escopo definido. Comece pelo que faz sentido hoje e evolua quando estiver pronto."
    >
      <div className="grid gap-6 pt-3 md:grid-cols-3">
        {siteConfig.pacotes.map((p) => (
          <PacoteCard key={p.id} pacote={p} />
        ))}
      </div>
      <div className="mt-10 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
        <p className="text-muted">Não sabe qual escolher?</p>
        <ButtonLink href="/diagnostico" variante="fantasma" className="!px-0">
          Faça o diagnóstico e descubra <ArrowRight size={16} />
        </ButtonLink>
      </div>
    </Section>
  );
}

const iconesConcierge = [Home, Building2, HeartPulse, Smartphone, Landmark];

export function ConciergeFaixa() {
  return (
    <Section>
      <div className="grid items-center gap-12 rounded-3xl border border-navy-700 bg-gradient-to-br from-navy-800 to-navy-900 p-8 md:p-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">Concierge de chegada · serviço avulso</p>
          <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-4xl">
            Chegar aos EUA também é sobre casa, saúde e conta no banco.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Contrate só o que precisar, com ou sem um pacote de consultoria. Cuidamos do que tira o seu foco do negócio.
          </p>
          <p className="mt-6 text-sm text-muted">
            a partir de <span className="font-display text-2xl font-bold text-white">{formatUSD(siteConfig.concierge.precoDesde)}</span>{" "}
            por serviço
          </p>
          <ButtonLink href="/concierge" variante="secundario" className="mt-7">
            Conhecer o concierge <ArrowRight size={16} />
          </ButtonLink>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {siteConfig.concierge.servicos.slice(0, 5).map((s, i) => {
            const Icone = iconesConcierge[i];
            return (
              <li key={s.id} className="rounded-2xl border border-navy-700 bg-navy-900/70 p-5">
                <Icone size={22} className="text-brand" />
                <p className="mt-3 text-sm font-medium text-white">{s.nome}</p>
              </li>
            );
          })}
          <li className="flex items-center justify-center rounded-2xl border border-dashed border-navy-600 p-5 text-center text-sm text-muted">
            e mais
          </li>
        </ul>
      </div>
    </Section>
  );
}

export function AppsFaixa() {
  return (
    <Section className="!pt-0">
      <div className="relative overflow-hidden rounded-3xl border border-navy-700 bg-navy-950 p-8 md:p-12">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center">
          <div className="flex gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15"><Calculator className="text-brand" /></span>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15"><LayoutDashboard className="text-brand" /></span>
          </div>
          <div className="flex-1">
            <p className="eyebrow mb-2">Apps BizHub · em breve</p>
            <h2 className="font-display text-2xl font-bold text-white">Ferramentas digitais para empresas e pessoas a caminho dos EUA.</h2>
            <p className="mt-2 text-muted">Simuladores, portal do cliente e mais. Entre na lista e seja o primeiro a testar.</p>
          </div>
          <ButtonLink href="/apps" variante="secundario">Entrar na lista</ButtonLink>
        </div>
      </div>
    </Section>
  );
}

export function CtaFinal() {
  return (
    <Section className="!pt-0">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand to-brand-dark px-8 py-16 text-center md:px-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <h2 className="relative mx-auto max-w-3xl font-display text-3xl font-bold leading-tight text-white md:text-5xl">
          Descubra em 3 minutos qual é o próximo passo da sua empresa nos EUA.
        </h2>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/diagnostico" variante="secundario" className="!border-transparent !bg-navy-900 !text-white hover:!bg-navy-950">
            Fazer diagnóstico gratuito <ArrowRight size={18} />
          </ButtonLink>
          <ButtonLink href={siteConfig.contato.agendaUrl} externo variante="secundario" className="!border-white/50 !bg-transparent !text-white hover:!bg-white/10">
            Agendar conversa
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
