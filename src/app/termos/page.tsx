import type { Metadata } from "next";
import Link from "next/link";
import { formatUSD, siteConfig } from "@/config/site";
import { TextoLegal } from "@/components/ui/TextoLegal";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Regras de uso do site da BizHub Business Intelligence.",
};

export default function TermosPage() {
  const { brand, contato, concierge } = siteConfig;
  return (
    <TextoLegal titulo="Termos de uso" atualizadoEm="1º de dezembro de 2026">
      <p>
        Estes termos regem o uso do site da <strong>{brand.nome}</strong> (&quot;BizHub&quot;, &quot;nós&quot;),
        consultoria de internacionalização de empresas brasileiras para os Estados Unidos. Ao navegar no site ou
        enviar um formulário, você declara que leu e concorda com estes termos e com a nossa{" "}
        <Link href="/privacidade">Política de privacidade</Link>.
      </p>

      <h2>1. O que o site oferece</h2>
      <p>
        O site apresenta os serviços da BizHub, permite fazer um diagnóstico gratuito de prontidão internacional,
        pedir contato, solicitar serviços de concierge e entrar na lista de espera dos Apps BizHub. O uso do site é
        gratuito e não cria, por si só, nenhuma relação contratual de prestação de serviços.
      </p>

      <h2>2. Natureza das informações e do diagnóstico</h2>
      <p>
        Os conteúdos do site e o resultado do diagnóstico têm caráter informativo e orientativo. A indicação de
        pacote é gerada a partir das suas respostas e é uma sugestão inicial, confirmada ou ajustada em conversa com a
        nossa equipe. Nada no site constitui parecer jurídico, contábil ou tributário, nem garantia de resultado
        comercial no mercado americano.
      </p>

      <h2>3. Preços e contratação</h2>
      <ul>
        <li>
          Os valores divulgados são preços de entrada (&quot;a partir de&quot;), em dólares americanos, e podem mudar
          sem aviso prévio.
        </li>
        <li>
          O preço final depende do escopo do projeto e só vale depois de formalizado em proposta comercial e contrato
          específicos, que prevalecem sobre as informações do site.
        </li>
        <li>
          O concierge é contratado à parte, por serviço, a partir de {formatUSD(concierge.precoDesde)}, e não faz
          parte dos pacotes.
        </li>
      </ul>

      <h2>4. Serviços executados por parceiros</h2>
      <p>
        Serviços como abertura de empresa, contabilidade, planejamento tributário e assessoria jurídica são executados
        por parceiros independentes, coordenados pela BizHub. Os honorários desses parceiros e as taxas governamentais
        são cobrados à parte, diretamente por eles, e cada parceiro responde pelos serviços que presta.
      </p>

      <h2>5. Suas responsabilidades</h2>
      <ul>
        <li>Informar dados verdadeiros, atuais e de sua titularidade ou da empresa que você representa.</li>
        <li>Não usar o site para enviar conteúdo ilícito, ofensivo, spam ou código malicioso.</li>
        <li>Não tentar acessar áreas restritas, sobrecarregar ou interferir no funcionamento do site.</li>
      </ul>

      <h2>6. Links e serviços de terceiros</h2>
      <p>
        O site tem links para serviços de terceiros, como WhatsApp e Google Agenda. Esses serviços têm termos e
        políticas próprios, e a BizHub não responde pelo conteúdo ou funcionamento deles.
      </p>

      <h2>7. Propriedade intelectual</h2>
      <p>
        A marca BizHub, o logotipo, os textos, a metodologia, o diagnóstico e os demais materiais do site pertencem à
        BizHub ou são usados com autorização. É proibido copiá-los, reproduzi-los ou usá-los comercialmente sem
        autorização por escrito.
      </p>

      <h2>8. Limitação de responsabilidade</h2>
      <p>
        Fazemos o possível para manter o site disponível e as informações corretas, mas não garantimos que ele estará
        livre de interrupções ou erros. Na medida permitida pela lei, a BizHub não responde por decisões tomadas apenas
        com base no conteúdo do site ou no resultado do diagnóstico, sem a análise individual prevista em contrato.
      </p>

      <h2>9. Alterações</h2>
      <p>
        Estes termos podem ser atualizados a qualquer momento. A versão vigente é sempre a publicada nesta página,
        com a data da última atualização no topo.
      </p>

      <h2>10. Lei aplicável e contato</h2>
      <p>
        Estes termos são regidos pelas leis da República Federativa do Brasil. Dúvidas sobre eles podem ser enviadas
        para <a href={`mailto:${contato.email}`}>{contato.email}</a>.
      </p>
    </TextoLegal>
  );
}
