export const solutionSlugs = [
  "sistemas-sob-medida",
  "automacao-inteligencia-artificial",
  "produtos-digitais-mvp",
  "web-growth",
] as const;

export type SolutionSlug = (typeof solutionSlugs)[number];

export type SolutionComposition = "ledger" | "flow" | "scope" | "funnel";

export type FAQItem = {
  question: string;
  answer: string;
};

export type EditorialItem = {
  title: string;
  description: string;
};

export type SolutionImage = {
  src: string;
  width: number;
  height: number;
};

export type ProofCaptureKind = "dashboard" | "order" | "whatsapp";

export type ProofCapture = SolutionImage & {
  alt: string;
  caption: string;
  title?: string;
  kind: ProofCaptureKind;
};

export type ProofChapter = EditorialItem & {
  id: "operation" | "order" | "whatsapp";
  number: string;
  capture: ProofCaptureKind;
  flow?: readonly string[];
  steps?: readonly string[];
};

export type SolutionNarrative = {
  secondaryAction: {
    label: string;
    href: `#${string}`;
  };
  operation: {
    eyebrow: string;
    title: string;
    text: string;
    image: SolutionImage;
    concepts: readonly EditorialItem[];
  };
  proof: {
    id: string;
    eyebrow: string;
    title: string;
    lead: string;
    chapters: readonly ProofChapter[];
    accessTitle: string;
    accessImage: SolutionImage;
    accessCore: EditorialItem;
    roles: readonly EditorialItem[];
    payment: EditorialItem;
    support: string;
    links: readonly { label: string; href: string }[];
    captures: readonly ProofCapture[];
  };
  method: {
    eyebrow: string;
    image: SolutionImage;
  };
  technology: {
    eyebrow: string;
    title: string;
    text: string;
    note: string;
  };
  close: {
    faqTitle: string;
    relatedTitle: string;
    ctaEyebrow: string;
    related: readonly {
      slug: SolutionSlug;
    }[];
  };
};

export type SolutionPreviewFields = {
  homeSummary: string;
  indexLead: string;
  indexDetail?: string;
  capabilities: readonly [string, string, string];
};

export type AutomationApplication = {
  title: string;
  description: string;
};

export type SolutionCloseContent = {
  faqTitle: string;
  ctaEyebrow: string;
  relatedTitle: string;
  related: readonly { slug: SolutionSlug }[];
};

export type AutomationNarrative = {
  applications: {
    eyebrow: string;
    title: string;
    text: string;
    summary: string;
    items: readonly [
      AutomationApplication,
      AutomationApplication,
      AutomationApplication,
    ];
  };
  proof: {
    id: string;
    eyebrow: string;
    title: string;
    lead: string;
    chapters: readonly [EditorialItem, EditorialItem, EditorialItem];
    flow: readonly [string, string, string, string];
    summary: string;
  };
  close: {
    faqTitle: string;
    ctaEyebrow: string;
    relatedTitle: string;
    related: readonly [{ slug: SolutionSlug }, { slug: SolutionSlug }];
  };
};

export type ProductStage = {
  title: string;
  items: readonly [string, string, string];
};

export type ProductPhase = {
  question: string;
  title: string;
  description: string;
};

export type ProductSituation = {
  situation: string;
  phase: "prototype" | "mvp" | "saas";
  start: string;
  description: string;
};

export type ProductNarrative = {
  firstVersion: {
    eyebrow: string;
    title: string;
    text: string;
    now: ProductStage;
    later: ProductStage;
  };
  phases: {
    eyebrow: string;
    title: string;
    text: string;
    prototype: ProductPhase;
    mvp: ProductPhase;
    saas: ProductPhase;
    caption: string;
  };
  situations: {
    eyebrow: string;
    title: string;
    text: string;
    items: readonly ProductSituation[];
  };
  afterLaunch: {
    eyebrow: string;
    title: string;
    text: string;
    steps: readonly [EditorialItem, EditorialItem, EditorialItem];
    note: string;
  };
  projects: SolutionProjectsContent;
  close: SolutionCloseContent;
};

export type WebNarrative = {
  journey: {
    eyebrow: string;
    title: string;
    text: string;
    stages: readonly [EditorialItem, EditorialItem, EditorialItem];
  };
  formats: {
    eyebrow: string;
    title: string;
    text: string;
    site: EditorialItem;
    campaign: EditorialItem;
    store: EditorialItem;
  };
  traffic: {
    eyebrow: string;
    title: string;
    text: string;
    /* De cima para baixo, na ordem das camadas da ilustração. */
    layers: readonly [
      EditorialItem,
      EditorialItem,
      EditorialItem,
      EditorialItem,
    ];
  };
  method: {
    eyebrow: string;
    title: string;
    text: string;
    deliveryLabel: string;
    steps: readonly (EditorialItem & { delivery: string })[];
  };
  projects: SolutionProjectsContent;
  close: SolutionCloseContent;
};

export type SolutionPage = {
  slug: SolutionSlug;
  title: string;
  shortTitle: string;
  href: `/solucoes/${SolutionSlug}`;
  preview: SolutionPreviewFields;
  intro: {
    headline: string;
    text: string;
  };
  symptoms: readonly EditorialItem[];
  automationFit?: {
    eyebrow: string;
    title: string;
    text: string;
    principle: {
      automatic: string;
      progress: string;
      exception: string;
      human: string;
    };
    band: {
      automaticLabel: string;
      automaticText: string;
      humanLabel: string;
      humanText: string;
    };
  };
  automationNarrative?: AutomationNarrative;
  productNarrative?: ProductNarrative;
  webNarrative?: WebNarrative;
  outcomes: readonly EditorialItem[];
  capabilities: readonly EditorialItem[];
  examples: readonly EditorialItem[];
  process: {
    title: string;
    text: string;
    steps: readonly EditorialItem[];
  };
  relatedSlugs: readonly SolutionSlug[];
  faqs: readonly FAQItem[];
  cta: {
    title: string;
    text: string;
    action: {
      label: string;
      href: "/contato";
    };
  };
  seo: {
    title: string;
    description: string;
  };
  composition: SolutionComposition;
  narrative?: SolutionNarrative;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  outcome: string;
  capabilities: string[];
  useCases: string[];
  seo: {
    title: string;
    description: string;
  };
};

export type ServicePreview = {
  slug: SolutionSlug;
  href: string;
  title: string;
  homeSummary: string;
};

export type SolutionProjectsContent = {
  eyebrow: string;
  title: string;
  text: string;
  allLabel: string;
};

export type PortfolioProject = {
  slug: string;
  name: string;
  kind:
    | "site"
    | "campanha"
    | "loja"
    | "portal"
    | "jogo"
    | "sistema"
    | "saas"
    | "automacao";
  /** Bloco da página /projetos em que o projeto aparece. */
  group: "destaque" | "produto" | "parceria" | "site";
  /** Nome usado dentro do bloco da parceria, onde o cliente já está no título. */
  partnerLabel?: string;
  summary: string;
  work: string;
  image?: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
  published: boolean;
};

export type CaseStudy = {
  slug: string;
  client: string;
  segment: string;
  summary?: string;
  challenge?: string;
  solution?: string;
  outcomes?: Array<{ label: string; value: string; source?: string }>;
  services: string[];
  technologies?: string[];
  heroImage?: string;
  gallery?: string[];
  testimonial?: string;
  approved: boolean;
  published: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  organization: string;
  authorized: boolean;
  photo?: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  areas?: readonly string[];
  photo?: string;
};

export function isPublishableCaseStudy(
  project: Pick<CaseStudy, "approved" | "published">,
): boolean {
  return project.approved && project.published;
}
