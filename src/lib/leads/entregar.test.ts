import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { LeadSchema, type Lead } from "./schema";
import { entregarLead } from "./entregar";

const diagnostico = {
  tipo: "diagnostico",
  nome: "Maria Souza",
  empresa: "Souza Alimentos",
  email: "maria@souza.com.br",
  whatsapp: "+55 11 99999-8888",
  consentimento: true,
  respostas: {
    estagio: "seis-meses",
    setor: "alimentacao",
    faturamento: "2-5mi",
    jaExporta: "nao",
    produtoAdaptado: "parcial",
    orcamento: "sim",
    servicos: ["plano-negocios", "concierge"],
  },
} as const;

function primeiroErro(input: unknown, campo: string) {
  const r = LeadSchema.safeParse(input);
  expect(r.success).toBe(false);
  return r.error!.issues.find((i) => i.path.join(".") === campo)?.message;
}

describe("LeadSchema", () => {
  it("aceita um diagnóstico válido", () => {
    expect(LeadSchema.safeParse(diagnostico).success).toBe(true);
  });
  it("rejeita sem consentimento", () => {
    expect(primeiroErro({ ...diagnostico, consentimento: false }, "consentimento")).toBe(
      "É preciso aceitar a política de privacidade",
    );
  });
  it("rejeita e-mail inválido", () => {
    expect(primeiroErro({ ...diagnostico, email: "joao@" }, "email")).toBe("Informe um e-mail válido");
  });
  it("rejeita whatsapp curto no diagnóstico", () => {
    expect(primeiroErro({ ...diagnostico, whatsapp: "1234" }, "whatsapp")).toBe(
      "Informe um WhatsApp com DDD",
    );
  });
  it("waitlist precisa só de e-mail e consentimento", () => {
    expect(LeadSchema.safeParse({ tipo: "waitlist", email: "a@b.co", consentimento: true }).success).toBe(true);
  });
  it("rejeita setor fora das opções, em português", () => {
    const r = LeadSchema.safeParse({ ...diagnostico, respostas: { ...diagnostico.respostas, setor: "<script>" } });
    expect(r.success).toBe(false);
    expect(r.error!.issues[0].message).toBe("Resposta inválida");
  });
  it("rejeita serviço desconhecido", () => {
    expect(
      LeadSchema.safeParse({ ...diagnostico, respostas: { ...diagnostico.respostas, servicos: ["x"] } }).success,
    ).toBe(false);
  });
  it("limita o tamanho da mensagem", () => {
    const lead = { tipo: "contato", nome: "Ana", email: "a@b.co", consentimento: true, mensagem: "a".repeat(5001) };
    expect(LeadSchema.safeParse(lead).success).toBe(false);
  });
  it("limita o tamanho do nome", () => {
    expect(LeadSchema.safeParse({ ...diagnostico, nome: "a".repeat(121) }).success).toBe(false);
  });
  it("rejeita serviço de concierge desconhecido", () => {
    const lead = { tipo: "concierge", nome: "Ana", email: "a@b.co", whatsapp: "11999998888", consentimento: true, servicos: ["iate"] };
    expect(LeadSchema.safeParse(lead).success).toBe(false);
  });

  it("contato exige mensagem", () => {
    expect(
      LeadSchema.safeParse({ tipo: "contato", nome: "Ana", email: "a@b.co", consentimento: true, mensagem: "" })
        .success,
    ).toBe(false);
  });
});

describe("entregarLead", () => {
  let dir: string;
  const env = { ...process.env };
  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), "leads-"));
    delete process.env.GMAIL_USER;
    delete process.env.GMAIL_APP_PASSWORD;
  });
  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
    process.env = { ...env };
  });

  it("sem credenciais Gmail grava arquivo", async () => {
    const lead = LeadSchema.parse(diagnostico) as Lead;
    const r = await entregarLead(lead, { dir });
    expect(r.via).toBe("arquivo");
    expect(readdirSync(dir)).toHaveLength(1);
  });

  it("se o e-mail falhar, guarda cópia em arquivo e propaga o erro", async () => {
    process.env.GMAIL_USER = "x@exemplo.com";
    process.env.GMAIL_APP_PASSWORD = "senha";
    const lead = LeadSchema.parse(diagnostico) as Lead;
    const falha = { sendMail: async () => { throw new Error("auth falhou"); } };
    await expect(entregarLead(lead, { dir, transporte: falha })).rejects.toThrow("auth falhou");
    expect(readdirSync(dir)).toHaveLength(1);
  });

  it("sem disco gravável (Vercel), e-mail falho registra o lead no log e propaga o erro", async () => {
    process.env.GMAIL_USER = "x@exemplo.com";
    process.env.GMAIL_APP_PASSWORD = "senha";
    const lead = LeadSchema.parse(diagnostico) as Lead;
    const falha = { sendMail: async () => { throw new Error("auth falhou"); } };
    const bloqueado = path.join(dir, "arquivo-comum");
    writeFileSync(bloqueado, "");
    const erros: string[] = [];
    const spy = vi.spyOn(console, "error").mockImplementation((...a) => { erros.push(a.join(" ")); });
    await expect(entregarLead(lead, { dir: bloqueado, transporte: falha })).rejects.toThrow("auth falhou");
    spy.mockRestore();
    expect(erros.join("\n")).toContain(lead.email);
  });

  it("sem Gmail e sem disco gravável, registra o lead no log sem falhar", async () => {
    const lead = LeadSchema.parse(diagnostico) as Lead;
    const bloqueado = path.join(dir, "arquivo-comum");
    writeFileSync(bloqueado, "");
    const erros: string[] = [];
    const spy = vi.spyOn(console, "error").mockImplementation((...a) => { erros.push(a.join(" ")); });
    const r = await entregarLead(lead, { dir: bloqueado });
    spy.mockRestore();
    expect(r.via).toBe("log");
    expect(erros.join("\n")).toContain(lead.email);
  });

  it("arquivo do diagnóstico contém tipo e recomendação", async () => {
    const lead = LeadSchema.parse(diagnostico) as Lead;
    await entregarLead(lead, { dir });
    const [f] = readdirSync(dir);
    expect(f).toMatch(/-diagnostico\.json$/);
    const salvo = JSON.parse(readFileSync(path.join(dir, f), "utf8"));
    expect(salvo.tipo).toBe("diagnostico");
    expect(salvo.recomendacao.pacote).toBe("entrar");
    expect(salvo.recomendacao.sugerirConcierge).toBe(true);
  });
});
