import type { Metadata } from "next";
import { ArrowRight, Check, Minus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PacoteCard } from "@/components/pacotes/PacoteCard";
import { PageHero, Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Pacotes",
  description: "Explorar, Entrar e Operar: pacotes de internacionalização com preço claro e escopo definido.",
};

const comparativo: { item: string; em: ("explorar" | "entrar" | "operar")[] }[] = [
  { item: "Diagnóstico de prontidão internacional", em: ["explorar", "entrar", "operar"] },
  { item: "Estudo de mercado e concorrência", em: ["explorar", "entrar", "operar"] },
  { item: "Análise de viabilidade técnica, financeira e geográfica", em: ["explorar", "entrar", "operar"] },
  { item: "Roadmap de internacionalização", em: ["explorar", "entrar", "operar"] },
  { item: "Business Plan (Plano de Negócios Internacional)", em: ["entrar", "operar"] },
  { item: "SWOT, PESTEL e estratégia de entrada", em: ["entrar", "operar"] },
  { item: "Go-to-market: canais, precificação e lançamento", em: ["entrar", "operar"] },
  { item: "Recomendação de estrutura societária e tributária", em: ["entrar", "operar"] },
  { item: "Planejamento tributário e societário (com parceiros*)", em: ["operar"] },
  { item: "Compliance regulatório: licenças, certificações e rotulagem", em: ["operar"] },
  { item: "Abertura da empresa, EIN e conta bancária (com parceiros*)", em: ["operar"] },
  { item: "Plano operacional e logístico", em: ["operar"] },
  { item: "Busca de parceiros e distribuidores", em: ["operar"] },
  { item: "Suporte ao go-live com POPs e checklists", em: ["operar"] },
];

export default function PacotesPage() {
  return (
    <>
      <PageHero
        eyebrow="Pacotes"
        titulo={<>Escolha o ponto de partida certo para a sua empresa.</>}
        subtitulo="Cada pacote inclui o anterior. Comece pelo que faz sentido hoje e evolua no seu ritmo. Os valores são de entrada e são ajustados ao escopo depois de uma conversa."
      />
      <Section className="!pt-16">
        <div className="grid gap-6 pt-3 md:grid-cols-3">
          {siteConfig.pacotes.map((p) => (
            <PacoteCard key={p.id} pacote={p} detalhado />
          ))}
        </div>
      </Section>

      <Section eyebrow="Comparativo" titulo="O que está incluído em cada pacote" className="!pt-0">
        <div className="overflow-x-auto rounded-2xl border border-navy-700">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-navy-800">
              <tr>
                <th className="px-5 py-4 font-semibold text-white">Entregável</th>
                {siteConfig.pacotes.map((p) => (
                  <th key={p.id} className={`px-5 py-4 text-center font-semibold ${p.destaque ? "text-brand" : "text-white"}`}>
                    {p.nome}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparativo.map((linha) => (
                <tr key={linha.item} className="border-t border-navy-700/70 odd:bg-navy-900/40">
                  <td className="px-5 py-3.5 text-ink/90">{linha.item}</td>
                  {siteConfig.pacotes.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 text-center">
                      {linha.em.includes(p.id) ? (
                        <Check size={18} className="mx-auto text-brand" aria-label="incluído" />
                      ) : (
                        <Minus size={18} className="mx-auto text-navy-600" aria-label="não incluído" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          * A BizHub coordena contador e advogado parceiros. Os honorários e as taxas desses parceiros (contabilidade,
          jurídico, taxas estaduais) são cobrados à parte, diretamente por eles.
        </p>
        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-navy-700 bg-navy-800/60 p-8 sm:flex-row sm:items-center">
          <div className="flex-1">
            <p className="font-display text-xl font-semibold text-white">Não sabe qual escolher?</p>
            <p className="mt-1 text-muted">Responda 8 perguntas e receba a indicação do pacote ideal em 3 minutos.</p>
          </div>
          <ButtonLink href="/diagnostico">
            Fazer diagnóstico <ArrowRight size={18} />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
