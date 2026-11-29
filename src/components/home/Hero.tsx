import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { perguntas } from "@/lib/diagnostico/perguntas";

export function Hero() {
  const estagio = perguntas[0];
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 md:pb-28 md:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
      <div className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full bg-brand/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 top-80 h-80 w-80 rounded-full bg-[#2b4fd8]/15 blur-[110px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="eyebrow mb-6">Internacionalização Brasil → EUA</p>
          <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-[3.6rem]">
            Leve sua empresa para os Estados Unidos com <span className="text-gradient-brand">dados</span>, não com palpites.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Estratégia, planejamento e execução, do estudo de mercado ao go-live da sua operação americana, com
            uma consultoria que entende os dois lados.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/diagnostico">
              Fazer diagnóstico gratuito <ArrowRight size={18} />
            </ButtonLink>
            <ButtonLink href="/pacotes" variante="secundario">
              Ver pacotes
            </ButtonLink>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-navy-700/70 pt-8">
            {[
              ["3 fases", "Estratégia, plano e execução"],
              ["BR ↔ EUA", "Atuação nos dois países"],
              ["3 min", "Para o seu diagnóstico"],
            ].map(([n, t]) => (
              <div key={n}>
                <dt className="whitespace-nowrap font-display text-lg font-bold text-white sm:text-xl">{n}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted">{t}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-brand/50 via-navy-700 to-navy-700" />
          <div className="relative rounded-3xl bg-navy-800/95 p-7 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="font-semibold uppercase tracking-[0.16em]">Diagnóstico gratuito</span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} /> ~3 min
              </span>
            </div>
            <div className="mt-4 h-1 rounded-full bg-navy-700">
              <div className="h-1 w-[12.5%] rounded-full bg-brand" />
            </div>
            <p className="mt-6 font-display text-xl font-semibold text-white">{estagio.titulo}</p>
            <p className="mt-1 text-sm text-muted">Escolha uma opção para começar.</p>
            <div className="mt-5 space-y-2.5">
              {estagio.opcoes.map((o) => (
                <Link
                  key={o.valor}
                  href={`/diagnostico?estagio=${o.valor}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-navy-700 bg-navy-900/60 px-4 py-3.5 text-sm text-ink transition-all hover:border-brand hover:bg-brand/10"
                >
                  {o.rotulo}
                  <ArrowRight size={16} className="shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                </Link>
              ))}
            </div>
            <p className="mt-5 text-xs text-muted">
              No final, você recebe a indicação do pacote ideal para o seu momento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
