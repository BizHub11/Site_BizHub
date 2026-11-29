import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { TextoLegal } from "@/components/ui/TextoLegal";

export const metadata: Metadata = { title: "Termos de uso" };

export default function TermosPage() {
  const { brand } = siteConfig;
  return (
    <TextoLegal titulo="Termos de uso">
      <p>
        Este site é operado pela {brand.razaoSocial}, que usa o nome comercial {brand.nome}. Ao usá-lo, você concorda
        com estes termos.
      </p>
      <h2>Natureza das informações</h2>
      <p>
        O conteúdo do site e o resultado do diagnóstico são orientativos e não substituem uma análise individual. A
        indicação de pacote é uma sugestão inicial, confirmada em conversa com a nossa equipe.
      </p>
      <h2>Preços</h2>
      <p>
        Os valores divulgados são preços de entrada (&quot;a partir de&quot;), em dólares americanos. O valor final
        depende do escopo e é formalizado em proposta comercial. Serviços executados por parceiros, como
        contabilidade, assessoria jurídica e taxas governamentais, são cobrados à parte, diretamente pelos parceiros.
      </p>
      <h2>Propriedade intelectual</h2>
      <p>Marcas, textos e materiais deste site pertencem à BizHub e não podem ser reproduzidos sem autorização.</p>
      <h2>Alterações</h2>
      <p>Estes termos podem ser atualizados a qualquer momento. A versão vigente é sempre a publicada nesta página.</p>
    </TextoLegal>
  );
}
