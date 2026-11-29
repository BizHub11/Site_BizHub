import { describe, expect, it } from "vitest";
import { recomendar, type Respostas } from "./recomendar";
import { perguntas } from "./perguntas";

const media = { jaExporta: "nao", produtoAdaptado: "parcial", orcamento: "parcial" } as const;
const alta = { jaExporta: "sim", produtoAdaptado: "sim", orcamento: "sim" } as const;
const baixa = { jaExporta: "nao", produtoAdaptado: "nao", orcamento: "parcial" } as const;

function r(over: Partial<Respostas>): Respostas {
  return {
    estagio: "explorando",
    setor: "tecnologia",
    faturamento: "2-5mi",
    servicos: ["estudo-mercado"],
    ...media,
    ...over,
  };
}

describe("recomendar", () => {
  it("explorando + prontidão média → explorar", () => {
    expect(recomendar(r({ estagio: "explorando" })).pacote).toBe("explorar");
  });
  it("6 meses + prontidão média → entrar", () => {
    expect(recomendar(r({ estagio: "seis-meses" })).pacote).toBe("entrar");
  });
  it("imediato + prontidão média → operar", () => {
    expect(recomendar(r({ estagio: "imediato" })).pacote).toBe("operar");
  });
  it("explorando + prontidão alta sobe para entrar", () => {
    expect(recomendar(r({ estagio: "explorando", ...alta })).pacote).toBe("entrar");
  });
  it("6 meses + prontidão alta sobe para operar", () => {
    expect(recomendar(r({ estagio: "seis-meses", ...alta })).pacote).toBe("operar");
  });
  it("imediato + prontidão baixa fica em entrar", () => {
    expect(recomendar(r({ estagio: "imediato", ...baixa })).pacote).toBe("entrar");
  });
  it("operar não sobe além do topo", () => {
    expect(recomendar(r({ estagio: "imediato", ...alta })).pacote).toBe("operar");
  });
  it("sugere concierge quando marcado", () => {
    expect(recomendar(r({ servicos: ["concierge"] })).sugerirConcierge).toBe(true);
    expect(recomendar(r({})).sugerirConcierge).toBe(false);
  });
  it("motivo nunca é vazio", () => {
    for (const estagio of ["explorando", "seis-meses", "imediato"] as const)
      for (const p of [media, alta, baixa])
        expect(recomendar(r({ estagio, ...p })).motivo.length).toBeGreaterThan(20);
  });
});

describe("perguntas", () => {
  it("tem 7 perguntas na ordem do spec", () => {
    expect(perguntas.map((p) => p.id)).toEqual([
      "estagio", "setor", "faturamento", "jaExporta", "produtoAdaptado", "orcamento", "servicos",
    ]);
  });
  it("só a de serviços é múltipla e inclui concierge", () => {
    expect(perguntas.filter((p) => p.tipo === "multipla").map((p) => p.id)).toEqual(["servicos"]);
    expect(perguntas.at(-1)!.opcoes.map((o) => o.valor)).toContain("concierge");
  });
  it("serviços usam Business Plan e sinalizam parceiros", () => {
    const rotulos = perguntas.at(-1)!.opcoes.map((o) => o.rotulo);
    expect(rotulos).toContain("Business Plan (Plano de Negócios Internacional)");
    expect(rotulos.filter((r) => /parceiro\)$/.test(r))).toHaveLength(2);
  });
  it("estágio usa os textos do Jotform", () => {
    expect(perguntas[0].opcoes.map((o) => o.rotulo)).toEqual([
      "Estou apenas explorando possibilidades",
      "Quero estruturar um plano nos próximos 6 meses",
      "Já decidi internacionalizar e preciso de suporte imediato",
    ]);
  });
});

import { primeiraPendente } from "./perguntas";

describe("primeiraPendente", () => {
  it("aponta a primeira pergunta sem resposta", () => {
    expect(primeiraPendente({ estagio: "imediato", servicos: [] })).toBe(1);
  });
  it("serviços vazio conta como pendente", () => {
    expect(
      primeiraPendente({
        estagio: "imediato", setor: "tecnologia", faturamento: "2-5mi",
        jaExporta: "sim", produtoAdaptado: "sim", orcamento: "sim", servicos: [],
      }),
    ).toBe(6);
  });
  it("tudo respondido → null", () => {
    expect(
      primeiraPendente({
        estagio: "imediato", setor: "tecnologia", faturamento: "2-5mi",
        jaExporta: "sim", produtoAdaptado: "sim", orcamento: "sim", servicos: ["digital"],
      }),
    ).toBeNull();
  });
});
