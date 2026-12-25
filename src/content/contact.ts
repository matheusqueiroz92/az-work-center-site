export const contactChannelTypes = ["whatsapp", "email"] as const;

export type ContactChannelType = (typeof contactChannelTypes)[number];

export type ContactChannel = {
  type: ContactChannelType;
  actionLabel: string;
  displayValue: string;
  href: string;
  openInNewTab: boolean;
};

export const contactChannels = [
  {
    type: "whatsapp",
    actionLabel: "Conversar pelo WhatsApp",
    displayValue: "(77) 98125-7722",
    href: "https://wa.me/5577981257722",
    openInNewTab: true,
  },
  {
    type: "email",
    actionLabel: "Enviar e-mail",
    displayValue: "contato@azworkcenter.com.br",
    href: "mailto:contato@azworkcenter.com.br",
    openInNewTab: false,
  },
] as const satisfies readonly ContactChannel[];

export const whatsappButton = {
  label: "Conversar pelo WhatsApp",
  accessibleLabel: "Conversar pelo WhatsApp (abre em nova aba)",
  href: `${contactChannels[0].href}?text=${encodeURIComponent(
    "Olá! Vim pelo site da AZ Work Center e quero conversar.",
  )}`,
} as const;

export const contactNeedOptions = [
  {
    kind: "organizar-integrar-processos",
    label: "Organizar ou integrar processos",
  },
  {
    kind: "desenvolver-sistema",
    label: "Desenvolver um sistema",
  },
  {
    kind: "automatizar-tarefas-ia",
    label: "Automatizar tarefas com IA",
  },
  {
    kind: "criar-validar-produto",
    label: "Criar ou validar um produto digital",
  },
  {
    kind: "melhorar-presenca-digital",
    label: "Melhorar site, e-commerce ou aquisição",
  },
  {
    kind: "ainda-nao-sei",
    label: "Ainda não sei definir",
  },
] as const;

export const contactNeedKinds = [
  contactNeedOptions[0].kind,
  contactNeedOptions[1].kind,
  contactNeedOptions[2].kind,
  contactNeedOptions[3].kind,
  contactNeedOptions[4].kind,
  contactNeedOptions[5].kind,
] as const;

export type ContactNeedKind = (typeof contactNeedKinds)[number];

export const contact = {
  eyebrow: "Contato",
  title: "Vamos conversar sobre a sua empresa.",
  text: "Escreva pelo formulário, chame no WhatsApp ou mande um e‑mail. Você não precisa chegar com a solução pronta.",
  form: {
    title: "Conte o que você precisa",
    text: "Matheus e Lucas leem a sua mensagem e respondem por e-mail.",
    dataUse:
      "Os dados deste pedido servem apenas para responder ao diagnóstico. Não há cadastro de newsletter.",
    privacy: { label: "Política de privacidade", href: "/privacidade" },
    submitLabel: "Enviar mensagem",
    pendingLabel: "Enviando…",
    errorSummaryTitle: "Revise os campos indicados.",
    unavailableTitle: "O formulário ainda não enviou.",
    unavailableText:
      "Fale pelo WhatsApp ou por e-mail para continuar o diagnóstico.",
    blockedTitle: "Não foi possível concluir o envio.",
    blockedText:
      "Fale pelo WhatsApp ou por e-mail para continuar o diagnóstico.",
    successTitle: "Mensagem enviada.",
    successText:
      "Recebemos o contexto. A equipe retorna pelo e-mail informado.",
    successCloseLabel: "Fechar aviso",
    fields: {
      name: {
        label: "Nome",
        placeholder: "Maria Santos",
      },
      company: {
        label: "Empresa",
        placeholder: "Nome da empresa",
      },
      email: {
        label: "E-mail",
        placeholder: "nome@empresa.com.br",
      },
      phone: {
        label: "WhatsApp (opcional)",
        placeholder: "(77) 90000-0000",
      },
      need: {
        label: "Tipo de necessidade",
        placeholder: "Selecione",
      },
      message: {
        label: "Contexto",
        hint: "Em poucas frases: como o trabalho é feito hoje, quais ferramentas você usa e se há urgência.",
        placeholder:
          "Controlamos pedidos em planilha e o estoque em outro sistema.",
      },
    },
  },
  channels: {
    title: "Prefere falar direto?",
    items: contactChannels,
  },
  firstCall: {
    title: "Como é a primeira conversa",
    text: "Uma conversa para entender o problema e ver por onde começar. Ela não é uma proposta pronta, e preço e prazo não são definidos na hora.",
    duration: {
      title: "De 30 a 45 minutos",
      text: "Chamamos essa conversa de diagnóstico.",
    },
    image: {
      src: "/media/contact/primeira-conversa.webp",
      width: 778,
      height: 960,
    },
    prepare: {
      title: "O que vale ter em mãos",
      items: [
        {
          title: "O que é feito à mão hoje",
          description:
            "Planilhas, mensagens e conferências que se repetem na rotina.",
        },
        {
          title: "As ferramentas que você usa",
          description: "Sistemas, aplicativos e planilhas da empresa.",
        },
        {
          title: "Quem decide",
          description:
            "Quem precisa participar da conversa e aprovar o próximo passo.",
        },
        {
          title: "O que tem urgência",
          description: "Datas importantes e limites que já estão definidos.",
        },
      ],
      note: "Não tem tudo isso? Pode chamar mesmo assim.",
    },
  },
  seo: {
    title: "Contato",
    description:
      "Fale com a AZ Work Center pelo formulário, WhatsApp ou e-mail e prepare o diagnóstico inicial.",
  },
} as const;
