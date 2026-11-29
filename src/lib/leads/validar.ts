/** Validação no cliente, com as mesmas mensagens do servidor (schema.ts). */
export const validar = {
  email: (v: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? undefined : "Informe um e-mail válido",
  whatsapp: (v: string) => (v.replace(/\D/g, "").length >= 10 ? undefined : "Informe um WhatsApp com DDD"),
  nome: (v: string) => (v.trim().length >= 2 ? undefined : "Informe seu nome"),
};
