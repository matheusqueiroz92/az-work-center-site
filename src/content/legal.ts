export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  after?: readonly string[];
  links?: readonly { label: string; href: string }[];
};

export type LegalPageContent = {
  slug: string;
  href: `/${string}`;
  eyebrow: string;
  title: string;
  summary: string;
  updatedAt: { iso: string; label: string };
  seo: { title: string; description: string };
  sections: readonly LegalSection[];
};

const updatedAt = { iso: "2026-12-24", label: "24 de dezembro de 2026" };

const emailLink = {
  label: "Escrever para contato@azworkcenter.com.br",
  href: "mailto:contato@azworkcenter.com.br",
} as const;

/* Os textos descrevem o que o site faz hoje. Ao ligar medição de acesso, trocar
   de fornecedor ou mudar o formulário, atualize o texto e a data. */
export const legalPages = {
  privacy: {
    slug: "privacidade",
    href: "/privacidade",
    eyebrow: "Política de privacidade",
    title: "O que fazemos com os seus dados.",
    summary:
      "Usamos os dados que você envia para responder ao seu contato. Não vendemos dados, não enviamos newsletter e não usamos o site para fazer publicidade.",
    updatedAt,
    seo: {
      title: "Política de privacidade",
      description:
        "Quais dados o site da AZ Work Center recebe, para que servem, por quanto tempo ficam guardados e como pedir acesso ou exclusão.",
    },
    sections: [
      {
        id: "responsavel",
        title: "Quem é responsável pelos dados",
        paragraphs: [
          "A responsável é a A Z Work Center Escritório Virtual Ltda. ME, CNPJ 36.987.516/0001-19, de Vitória da Conquista, Bahia. Nesta página, ela aparece como AZ Work Center.",
          "Esta política vale para este site e para os contatos que começam por ele. Quando desenvolvemos um sistema para um cliente, o tratamento de dados desse sistema é definido no contrato com o cliente.",
        ],
      },
      {
        id: "dados",
        title: "Quais dados recebemos",
        paragraphs: ["Recebemos os dados que você escreve nos formulários:"],
        items: [
          "nome, e-mail e a mensagem que você escreveu;",
          "nome da empresa e tipo de necessidade, no formulário da página de contato;",
          "telefone ou WhatsApp, se você quiser informar.",
        ],
        after: [
          "Se você nos chamar pelo WhatsApp ou por e-mail, recebemos também o seu número ou endereço e o conteúdo da conversa.",
          "Durante a visita, a empresa que hospeda o site registra dados técnicos do acesso, como endereço IP, data, horário e tipo de navegador. O site também usa o endereço IP para limitar envios repetidos do formulário. Para isso, ele guarda na memória apenas um código gerado a partir do IP, que perde a validade em dez minutos.",
          "Não envie senhas, documentos nem dados sensíveis, como informações de saúde, pelo formulário.",
        ],
      },
      {
        id: "finalidade",
        title: "Para que usamos e com qual base legal",
        items: [
          "Responder ao seu pedido e preparar uma conversa ou proposta. A base é o atendimento a um pedido seu antes de um possível contrato (art. 7º, V, da LGPD).",
          "Manter o site funcionando e evitar abuso do formulário. A base é o legítimo interesse em proteger o site e quem o usa (art. 7º, IX).",
          "Cumprir obrigações legais ou defender direitos, quando for preciso (art. 7º, II e VI).",
        ],
        after: ["Não tomamos decisões automáticas sobre você com esses dados."],
      },
      {
        id: "compartilhamento",
        title: "Com quem os dados são compartilhados",
        paragraphs: [
          "Matheus e Lucas leem as mensagens. Além deles, os dados passam pelos serviços que fazem o contato funcionar:",
        ],
        items: [
          "Vercel, que hospeda o site e processa o envio do formulário;",
          "Resend, que entrega a mensagem do formulário no nosso e-mail;",
          "o provedor do nosso e-mail, onde a mensagem fica guardada;",
          "WhatsApp, da Meta, se você escolher conversar por lá.",
        ],
        after: [
          "Também podemos entregar dados a uma autoridade quando a lei ou uma ordem judicial exigir.",
        ],
      },
      {
        id: "fora-do-brasil",
        title: "Envio de dados para fora do Brasil",
        paragraphs: [
          "A Vercel e a Resend processam dados principalmente nos Estados Unidos. Por isso, ao enviar o formulário, os dados que você escreveu passam por servidores fora do Brasil.",
          "Esse envio acontece pela internet, com conexão criptografada, e serve apenas para receber e responder ao seu pedido. A AZ Work Center continua responsável pelos dados. A Vercel e a Resend cuidam da segurança dos serviços delas e seguem regras de contrato sobre o uso dos dados.",
          "O envio é necessário para atender ao seu pedido (art. 33, IX, da LGPD). Se preferir que os dados não passem pelo formulário, fale com a gente por outro canal. Você também pode pedir mais informações sobre esse envio.",
        ],
      },
      {
        id: "prazo",
        title: "Por quanto tempo guardamos",
        paragraphs: [
          "Se o contato não virar um projeto, apagamos a mensagem em até seis meses. Podemos guardar por mais tempo quando a lei exigir ou quando a informação for necessária para defender um direito.",
          "Se o contato virar um projeto, os dados passam a seguir os prazos do contrato e da legislação fiscal e civil.",
          "Os registros técnicos da hospedagem e do envio de e-mail seguem os prazos da Vercel e da Resend.",
        ],
      },
      {
        id: "seguranca",
        title: "Como protegemos",
        paragraphs: [
          "O site usa conexão criptografada, não guarda as mensagens em um banco de dados próprio e não grava o conteúdo delas nos registros técnicos do sistema. O acesso ao e-mail comercial é restrito.",
          "Nenhum sistema é totalmente livre de falhas. Se houver um incidente que possa causar risco ou dano relevante a você, avisaremos você e a ANPD, como a lei determina.",
        ],
      },
      {
        id: "direitos",
        title: "Seus direitos",
        paragraphs: ["A LGPD garante que você possa pedir, sem custo:"],
        items: [
          "a confirmação de que usamos seus dados e uma cópia deles;",
          "a correção de dados incompletos, errados ou desatualizados;",
          "a exclusão, o bloqueio ou a anonimização, quando a lei permitir;",
          "a portabilidade, conforme as regras da ANPD;",
          "a lista de quem recebeu seus dados;",
          "a revisão de um uso com o qual você não concorda.",
        ],
        after: [
          "Escreva para contato@azworkcenter.com.br com o assunto “Privacidade”. Podemos pedir uma informação para confirmar que o pedido é seu. Respondemos em até 15 dias.",
          "Se a resposta não resolver, você pode reclamar à Agência Nacional de Proteção de Dados (ANPD).",
        ],
        links: [
          emailLink,
          {
            label: "Fazer uma petição à ANPD",
            href: "https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados/denuncia-peticao-de-titular",
          },
        ],
      },
      {
        id: "mudancas",
        title: "Mudanças nesta política",
        paragraphs: [
          "Quando o site mudar a forma de usar dados, esta página muda junto, com uma nova data no início do texto.",
        ],
      },
    ],
  },
  cookies: {
    slug: "cookies",
    href: "/cookies",
    eyebrow: "Política de cookies",
    title: "Este site não usa cookies.",
    summary:
      "Você pode navegar sem aceitar nada, porque não gravamos cookies no seu navegador. Por isso o site também não mostra um aviso de cookies.",
    updatedAt,
    seo: {
      title: "Política de cookies",
      description:
        "O site da AZ Work Center não grava cookies de medição, publicidade ou preferências. Entenda o que isso significa.",
    },
    sections: [
      {
        id: "o-que-sao",
        title: "O que são cookies",
        paragraphs: [
          "Cookies são pequenos arquivos que um site grava no navegador. Eles podem manter alguém conectado, lembrar preferências, contar visitas ou acompanhar a pessoa para mostrar anúncios.",
        ],
      },
      {
        id: "neste-site",
        title: "Como é neste site",
        items: [
          "Não há cookies de medição de visitas.",
          "Não há cookies de publicidade nem pixels de redes sociais.",
          "Não guardamos preferências nem rascunhos do formulário no seu navegador.",
          "As fontes, as imagens e os vídeos são carregados do próprio site.",
        ],
        after: [
          "A hospedagem ainda registra dados técnicos de cada acesso, como o endereço IP. Isso não depende de cookies e está explicado na política de privacidade.",
        ],
        links: [
          { label: "Ler a política de privacidade", href: "/privacidade" },
        ],
      },
      {
        id: "outros-sites",
        title: "Links para outros sites",
        paragraphs: [
          "O WhatsApp, o Instagram, o LinkedIn e os sites dos nossos clientes têm regras próprias e podem usar cookies. Isso só acontece depois que você abre o link.",
        ],
      },
      {
        id: "seu-navegador",
        title: "Como controlar cookies no navegador",
        paragraphs: [
          "Nas configurações de privacidade do navegador, você pode ver, apagar e bloquear cookies de qualquer site. Bloquear cookies não atrapalha o uso deste.",
        ],
      },
      {
        id: "se-mudar",
        title: "Se isso mudar",
        paragraphs: [
          "Se um dia usarmos cookies que não sejam necessários para o site funcionar, vamos atualizar esta página e pedir a sua escolha antes de gravar qualquer um deles.",
        ],
        links: [emailLink],
      },
    ],
  },
  terms: {
    slug: "termos",
    href: "/termos",
    eyebrow: "Termos de uso",
    title: "As regras para usar este site.",
    summary:
      "O site apresenta a AZ Work Center e os serviços da empresa. Estes termos valem para a navegação. Cada projeto tem contrato próprio.",
    updatedAt,
    seo: {
      title: "Termos de uso",
      description:
        "Regras de uso do site da AZ Work Center: conteúdo, propostas, links para outros sites e responsabilidades.",
    },
    sections: [
      {
        id: "quem-somos",
        title: "Quem mantém o site",
        paragraphs: [
          "O site é mantido pela A Z Work Center Escritório Virtual Ltda. ME, CNPJ 36.987.516/0001-19, de Vitória da Conquista, Bahia.",
        ],
      },
      {
        id: "servicos",
        title: "Informações sobre serviços",
        paragraphs: [
          "As páginas explicam como trabalhamos e o que podemos fazer. Elas não são uma proposta comercial. Escopo, preço, prazo e responsabilidades só valem depois de combinados em proposta ou contrato.",
          "Enviar o formulário não obriga você a contratar e não obriga a AZ Work Center a aceitar o projeto.",
        ],
      },
      {
        id: "exemplos",
        title: "Projetos e exemplos",
        paragraphs: [
          "Os projetos identificados pelo nome do cliente são reais e aparecem com autorização. As telas mostram como eles estavam quando foram capturadas e podem ter mudado.",
          "Alguns exemplos servem só para ilustrar um serviço, como a marcenaria mostrada na página Web e vendas digitais. Essa empresa não existe.",
          "Um projeto mostrado aqui não é promessa de que outro terá o mesmo resultado.",
        ],
      },
      {
        id: "uso",
        title: "Como usar o site",
        paragraphs: [
          "Você pode navegar, compartilhar links e entrar em contato. Não é permitido:",
        ],
        items: [
          "tentar invadir, sobrecarregar ou atrapalhar o funcionamento do site;",
          "enviar pelo formulário propaganda em massa, vírus ou conteúdo ilegal;",
          "usar dados de outra pessoa sem autorização ou se passar por ela.",
        ],
      },
      {
        id: "conteudo",
        title: "Textos, imagens e marcas",
        paragraphs: [
          "Os textos, as ilustrações, o código e a marca AZ Work Center pertencem à empresa ou são usados com autorização. Você pode citar trechos com indicação da fonte. Para outros usos, peça autorização.",
          "As marcas, as telas e as imagens dos clientes pertencem a eles.",
        ],
      },
      {
        id: "links",
        title: "Links para outros sites",
        paragraphs: [
          "Alguns links levam a sites que não controlamos. O conteúdo e as regras de cada um são responsabilidade de quem os mantém.",
        ],
      },
      {
        id: "disponibilidade",
        title: "Funcionamento e responsabilidade",
        paragraphs: [
          "Cuidamos para que as informações estejam corretas e o site fique no ar, mas pode haver erros, manutenção ou falhas de serviços de terceiros. Se encontrar um problema, avise para corrigirmos.",
          "Nada nestes termos reduz direitos que a lei garante a você.",
        ],
        links: [emailLink],
      },
      {
        id: "dados",
        title: "Seus dados",
        paragraphs: [
          "A política de privacidade explica quais dados recebemos e como usamos.",
        ],
        links: [
          { label: "Ler a política de privacidade", href: "/privacidade" },
          { label: "Ler a política de cookies", href: "/cookies" },
        ],
      },
      {
        id: "lei",
        title: "Mudanças e lei aplicável",
        paragraphs: [
          "Podemos atualizar estes termos. A versão que vale é a publicada nesta página, com a data no início do texto.",
          "Valem as leis brasileiras. Se não houver acordo, a questão será tratada na comarca de Vitória da Conquista, Bahia, a não ser que a lei garanta a você outro local.",
        ],
      },
    ],
  },
} as const satisfies Record<string, LegalPageContent>;
