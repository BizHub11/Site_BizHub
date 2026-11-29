import type { Respostas } from "./recomendar";

export type Opcao = { valor: string; rotulo: string };

export type Pergunta = {
  id: keyof Respostas;
  titulo: string;
  ajuda?: string;
  tipo: "unica" | "multipla";
  opcoes: Opcao[];
};

export const perguntas: Pergunta[] = [
  {
    id: "estagio",
    titulo: "Em que estágio você está hoje?",
    tipo: "unica",
    opcoes: [
      { valor: "explorando", rotulo: "Estou apenas explorando possibilidades" },
      { valor: "seis-meses", rotulo: "Quero estruturar um plano nos próximos 6 meses" },
      { valor: "imediato", rotulo: "Já decidi internacionalizar e preciso de suporte imediato" },
    ],
  },
  {
    id: "setor",
    titulo: "Qual o setor de atuação da sua empresa?",
    tipo: "unica",
    opcoes: [
      { valor: "industria", rotulo: "Indústria" },
      { valor: "comercio", rotulo: "Comércio" },
      { valor: "servicos", rotulo: "Serviços" },
      { valor: "tecnologia", rotulo: "Tecnologia" },
      { valor: "saude-beleza", rotulo: "Saúde & Beleza" },
      { valor: "alimentacao", rotulo: "Alimentação" },
      { valor: "varejo", rotulo: "Varejo" },
      { valor: "outro", rotulo: "Outro" },
    ],
  },
  {
    id: "faturamento",
    titulo: "Qual o faturamento anual aproximado?",
    tipo: "unica",
    opcoes: [
      { valor: "ate-500k", rotulo: "Até R$ 500 mil" },
      { valor: "500k-2mi", rotulo: "R$ 500 mil a R$ 2 milhões" },
      { valor: "2-5mi", rotulo: "R$ 2 a R$ 5 milhões" },
      { valor: "5-10mi", rotulo: "R$ 5 a R$ 10 milhões" },
      { valor: "acima-10mi", rotulo: "Acima de R$ 10 milhões" },
    ],
  },
  {
    id: "jaExporta",
    titulo: "Você já exporta ou tem clientes ou parceiros no exterior?",
    tipo: "unica",
    opcoes: [
      { valor: "sim", rotulo: "Sim" },
      { valor: "nao", rotulo: "Não" },
    ],
  },
  {
    id: "produtoAdaptado",
    titulo: "Seu produto ou serviço já está adaptado ao mercado internacional?",
    ajuda: "Idioma, embalagem, certificações, rotulagem, normas locais etc.",
    tipo: "unica",
    opcoes: [
      { valor: "sim", rotulo: "Sim" },
      { valor: "parcial", rotulo: "Parcialmente" },
      { valor: "nao", rotulo: "Não" },
    ],
  },
  {
    id: "orcamento",
    titulo: "Você já tem orçamento reservado para a internacionalização?",
    tipo: "unica",
    opcoes: [
      { valor: "sim", rotulo: "Sim, já definido" },
      { valor: "parcial", rotulo: "Parcialmente" },
      { valor: "nao", rotulo: "Ainda não" },
    ],
  },
  {
    id: "servicos",
    titulo: "De quais serviços você acredita precisar neste momento?",
    ajuda: "Marque quantos quiser.",
    tipo: "multipla",
    opcoes: [
      { valor: "estudo-mercado", rotulo: "Estudo de mercado e viabilidade" },
      { valor: "plano-negocios", rotulo: "Business Plan (Plano de Negócios Internacional)" },
      { valor: "registro-empresa", rotulo: "Abertura da empresa nos EUA (com contador/advogado parceiro)" },
      { valor: "fiscal-contabil", rotulo: "Contabilidade e planejamento tributário (com parceiro)" },
      { valor: "parceiros", rotulo: "Busca de parceiros, clientes e distribuidores" },
      { valor: "digital", rotulo: "Estruturação digital (site, canais, marketing)" },
      { valor: "concierge", rotulo: "Concierge de chegada (moradia, saúde, banco, celular)" },
    ],
  },
];

export function rotuloDe(id: keyof Respostas, valor: string): string {
  return perguntas.find((p) => p.id === id)?.opcoes.find((o) => o.valor === valor)?.rotulo ?? valor;
}

export function valoresDe(id: keyof Respostas): [string, ...string[]] {
  const vs = perguntas.find((p) => p.id === id)!.opcoes.map((o) => o.valor);
  return vs as [string, ...string[]];
}

/** Índice da primeira pergunta sem resposta, ou null se todas foram respondidas. */
export function primeiraPendente(r: Partial<Omit<Respostas, "servicos">> & { servicos: string[] }): number | null {
  const i = perguntas.findIndex((p) =>
    p.tipo === "multipla" ? r.servicos.length === 0 : !r[p.id as Exclude<keyof Respostas, "servicos">],
  );
  return i === -1 ? null : i;
}
