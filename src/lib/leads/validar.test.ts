import { describe, expect, it } from "vitest";
import { validar } from "./validar";

describe("validar (cliente)", () => {
  it("e-mail", () => {
    expect(validar.email("joao@")).toBe("Informe um e-mail válido");
    expect(validar.email("joao@empresa.com.br")).toBeUndefined();
  });
  it("whatsapp com DDD", () => {
    expect(validar.whatsapp("99999-888")).toBe("Informe um WhatsApp com DDD");
    expect(validar.whatsapp("(19) 98331-2777")).toBeUndefined();
  });
  it("nome", () => {
    expect(validar.nome(" ")).toBe("Informe seu nome");
    expect(validar.nome("Ana")).toBeUndefined();
  });
});
