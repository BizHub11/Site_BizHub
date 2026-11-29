import { Compass, Map, Rocket } from "lucide-react";
import { Section } from "@/components/ui/Section";

export const fases = [
  {
    n: "01",
    icone: Compass,
    nome: "Estratégia",
    pergunta: "Onde queremos chegar e por quê?",
    itens: [
      "Visão, missão e posicionamento nos EUA",
      "Análise SWOT e PESTEL",
      "Mercados e públicos-alvo prioritários",
      "Business Plan (Plano de Negócios Internacional)",
    ],
  },
  {
    n: "02",
    icone: Map,
    nome: "Planejamento",
    pergunta: "Como vamos chegar lá?",
    itens: [
      "Estrutura tributária e societária, com parceiros",
      "Compliance regulatório e adaptação do produto",
      "Marketing, canais e precificação",
      "Plano operacional e logístico",
    ],
  },
  {
    n: "03",
    icone: Rocket,
    nome: "Execução",
    pergunta: "O que fazemos hoje, amanhã e na próxima semana?",
    itens: [
      "Abertura da empresa com contador parceiro",
      "Busca de parceiros e distribuidores",
      "POPs, checklists e rotinas de compliance",
      "Suporte ao go-live",
    ],
  },
];

export function Fases() {
  return (
    <Section
      eyebrow="Metodologia"
      titulo={<>Três fases. Uma jornada completa, sem lacunas.</>}
      subtitulo="Cada fase reduz riscos para a seguinte. Você entra na fase em que está e avança com segurança."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {fases.map((f) => (
          <article
            key={f.n}
            className="group relative overflow-hidden rounded-2xl border border-navy-700 bg-navy-800/60 p-7 transition-colors hover:border-brand/60"
          >
            <span className="absolute right-6 top-5 font-display text-6xl font-extrabold text-navy-700/60 transition-colors group-hover:text-brand/20">
              {f.n}
            </span>
            <f.icone className="text-brand" size={28} />
            <h3 className="mt-6 font-display text-2xl font-bold text-white">{f.nome}</h3>
            <p className="mt-1 text-sm italic text-muted">{f.pergunta}</p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink/90">
              {f.itens.map((i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {i}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
