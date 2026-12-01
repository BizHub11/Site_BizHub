/**
 * Conteúdo variável do site: contatos, preços, links.
 * Edite aqui para trocar dados sem mexer nos componentes.
 */

export type PacoteId = "explorar" | "entrar" | "operar";

export type Pacote = {
  id: PacoteId;
  nome: string;
  precoDesde: number;
  resumo: string;
  paraQuem: string;
  inclui: string[];
  prazo: string;
  destaque?: boolean;
  /** Nota exibida no card, por exemplo sobre custos de parceiros. */
  observacao?: string;
};

export type ServicoConcierge = {
  id: string;
  nome: string;
  descricao: string;
};

const WHATSAPP = "5519983312777";

export const siteConfig = {
  url: "https://bizhub.com.br",
  brand: {
    nome: "BizHub Business Intelligence",
    slogan: "Internacionalização Brasil → EUA com dados, não com palpites.",
  },
  contato: {
    email: "bruno.ortolan@gmail.com",
    emailPrivacidade: "bizhubinter@gmail.com",
    whatsapp: WHATSAPP,
    whatsappExibicao: "+55 19 98331-2777",
    // Substitua pelo link da sua página de agendamento do Google Agenda
    // (Agenda → Criar → Agenda de horários → Compartilhar → link da página de reserva).
    agendaUrl: "https://calendar.app.google/BaAkAsU518U3wWHY6",
    jotformUrl: "https://form.jotform.com/bizhubbi/avaliacao-de-viabilidade",
  },
  pacotes: [
    {
      id: "explorar",
      nome: "Explorar",
      precoDesde: 1990,
      resumo: "Estudo de mercado e viabilidade",
      paraQuem: "Para quem está avaliando se faz sentido levar a empresa aos EUA.",
      inclui: [
        "Diagnóstico de prontidão internacional",
        "Estudo de mercado e concorrência no setor",
        "Análise de viabilidade técnica, financeira e geográfica",
        "Recomendação de estados e cidades prioritárias",
        "Roadmap inicial de internacionalização",
      ],
      prazo: "3 a 5 semanas",
    },
    {
      id: "entrar",
      nome: "Entrar",
      precoDesde: 5900,
      resumo: "Estudo + plano de negócios + go-to-market",
      paraQuem: "Para quem já decidiu e precisa de um plano sólido para entrar no mercado.",
      inclui: [
        "Tudo do pacote Explorar",
        "Business Plan (Plano de Negócios Internacional)",
        "Análise SWOT e PESTEL para os EUA",
        "Estratégia de entrada, posicionamento e precificação",
        "Plano de go-to-market: canais, público-alvo e lançamento",
        "Recomendação de estrutura societária e tributária",
      ],
      prazo: "6 a 10 semanas",
    },
    {
      id: "operar",
      nome: "Operar",
      precoDesde: 12900,
      resumo: "Do plano ao go-live",
      paraQuem: "Para quem quer a operação americana de pé, com acompanhamento até o go-live.",
      inclui: [
        "Tudo do pacote Entrar",
        "Planejamento tributário e societário, coordenado com contador e advogado parceiros",
        "Compliance regulatório: licenças, certificações e rotulagem",
        "Abertura da empresa (registro, EIN e conta bancária) com parceiros",
        "Plano operacional e logístico (importação, 3PL, estoque)",
        "Busca e conexão com parceiros, distribuidores e fornecedores",
        "Suporte ao go-live com POPs e checklists de execução",
      ],
      prazo: "3 a 6 meses",
      destaque: true,
      observacao:
        "Honorários e taxas de parceiros (contabilidade, jurídico, taxas estaduais) são cobrados à parte, diretamente pelos parceiros.",
    },
  ] satisfies Pacote[],
  concierge: {
    precoDesde: 490,
    servicos: [
      {
        id: "moradia",
        nome: "Imóveis residenciais",
        descricao: "Busca de casa ou apartamento para aluguel ou compra, de acordo com o seu perfil.",
      },
      {
        id: "ponto-comercial",
        nome: "Ponto comercial",
        descricao: "Escritório, loja ou galpão para a operação, com análise de localização.",
      },
      {
        id: "saude",
        nome: "Plano de saúde",
        descricao: "Comparação de planos e seguros de saúde para você, sua família e sua equipe.",
      },
      {
        id: "celular",
        nome: "Plano de celular",
        descricao: "Escolha da operadora e do plano ideal desde o primeiro dia.",
      },
      {
        id: "banco",
        nome: "Conta bancária",
        descricao: "Orientação e apoio na abertura de conta pessoal e empresarial.",
      },
      {
        id: "dia-a-dia",
        nome: "Vida no dia a dia",
        descricao: "Carteira de motorista, utilities, escolas e tudo que facilita a chegada.",
      },
    ] satisfies ServicoConcierge[],
  },
} as const;

export function whatsappLink(mensagem?: string): string {
  const base = `https://wa.me/${WHATSAPP}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

export function formatUSD(valor: number): string {
  return `US$ ${valor.toLocaleString("pt-BR")}`;
}

export function getPacote(id: PacoteId): Pacote {
  const p = siteConfig.pacotes.find((x) => x.id === id);
  if (!p) throw new Error(`Pacote desconhecido: ${id}`);
  return p;
}
