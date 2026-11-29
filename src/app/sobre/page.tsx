import type { Metadata } from "next";
import { ArrowRight, BarChart3, Handshake, Layers, ShieldCheck, Users } from "lucide-react";
import { Fases } from "@/components/home/Fases";
import { PageHero, Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Consultoria e metodologia",
  description: "Como a BizHub leva empresas brasileiras aos EUA: estratégia, planejamento e execução.",
};

const diferenciais = [
  {
    icone: BarChart3,
    titulo: "Decisões baseadas em dados",
    texto: "Viabilidade técnica, financeira e geográfica antes de qualquer investimento relevante.",
  },
  {
    icone: Layers,
    titulo: "Do plano à operação",
    texto: "Uma única equipe conecta estratégia, plano tático e execução diária, sem lacunas entre fornecedores.",
  },
  {
    icone: ShieldCheck,
    titulo: "Foco em minimizar riscos",
    texto: "Tributário, regulatório, logístico e trabalhista mapeados antes de virarem problema.",
  },
  {
    icone: Handshake,
    titulo: "Rede nos dois países",
    texto: "Contadores, advogados, despachantes, 3PLs e distribuidores de confiança no Brasil e nos EUA.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Consultoria"
        titulo={<>Internacionalizar é um projeto de estratégia, não de sorte.</>}
        subtitulo="A BizHub Business Intelligence ajuda empresas brasileiras a entrar e crescer no mercado americano, com método, dados e execução acompanhada."
      />
      <Fases />
      <Section eyebrow="Por que a BizHub" titulo="O que muda quando você tem um método." className="bg-navy-950/60">
        <div className="grid gap-5 sm:grid-cols-2">
          {diferenciais.map((d) => (
            <article key={d.titulo} className="flex gap-5 rounded-2xl border border-navy-700 bg-navy-800/50 p-7">
              <d.icone className="shrink-0 text-brand" size={28} />
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{d.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow="Quem somos" titulo="Equipe e cases">
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-navy-600 p-12 text-center">
          <Users className="text-navy-600" size={40} />
          <p className="mt-4 font-display text-lg font-semibold text-white">Em breve</p>
          <p className="mt-2 max-w-md text-sm text-muted">
            Espaço reservado para a apresentação da equipe e dos cases de clientes.
          </p>
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href="/diagnostico">
            Começar pelo diagnóstico <ArrowRight size={18} />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
