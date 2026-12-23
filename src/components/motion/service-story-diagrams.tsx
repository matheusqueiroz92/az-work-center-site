import type { CSSProperties, ReactNode } from "react";

import { solutionSlugs, type SolutionSlug } from "@/types/content";

function AppGlyph({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d={path} />
    </svg>
  );
}

function AppShell({
  name,
  section,
  nav,
  children,
}: {
  name: string;
  section: string;
  nav: readonly string[];
  children: ReactNode;
}) {
  return (
    <div data-service-app-shell="">
      <div data-service-app-chrome="">
        <span data-service-app-dot="" />
        <span data-service-app-dot="" />
        <span data-service-app-dot="" />
        <p>{name}</p>
        <span data-service-app-live="">Ambiente de demonstração</span>
      </div>
      <div data-service-app-layout="">
        <aside data-service-app-nav="">
          <div data-service-app-brand="">
            <span>AZ</span>
          </div>
          <p>{section}</p>
          <nav aria-label={`Navegação de ${name}`}>
            {nav.map((item, index) => (
              <span key={item} data-active={index === 0 ? "" : undefined}>
                <i aria-hidden="true" />
                {item}
              </span>
            ))}
          </nav>
          <div data-service-app-user="">
            <span>MQ</span>
            <i />
          </div>
        </aside>
        <div data-service-app-main="">{children}</div>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  note,
  accent = false,
}: {
  label: string;
  value: string;
  note: string;
  accent?: boolean;
}) {
  return (
    <div data-service-metric="" data-accent={accent ? "" : undefined}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}

function Status({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "active" | "warning";
}) {
  return <span data-service-status={tone}>{children}</span>;
}

function SistemasPreview() {
  const activity = [
    ["Pedido #3048", "Separação", "Agora"],
    ["Estoque atualizado", "Concluído", "4 min"],
    ["Pagamento #892", "Confirmado", "11 min"],
  ] as const;

  return (
    <AppShell
      name="Nexo Operações"
      section="Sistema central"
      nav={["Visão geral", "Pedidos", "Estoque", "Financeiro", "Relatórios"]}
    >
      <header data-service-app-heading="">
        <div>
          <span>Visão geral</span>
          <h3>Painel da operação</h3>
          <p>Dados, pessoas e rotinas no mesmo lugar.</p>
        </div>
        <span data-service-app-action="">Novo pedido</span>
      </header>
      <div data-service-metrics="">
        <Metric label="Pedidos hoje" value="28" note="6 em andamento" accent />
        <Metric
          label="Faturamento"
          value="R$ 18,4 mil"
          note="Atualizado agora"
        />
        <Metric label="Itens em alerta" value="04" note="Requer atenção" />
      </div>
      <div data-service-dashboard-grid="">
        <section data-service-chart="">
          <header>
            <div>
              <span>Desempenho semanal</span>
              <strong>Pedidos processados</strong>
            </div>
            <Status tone="active">+12,8%</Status>
          </header>
          <div data-service-bars="" aria-hidden="true">
            {[42, 58, 51, 74, 63, 86, 79].map((height, index) => (
              <i
                key={height}
                style={
                  {
                    "--bar-height": `${height}%`,
                    "--bar-delay": index,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <footer>
            <span>Seg</span>
            <span>Ter</span>
            <span>Qua</span>
            <span>Qui</span>
            <span>Sex</span>
            <span>Sáb</span>
            <span>Dom</span>
          </footer>
        </section>
        <section data-service-activity="">
          <header>
            <strong>Atividade recente</strong>
            <span>Ver tudo</span>
          </header>
          {activity.map(([title, status, time], index) => (
            <div key={title}>
              <i data-activity-icon={index} />
              <p>
                <strong>{title}</strong>
                <span>{status}</span>
              </p>
              <small>{time}</small>
            </div>
          ))}
        </section>
      </div>
    </AppShell>
  );
}

function AutomacaoPreview() {
  const queue = [
    ["Demanda #841", "Documento recebido", "Em análise", "active"],
    ["Contato #127", "Resposta preparada", "Validar", "warning"],
    ["Cadastro #563", "Dados conferidos", "Concluído", "neutral"],
  ] as const;

  return (
    <AppShell
      name="Fluxo Assistido"
      section="Automação e IA"
      nav={[
        "Central",
        "Automações",
        "Base de dados",
        "Validações",
        "Histórico",
      ]}
    >
      <header data-service-app-heading="">
        <div>
          <span>Central</span>
          <h3>Rotinas em execução</h3>
          <p>A automação prepara; a decisão continua visível.</p>
        </div>
        <Status tone="active">Sistema ativo</Status>
      </header>
      <div data-service-metrics="">
        <Metric
          label="Processados hoje"
          value="146"
          note="32 nesta hora"
          accent
        />
        <Metric
          label="Aguardando validação"
          value="07"
          note="Fila responsável"
        />
        <Metric label="Tempo recuperado" value="18h" note="Nesta semana" />
      </div>
      <section data-service-flow="">
        <header>
          <strong>Fluxo da rotina</strong>
          <span>Última execução há 2 min</span>
        </header>
        <div>
          {([
            ["Entrada", "Recebido", "M4 8h8M8 4v8"],
            ["Leitura", "Organizado", "M4 3h8v10H4zM6 6h4M6 9h3"],
            [
              "IA aplicada",
              "Classificado",
              "M8 2v3M8 11v3M2 8h3M11 8h3M4 4l2 2M10 10l2 2M12 4l-2 2M6 10l-2 2",
            ],
            [
              "Pessoa",
              "Validando",
              "M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 6c.5-3 9.5-3 10 0",
            ],
            ["Ação", "Registrada", "M3 8l3 3 7-7"],
          ] as const).map(([title, note, path], index) => (
            <div key={title} data-flow-active={index === 3 ? "" : undefined}>
              <span>
                <AppGlyph path={path} />
              </span>
              <strong>{title}</strong>
              <small>{note}</small>
            </div>
          ))}
        </div>
      </section>
      <section data-service-queue="">
        <header>
          <strong>Fila acompanhada</strong>
          <span>Responsável: Operação</span>
        </header>
        {queue.map(([title, note, status, tone]) => (
          <div key={title}>
            <p>
              <strong>{title}</strong>
              <span>{note}</span>
            </p>
            <Status tone={tone}>{status}</Status>
          </div>
        ))}
      </section>
    </AppShell>
  );
}

function ProdutosPreview() {
  const columns = [
    {
      title: "Descoberta",
      count: "03",
      items: ["Validar jornada", "Entrevistas"],
    },
    {
      title: "Em construção",
      count: "02",
      items: ["Área do cliente", "Novo onboarding"],
    },
    {
      title: "Validação",
      count: "02",
      items: ["Relatório mensal", "Permissões"],
    },
  ] as const;

  return (
    <AppShell
      name="Atlas Produto"
      section="Produto digital"
      nav={["Workspace", "Descoberta", "Roadmap", "Métricas", "Versões"]}
    >
      <header data-service-app-heading="">
        <div>
          <span>Workspace</span>
          <h3>Produto em evolução</h3>
          <p>Hipóteses, entregas e aprendizado em uma visão comum.</p>
        </div>
        <span data-service-app-action="">Criar item</span>
      </header>
      <div data-product-release="">
        <div>
          <span>Próxima versão</span>
          <strong>Portal 1.4</strong>
        </div>
        <div data-product-progress="">
          <i />
        </div>
        <p>
          <strong>68%</strong>
          <span>8 de 12 itens concluídos</span>
        </p>
      </div>
      <section data-product-board="">
        {columns.map((column, columnIndex) => (
          <div key={column.title}>
            <header>
              <strong>{column.title}</strong>
              <span>{column.count}</span>
            </header>
            {column.items.map((item, itemIndex) => (
              <article
                key={item}
                data-product-current={
                  columnIndex === 1 && itemIndex === 0 ? "" : undefined
                }
              >
                <small>
                  {columnIndex === 0
                    ? "Hipótese"
                    : columnIndex === 1
                      ? "Entrega"
                      : "Teste"}
                </small>
                <strong>{item}</strong>
                <div>
                  <span>AZ</span>
                  <i>{columnIndex + itemIndex + 2} pontos</i>
                </div>
              </article>
            ))}
          </div>
        ))}
      </section>
    </AppShell>
  );
}

function WebPreview() {
  return (
    <AppShell
      name="Pulso Commerce"
      section="Vendas digitais"
      nav={["Visão comercial", "Loja", "Campanhas", "Conversões", "Análises"]}
    >
      <header data-service-app-heading="">
        <div>
          <span>Visão comercial</span>
          <h3>Presença que vira oportunidade</h3>
          <p>Experiência, aquisição e leitura de dados conectadas.</p>
        </div>
        <Status tone="active">Loja publicada</Status>
      </header>
      <div data-web-layout="">
        <section data-store-preview="">
          <header>
            <span>NOA</span>
            <nav>
              <i>Novidades</i>
              <i>Coleções</i>
              <i>Sobre</i>
            </nav>
            <b>2</b>
          </header>
          <div>
            <p>
              <span>Nova coleção</span>
              <strong>Objetos para uma rotina mais simples.</strong>
              <small>Design autoral para casa e trabalho.</small>
              <b data-service-app-action="">Conhecer coleção</b>
            </p>
            <figure aria-hidden="true">
              <i />
              <i />
              <i />
            </figure>
          </div>
        </section>
        <aside data-web-insights="">
          <Metric
            label="Receita atribuída"
            value="R$ 42,8 mil"
            note="Últimos 30 dias"
            accent
          />
          <section>
            <header>
              <strong>Conversão por etapa</strong>
              <span>2,9%</span>
            </header>
            {[
              ["Visitas", "12.480", 100],
              ["Produto", "4.206", 72],
              ["Carrinho", "894", 46],
              ["Compras", "362", 28],
            ].map(([label, value, width]) => (
              <div key={label}>
                <p>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </p>
                <i style={{ "--funnel-width": `${width}%` } as CSSProperties} />
              </div>
            ))}
          </section>
        </aside>
      </div>
    </AppShell>
  );
}

const previews = {
  "sistemas-sob-medida": SistemasPreview,
  "automacao-inteligencia-artificial": AutomacaoPreview,
  "produtos-digitais-mvp": ProdutosPreview,
  "web-growth": WebPreview,
} as const;

export function ServiceStoryDiagram({
  slug,
  active = false,
}: {
  slug: SolutionSlug;
  active?: boolean;
}) {
  const Preview = previews[slug];

  return (
    <div
      aria-hidden="true"
      data-service-story-diagram={slug}
      data-service-diagram-active={active ? "" : undefined}
      className="text-foreground h-full w-full"
    >
      <Preview />
    </div>
  );
}

export function getServiceStoryGeometrySignature(slug: SolutionSlug) {
  const marks = {
    "sistemas-sob-medida": "erp:sidebar+metrics+chart+activity",
    "automacao-inteligencia-artificial":
      "automation:metrics+flow+human-validation+queue",
    "produtos-digitais-mvp": "product:release-progress+three-column-workspace",
    "web-growth": "commerce:storefront+revenue+conversion-funnel",
  } as const;

  return marks[slug];
}

export const serviceStoryGeometrySignatures = Object.fromEntries(
  solutionSlugs.map((slug) => [slug, getServiceStoryGeometrySignature(slug)]),
) as Record<SolutionSlug, string>;

export const serviceStoryDiagramLabels = {
  "sistemas-sob-medida": [
    "Painel da operação",
    "Pedidos hoje",
    "Faturamento",
    "Atividade recente",
  ],
  "automacao-inteligencia-artificial": [
    "Rotinas em execução",
    "IA aplicada",
    "Pessoa",
    "Fila acompanhada",
  ],
  "produtos-digitais-mvp": [
    "Produto em evolução",
    "Próxima versão",
    "Em construção",
    "Validação",
  ],
  "web-growth": [
    "Presença que vira oportunidade",
    "Receita atribuída",
    "Conversão por etapa",
    "Compras",
  ],
} as const;
