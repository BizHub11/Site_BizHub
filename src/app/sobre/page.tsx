import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, BarChart3, ExternalLink, GraduationCap, Handshake, Languages, Layers, ShieldCheck } from "lucide-react";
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

const trajetoria = [
  { valor: "20+ anos", texto: "em desenvolvimento de negócios, expansão de mercados e consultoria estratégica" },
  { valor: "16 meses", texto: "para o retorno do investimento em uma startup de biotecnologia, em setor regulado" },
  { valor: "5 unidades", texto: "franqueadas abertas em 12 meses na expansão de uma rede imobiliária regional" },
  { valor: "+25%", texto: "de crescimento anual com aquisição e renovação estratégica de contratos" },
];

const formacao = [
  { icone: GraduationCap, texto: "MBA em Marketing Internacional — Ohio University e Fundação Getulio Vargas (FGV)" },
  { icone: GraduationCap, texto: "Administração com ênfase em Comércio Exterior" },
  { icone: Languages, texto: "Inglês na University of Georgia (EUA) · português nativo, inglês fluente e espanhol" },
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
      <Section eyebrow="Quem está à frente" titulo="Experiência nos dois lados da fronteira.">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <aside className="rounded-2xl border border-navy-700 bg-navy-800/60 p-8">
            <div className="relative -mx-8 -mt-8 mb-6 aspect-[4/5] overflow-hidden rounded-t-2xl bg-[radial-gradient(ellipse_70%_55%_at_55%_35%,rgb(240_122_18/0.35),transparent_70%),linear-gradient(180deg,var(--color-navy-700),var(--color-navy-950))]">
              <Image
                src="/equipe/bruno-ortolan.png"
                alt="Bruno Ortolan, fundador da BizHub Business Intelligence"
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-navy-800 to-transparent" />
            </div>
            <p className="font-display text-2xl font-bold text-white">Bruno Ortolan</p>
            <p className="mt-1 text-sm text-brand">Fundador e consultor de internacionalização</p>
            <ul className="mt-8 space-y-4 text-sm text-ink/90">
              {formacao.map((f) => (
                <li key={f.texto} className="flex gap-3">
                  <f.icone size={18} className="mt-0.5 shrink-0 text-brand" />
                  {f.texto}
                </li>
              ))}
            </ul>
            <a
              href="https://www.linkedin.com/in/bruno-cia-elias-ortolan"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand"
            >
              Ver perfil no LinkedIn <ExternalLink size={16} />
            </a>
          </aside>

          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Bruno Ortolan tem mais de 20 anos de experiência em desenvolvimento de negócios, expansão de mercados e
              consultoria estratégica, em setores como infraestrutura, tecnologia, mercado imobiliário, biotecnologia e
              comércio internacional.
            </p>
            <p>
              Antes de fundar a BizHub, estruturou e executou estratégias de entrada no mercado americano para empresas
              brasileiras, atuando entre Orlando, na Flórida, e o interior de São Paulo. Dessa experiência nasceu a
              metodologia da BizHub, que reúne pesquisa de mercado, estudos de viabilidade e plano de execução em um só
              processo.
            </p>
            <p>
              Ele também conhece o lado de quem empreende. Foi sócio-fundador do primeiro laboratório de
              criopreservação de células-tronco do interior paulista, ligado a uma matriz nos Estados Unidos, e levou o
              negócio ao retorno do investimento em 16 meses. Ao longo da carreira, conduziu negociações de grande porte
              no Brasil e nos EUA, com empresas privadas e órgãos públicos.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trajetoria.map((t) => (
            <div key={t.valor} className="rounded-2xl border border-navy-700 bg-navy-900/60 p-6">
              <p className="whitespace-nowrap font-display text-3xl font-bold text-gradient-brand">{t.valor}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.texto}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted/80">Resultados da trajetória profissional do fundador.</p>

        <div className="mt-12 text-center">
          <ButtonLink href="/diagnostico">
            Começar pelo diagnóstico <ArrowRight size={18} />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
