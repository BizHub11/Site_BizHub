import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { formatUSD, siteConfig, whatsappLink } from "./site";

describe("siteConfig", () => {
  it("tem os três pacotes com os preços aprovados", () => {
    expect(siteConfig.pacotes.map((p) => [p.id, p.precoDesde])).toEqual([
      ["explorar", 1990],
      ["entrar", 5900],
      ["operar", 12900],
    ]);
  });

  it("concierge custa a partir de US$ 490 por serviço", () => {
    expect(siteConfig.concierge.precoDesde).toBe(490);
  });

  it("formata dólares no padrão brasileiro", () => {
    expect(formatUSD(12900)).toBe("US$ 12.900");
    expect(formatUSD(490)).toBe("US$ 490");
  });

  it("gera link de WhatsApp com mensagem codificada", () => {
    expect(whatsappLink("Olá")).toBe("https://wa.me/5519983312777?text=Ol%C3%A1");
    expect(whatsappLink()).toBe("https://wa.me/5519983312777");
  });

  it("e-mail comercial do site é o do domínio", () => {
    expect(siteConfig.contato.email).toBe("contato@bizhub.com.br");
  });

  it("agendamento aponta para a página de horários do Google Agenda", () => {
    expect(siteConfig.contato.agendaUrl).toBe("https://calendar.app.google/BaAkAsU518U3wWHY6");
  });

  it("não menciona vistos nem imigração", () => {
    expect(JSON.stringify(siteConfig).toLowerCase()).not.toMatch(/visto|imigra/);
  });

  it("enquanto a LLC não existe, o site usa só o nome comercial", () => {
    const arquivos = [
      "src/components/layout/Footer.tsx",
      "src/app/privacidade/page.tsx",
      "src/app/termos/page.tsx",
    ].map((f) => readFileSync(f, "utf8"));
    expect(JSON.stringify(siteConfig) + arquivos.join("")).not.toMatch(/LLC|razaoSocial/);
  });

  it("privacidade tem e-mail próprio e as páginas legais não são mais provisórias", () => {
    expect(siteConfig.contato.emailPrivacidade).toBe("bizhubinter@gmail.com");
    const legal = ["src/components/ui/TextoLegal.tsx", "src/app/privacidade/page.tsx", "src/app/termos/page.tsx"]
      .map((f) => readFileSync(f, "utf8"))
      .join("");
    expect(legal).not.toMatch(/provisório/i);
    expect(legal.toLowerCase()).not.toMatch(/\bvistos?\b|imigra/);
  });

  it("Operar deixa claro que honorários de parceiros são à parte", () => {
    const operar = siteConfig.pacotes.find((p) => p.id === "operar")!;
    expect(operar.observacao).toMatch(/parceiros.*à parte/i);
    expect(operar.inclui.join(" ")).toMatch(/parceir/);
  });
});
