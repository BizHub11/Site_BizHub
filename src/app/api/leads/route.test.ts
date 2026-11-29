import { describe, expect, it } from "vitest";
import { POST } from "./route";

function req(body: string, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body,
  });
}

describe("POST /api/leads", () => {
  it("rejeita payload acima de 32KB", async () => {
    const res = await POST(req(JSON.stringify({ tipo: "waitlist", email: "a@b.co", consentimento: true, x: "a".repeat(40_000) })));
    expect(res.status).toBe(413);
  });
  it("honeypot preenchido responde ok sem entregar", async () => {
    const res = await POST(req(JSON.stringify({ tipo: "waitlist", email: "a@b.co", consentimento: true, site: "http://spam" })));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, recomendacao: null });
  });
});
