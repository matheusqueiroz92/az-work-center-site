import type { SolutionPage } from "@/types/content";

export const automacaoInteligenciaArtificial = {
  slug: "automacao-inteligencia-artificial",
  title: "Automação e IA aplicada",
  shortTitle: "Automação e IA",
  href: "/solucoes/automacao-inteligencia-artificial",
  preview: {
    homeSummary:
      "Automatizamos tarefas e aplicamos IA com validação humana para liberar tempo e acelerar atendimento, análise e decisão.",
    indexLead:
      "Automatizamos tarefas repetitivas e aplicamos IA em atendimento, documentos, análise e busca de informações, com validação humana nos pontos críticos.",
    indexDetail:
      "As soluções podem conectar ferramentas, organizar bases de conhecimento e acelerar rotinas administrativas e comerciais sem substituir a equipe.",
    capabilities: [
      "Automação de atendimento",
      "Integração entre ferramentas",
      "Geração assistida com validação humana",
    ],
  },
  intro: {
    headline:
      "Automatize rotinas repetitivas. Ganhe tempo para atender e decidir.",
    text: "Criamos automações para mensagens, documentos e rotinas de trabalho, com revisão humana nos pontos que exigem contexto.",
  },
  symptoms: [
    {
      title: "A mesma pergunta volta todos os dias",
      description:
        "A resposta existe, mas alguém precisa procurar, adaptar e escrever tudo de novo.",
    },
    {
      title: "O documento muda, o trabalho não",
      description:
        "Chegam arquivos diferentes, mas a leitura, a separação e o registro seguem o mesmo roteiro.",
    },
    {
      title: "A informação troca de sistema à mão",
      description:
        "Copiar, colar e atualizar status virou parte fixa da rotina.",
    },
    {
      title: "A fila cresce, mas a triagem já tem regra",
      description:
        "Os itens chegam em volume e alguém repete critérios conhecidos para definir a prioridade.",
    },
  ],
  automationFit: {
    eyebrow: "Antes de automatizar",
    title: "Automação começa onde a rotina já tem regra.",
    text: "Um bom ponto de partida tem repetição, critérios conhecidos e um próximo passo claro. Quando cada caso pede interpretação, a tecnologia prepara o trabalho e uma pessoa decide.",
    principle: {
      automatic: "Quando a regra é clara,",
      progress: "o fluxo segue.",
      exception: "Quando o caso muda,",
      human: "alguém assume.",
    },
    band: {
      automaticLabel: "O fluxo pode seguir sozinho quando",
      automaticText:
        "A regra é conhecida, o volume se repete e o próximo passo está claro.",
      humanLabel: "Uma pessoa assume quando",
      humanText:
        "Surge algum risco, aparece uma exceção ou falta uma informação importante.",
    },
  },
  automationNarrative: {
    applications: {
      eyebrow: "Onde a automação entra",
      title: "A automação entra onde o trabalho se repete.",
      text: "Atendimento, documentos e operação têm tarefas diferentes, mas compartilham etapas que se repetem todos os dias.",
      summary:
        "Em todas essas frentes, a automação prepara o caminho. A decisão continua com quem conhece o contexto.",
      items: [
        {
          title: "Atendimento e conhecimento",
          description:
            "Organiza perguntas recorrentes, consulta conteúdo aprovado e encaminha os casos que precisam de atenção.",
        },
        {
          title: "Documentos e informações",
          description:
            "Lê arquivos e mensagens, separa os dados importantes e sinaliza o que ainda precisa ser conferido.",
        },
        {
          title: "Rotinas e integrações",
          description:
            "Atualiza status e leva informações entre ferramentas sem depender de copiar e colar.",
        },
      ],
    },
    proof: {
      id: "robo-demandas",
      eyebrow: "Projeto aplicado",
      title:
        "Um robô de demandas que organiza o trabalho antes da análise jurídica.",
      lead: "O sistema recebe solicitações pelo WhatsApp, usa IA para estruturar as informações e prepara uma minuta para revisão. A tecnologia conduz as etapas previsíveis; o profissional confere, pede ajustes e decide quando o documento pode seguir.",
      chapters: [
        {
          title: "A entrada continua simples",
          description:
            "A demanda chega em texto livre pelo canal que já faz parte da rotina. O sistema filtra mensagens irrelevantes, evita registros duplicados e abre um acompanhamento para cada solicitação válida.",
        },
        {
          title: "A IA prepara o material",
          description:
            "Os dados são estruturados, as informações ausentes ficam sinalizadas e uma minuta editável é preparada. Quando algo não está no pedido, o fluxo marca a pendência em vez de completar por conta própria.",
        },
        {
          title: "A revisão continua humana",
          description:
            "A minuta volta para conferência. O profissional pode aprovar ou pedir uma nova versão, e cada decisão permanece registrada antes de o protocolo ser confirmado.",
        },
      ],
      flow: [
        "Demanda recebida",
        "Informações estruturadas",
        "Minuta preparada",
        "Revisão humana",
      ],
      summary:
        "A informação chega pronta para conferência, as versões ficam registradas e nenhuma peça segue sem uma decisão humana.",
    },
    close: {
      faqTitle: "Perguntas frequentes",
      ctaEyebrow: "Próximo passo",
      relatedTitle: "Também pode fazer sentido",
      related: [
        { slug: "sistemas-sob-medida" },
        { slug: "produtos-digitais-mvp" },
      ],
    },
  },
  outcomes: [
    {
      title: "Menos tarefa repetitiva",
      description:
        "O que se repete deixa de ocupar o tempo de quem deveria analisar ou atender.",
    },
    {
      title: "Atendimento e análise mais rápidos",
      description:
        "A fila anda com apoio de classificação, busca e roteamento — com pessoa no ponto crítico.",
    },
    {
      title: "Melhor insumo para decidir",
      description:
        "A informação chega organizada; a decisão continua humana quando o risco exige.",
    },
    {
      title: "Integração no lugar do retrabalho",
      description:
        "Ferramentas passam a trocar o que hoje a equipe transfere manualmente.",
    },
  ],
  capabilities: [
    {
      title: "Automação de atendimento",
      description:
        "Triagem, respostas frequentes e encaminhamento — com alguém responsável pelo que não é rotina.",
    },
    {
      title: "Classificação e extração de documentos",
      description:
        "Leitura assistida de arquivos para organizar o que hoje se relê à mão.",
    },
    {
      title: "Integração entre ferramentas",
      description:
        "Ligação entre sistemas e canais para a mesma informação não ser redigitada.",
    },
    {
      title: "Automações administrativas e comerciais",
      description:
        "Rotinas de backoffice e comercial que se repetem e podem seguir um fluxo combinado.",
    },
    {
      title: "Bases de conhecimento e busca",
      description:
        "Consulta ao que a empresa já sabe, com recorte e fonte visíveis para quem usa.",
    },
    {
      title: "Geração assistida com validação humana",
      description:
        "Rascunhos e sínteses que alguém revisa antes de ir ao cliente, ao processo ou ao registro.",
    },
  ],
  examples: [
    {
      title: "Fila de atendimento com triagem",
      description:
        "Pedidos frequentes seguem um fluxo; o caso atípico chega a uma pessoa.",
    },
    {
      title: "Documentos que entram organizados",
      description:
        "Arquivos são classificados e os campos relevantes extraídos para conferência.",
    },
    {
      title: "Rotina comercial menos manual",
      description:
        "Atualizar status e registrar o próximo passo deixa de ser um ritual em três ferramentas.",
    },
    {
      title: "Busca no conhecimento interno",
      description:
        "A equipe consulta procedimentos e respostas com a fonte à vista, sem inventar o que não está lá.",
    },
  ],
  process: {
    title: "Como trabalhamos neste contexto",
    text: "Começamos pela tarefa repetitiva e pelo ponto em que o erro custa caro. A automação entra com trava humana onde a decisão ou o cliente exigem revisão.",
    steps: [
      {
        title: "Isolar o repetitivo",
        description:
          "Listamos o que se copia, se classifica e se responde sempre da mesma forma.",
      },
      {
        title: "Marcar a validação humana",
        description:
          "Definimos o que pode seguir sozinho e o que precisa de conferência.",
      },
      {
        title: "Integrar o mínimo necessário",
        description:
          "Ligamos as ferramentas do fluxo, sem abrir um projeto de tudo ao mesmo tempo.",
      },
      {
        title: "Acompanhar o uso",
        description:
          "Ajustamos critérios e exceções depois que a rotina real aparece.",
      },
    ],
  },
  relatedSlugs: ["sistemas-sob-medida", "produtos-digitais-mvp"],
  faqs: [
    {
      question: "A inteligência artificial substitui a equipe?",
      answer:
        "Não. O objetivo é liberar tempo do trabalho repetitivo. Decisões críticas, atendimento sensível e o que muda o risco do negócio continuam com gente responsável.",
    },
    {
      question: "A automação elimina erros?",
      answer:
        "Não. Ela reduz retrabalho e acelera etapas previsíveis. Onde o erro custa caro, o fluxo inclui validação humana.",
    },
    {
      question: "Por onde começar?",
      answer:
        "Pelas tarefas repetitivas, pela transferência manual de dados e pelos pontos em que as ferramentas não se conectam. O diagnóstico ajuda a priorizar o que realmente economiza tempo ou melhora o controle.",
    },
    {
      question: "Vocês entregam um agente que decide sozinho?",
      answer:
        "Não. Não prometemos autonomia total em decisões críticas nem uma inteligência que “pensa como humano”. O recorte é assistido e revisável.",
    },
  ],
  cta: {
    title: "Qual rotina ainda toma tempo demais?",
    text: "Conte o que se repete e onde a conferência ainda precisa de contexto. No diagnóstico, separamos o que pode seguir automaticamente do que precisa continuar sob sua decisão.",
    action: {
      label: "Solicitar diagnóstico",
      href: "/contato",
    },
  },
  seo: {
    title: "Automação e IA aplicada",
    description:
      "Automações e inteligência artificial com validação humana para atendimento, documentos e rotinas — sem substituir decisões críticas.",
  },
  composition: "flow",
} as const satisfies SolutionPage;
