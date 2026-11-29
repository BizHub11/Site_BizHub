import type { PacoteId } from "@/config/site";

export type Estagio = "explorando" | "seis-meses" | "imediato";
type SimNao = "sim" | "nao";
type SimParcialNao = "sim" | "parcial" | "nao";

export type Respostas = {
  estagio: Estagio;
  setor: string;
  faturamento: string;
  jaExporta: SimNao;
  produtoAdaptado: SimParcialNao;
  orcamento: SimParcialNao;
  servicos: string[];
};

export type Recomendacao = {
  pacote: PacoteId;
  sugerirConcierge: boolean;
  motivo: string;
};

const ORDEM: PacoteId[] = ["explorar", "entrar", "operar"];
const BASE: Record<Estagio, number> = { explorando: 0, "seis-meses": 1, imediato: 2 };

type Prontidao = "alta" | "media" | "baixa";

function prontidao(r: Respostas): Prontidao {
  if (r.jaExporta === "sim" && r.produtoAdaptado === "sim" && r.orcamento === "sim") return "alta";
  const negativos = [r.jaExporta, r.produtoAdaptado, r.orcamento].filter((v) => v === "nao").length;
  return negativos >= 2 ? "baixa" : "media";
}

const MOTIVO_ESTAGIO: Record<Estagio, string> = {
  explorando: "Você está avaliando possibilidades",
  "seis-meses": "Você quer estruturar um plano nos próximos meses",
  imediato: "Você já decidiu e precisa de suporte imediato",
};

export function recomendar(r: Respostas): Recomendacao {
  const nivelProntidao = prontidao(r);
  let nivel = BASE[r.estagio];
  let complemento: string;

  if (nivelProntidao === "alta" && nivel < 2) {
    nivel += 1;
    complemento =
      "e sua empresa já mostra alta prontidão (já atua fora, produto adaptado e orçamento definido), então dá para avançar um passo.";
  } else if (nivelProntidao === "baixa" && r.estagio === "imediato") {
    nivel = 1;
    complemento =
      ", mas alguns pilares ainda precisam de base (experiência internacional, adaptação do produto ou orçamento). O caminho mais seguro é planejar bem antes de executar.";
  } else if (nivelProntidao === "alta") {
    complemento = "e sua empresa já tem a base para executar com segurança.";
  } else {
    complemento = "e este é o passo que melhor equilibra investimento e segurança agora.";
  }

  return {
    pacote: ORDEM[nivel],
    sugerirConcierge: r.servicos.includes("concierge"),
    motivo: `${MOTIVO_ESTAGIO[r.estagio]}${complemento.startsWith(",") ? "" : " "}${complemento}`,
  };
}
