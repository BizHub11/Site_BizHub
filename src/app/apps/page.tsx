import type { Metadata } from "next";
import { Calculator, FolderKanban, LayoutDashboard } from "lucide-react";
import { PageHero, Section } from "@/components/ui/Section";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Apps BizHub — em breve",
  description: "Ferramentas digitais para empresas e pessoas a caminho dos EUA.",
};

const ideias = [
  {
    icone: Calculator,
    nome: "Simulador de custos por cidade",
    desc: "Compare quanto custa operar e viver em diferentes cidades americanas antes de decidir.",
  },
  {
    icone: LayoutDashboard,
    nome: "Portal do cliente",
    desc: "Acompanhe cada etapa da sua internacionalização, documentos e prazos em um só lugar.",
  },
  {
    icone: FolderKanban,
    nome: "Biblioteca e checklists",
    desc: "Guias, modelos e checklists práticos para quem está estruturando a operação nos EUA.",
  },
];

export default function AppsPage() {
  return (
    <>
      <PageHero
        eyebrow="Apps BizHub · em breve"
        titulo={<>Ferramentas digitais para empresas e pessoas a caminho dos EUA.</>}
        subtitulo="Estamos construindo soluções para pessoa física e jurídica. Entre na lista de espera e teste antes de todo mundo."
      />
      <Section className="!pt-16">
        <div className="grid gap-5 md:grid-cols-3">
          {ideias.map((i) => (
            <article key={i.nome} className="relative rounded-2xl border border-dashed border-navy-600 bg-navy-800/40 p-7">
              <span className="absolute right-5 top-5 rounded-full bg-navy-700 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
                Em estudo
              </span>
              <i.icone className="text-brand" size={28} />
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{i.nome}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{i.desc}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-16 max-w-xl rounded-3xl border border-navy-700 bg-navy-800/60 p-8 md:p-10">
          <h2 className="font-display text-2xl font-bold text-white">Entre na lista de espera</h2>
          <p className="mb-6 mt-2 text-muted">Avisamos você assim que o primeiro app estiver disponível.</p>
          <LeadForm tipo="waitlist" campos={["nome", "email"]} botao="Quero ser avisado" sucesso="Pronto! Você está na lista." />
        </div>
      </Section>
    </>
  );
}
