# Registro de decisões e pendências

## Decisões aceitas

| ID | Decisão | Motivo |
|---|---|---|
| D-001 | Manter AZ Work Center | preservar história, domínio e reconhecimento |
| D-002 | Usar Tecnologia & Growth como descritor | comunicar foco sem criar nova marca prematuramente |
| D-003 | Tecnologia ocupa 80–90% da comunicação | refletir prioridade real da operação |
| D-004 | AZ News não compete na Home | operação própria e proposta distinta |
| D-005 | Visual/pesquisas ficam sob demanda | receita ocasional sem dispersar posicionamento |
| D-006 | Público inicial regional | proximidade, rede e prova local |
| D-007 | Arquitetura preparada para Brasil | evitar reescrita futura de rotas/conteúdo |
| D-008 | Next.js/React/TypeScript/Tailwind/shadcn/Motion | stack escolhida pelo fundador |
| D-009 | Cases ficam para segunda fase | conteúdo ainda não levantado/aprovado |
| D-010 | Server Components por padrão | SEO, performance e menor JavaScript |
| D-011 | Design editorial tecnológico industrial | autoria, maturidade e diferenciação de template IA |
| D-012 | Alternar light/dark | ritmo e contraste, sem repetir site atual totalmente escuro |
| D-013 | Projetos fora da navegação até o Épico 9 (substituída em 24/12/2026: item no menu e no Footer) | conteúdo de cases ainda não aprovado |
| D-014 | Soluções em `/solucoes/[slug]` com composição própria | metadata, params e visual distintos por oferta |
| D-015 | Privacidade e Cookies fora do Footer e sem rotas públicas até P-008 (substituída em 24/12/2026: páginas criadas a pedido de Matheus) | texto jurídico ainda não aprovado |
| D-016 | `/contato` sem formulário no Épico 4, com WhatsApp e e-mail reais | canais confirmados por Matheus; envio pelo site fica no Épico 6 |
| D-017 | Hero 6/10, texto sempre visível, H1 como unidade, motion só no diagrama | progressive enhancement e autoria da planta operacional |
| D-018 | Header permanece sticky Server, sem hide-on-scroll | custo de a11y e Client supera o benefício no Épico 5 |
| D-019 | Zero Section Reveals genéricos | evitar fade-up de landing e conteúdo invisível |
| D-020 | Nenhuma ilha Motion nas páginas internas no Épico 5 | preservar CSS existente e o orçamento |
| D-021 | Orçamento prevalece; delta Fatia A ≤ ~20 KB gzip na Home | se superar, linha do Hero vira CSS e Motion sai do First Load |
| D-022 | Service Story só na Fatia B se houver quatro diagramas distintos | troca de título/cor não justifica ilha Client |
| D-023 | H1 permanece unidade semântica e visual | sem spans animados nem aria-label compensatório |
| D-024 | Service Story mantido na Fatia B, só assíncrono | quatro diagramas distintos; Motion fora do First Load; peso async justificado pelo piso da biblioteca |
| D-025 | Hero da Home usa mídia 3D renderizada + poster nativo; halo CSS em ilha mínima | correção visual aprovada; substitui o line-draw da Hero sem alterar o restante do Épico 5 |
| D-026 | Hero Full HD em vídeo condicionado; câmera estática; halo CSS único | substitui o WebP animado 1280×720; poster Server; WebM/MP4 só no desktop com movimento |
| D-027 | Mídia da Hero reenquadrada na origem 3D | mesma cena e animação; recorte da câmera/render; nomes públicos inalterados |
| D-028 | Hero sem trilhos/pulsos na origem 3D; bloco textual elevado | cena limpa no render; wrapper único com translate responsivo |
| D-029 | Art direction da Hero: poster 4:5 em retrato; vídeo só em paisagem | corta horizontal no celular e vazio em tablet retrato não se resolvem com um único object-position |
| D-030 | Entrega de leads por e-mail transacional via Resend e Server Action | adapter no código; domínio Verified e Preview operacional; Production e Firewall ainda pendentes; sem CRM/banco no MVP |
| D-031 | Destinatário de produção `contato@azworkcenter.com.br`; preview/teste `matheusqueiroz@azworkcenter.com.br` | separar leads reais de homologação |
| D-032 | Remetente planejado `site@azworkcenter.com.br`, sujeito a DNS; Matheus tem acesso ao DNS de `azworkcenter.com.br` | envio autenticado; alteração de DNS continua restrita a humanos |
| D-033 | Campos: nome, empresa, e-mail, tipo de necessidade e contexto obrigatórios; telefone/WhatsApp opcional | qualificar o diagnóstico sem dados excessivos |
| D-034 | WhatsApp permanece canal secundário/fallback | formulário não substitui o canal já confirmado |
| D-035 | Nenhuma promessa numérica de prazo de resposta | P-006 sem SLA público inventado |
| D-036 | Sem banco/CRM no MVP; leads não convertidos retidos até seis meses na caixa comercial, salvo necessidade contratual/jurídica | retenção mínima e reversível |
| D-037 | Sem newsletter ou consentimento de marketing nesta fase | não coletar base comercial sem oferta |
| D-038 | Vercel como hospedagem inicial do site institucional | destino já sugerido na arquitetura técnica |
| D-039 | Vercel Web Analytics planejado para fase posterior, sem ativá-lo agora | P-007 escolhido, não implementado |
| D-040 | Sem banner de cookies enquanto não houver rastreadores não essenciais, sujeito a validação jurídica | P-008 permanece condicional |
| D-041 | Razão social, CNPJ e endereço cadastral registrados; não publicar automaticamente no Header, Footer ou Contato | dados recebidos; exibição na etapa legal e conforme atendimento presencial |
| D-042 | Canal `privacidade@azworkcenter.com.br` recomendado, pendente de criação; política poderá basear-se na LGPD e na ANPD, sem parecer jurídico | revisão profissional recomendada antes do lançamento |
| D-043 | Plano pós-lançamento aprovado como direção estratégica de planejamento | não autoriza implementação nem altera o cronograma do site |
| D-044 | `estrutura.azworkcenter.com.br` é ferramenta interna da AZ com subsistemas especializados e handoffs | não é SaaS administrativo multiempresa |
| D-045 | Oferta futura ao cliente = método/serviço da AZ; visão restrita de resultados eventual | cliente não controla a esteira interna |
| D-046 | OpenClaw e Hermes Agent são apenas candidatos a avaliação | não são dependências nem arquitetura escolhida |
| D-047 | Apresentação dos fundadores fica em `/sobre`, não na Home | Home concentra proposta e conversão; Sobre reúne história e pessoas sem duplicar conteúdo |
| D-048 | ProblemSection nativa e microinterações CSS do Header | accordion sem ilha Client; Header sticky com feedback hover/focus, sem glassmorphism |
| D-049 | Header flutuante translúcido e accordion exclusivo nativo | uma moldura sticky; `details[name]` sem JavaScript |
| D-050 | Header overlay só na Home; páginas internas permanecem sticky | Hero a partir do topo; internos sem conteúdo escondido |
| D-051 | ProblemSection sem numeração visível 01–05 | decisão visual: título e disclosure bastam; sem marcador substituto |

## Pendências bloqueadoras antes do desenvolvimento visual final

| ID | Pendência | Responsável sugerido | Impacto |
|---|---|---|---|
| P-001 | seleção das variantes canônicas do logo e validação dos vetores | Matheus/design | alto |
| P-003 | razão social e CNPJ recebidos; onde (e se) exibir publicamente ainda não decidido | Matheus/contábil | médio |
| P-004 | WhatsApp e e-mail confirmados; endereço cadastral recebido, sem publicação automática | Matheus | alto |
| P-005 | domínio Verified no Resend; DNS exigidos adicionados; vars só em Preview; teste Preview OK; Production, Firewall e CRM pendentes | Matheus/Lucas | alto |
| P-006 | sem promessa numérica de prazo; texto público não cita SLA | comercial | médio |
| P-007 | Vercel Web Analytics planejado; não ativar nesta fase | Matheus/Lucas | médio |
| P-008 | sem banner enquanto não houver rastreadores não essenciais; validação jurídica pendente | jurídico | alto |
| P-009 | assets fotográficos reais | equipe | alto |
| P-010 | Matheus tem acesso ao DNS de `azworkcenter.com.br`; inventário WordPress e alteração de DNS de produção seguem restritos | Matheus | alto |

P-002 foi resolvida por Matheus: o vermelho digital é `#EF233C`, confirmado nos quatro PNGs horizontais exportados.

## Pendências não bloqueadoras do MVP estrutural

- conteúdo completo dos cases;
- depoimentos;
- métricas;
- blog/CMS;
- versão em inglês;
- página por segmento;
- pricing público;
- integração avançada de CRM;
- View Transitions;
- GSAP/WebGL;
- páginas `/privacidade`, `/cookies` e `/termos`: criadas em 24/12/2026. Falta a revisão de Matheus e de um advogado antes do deploy de produção.

## Registro — Épico 2, primitives estáticas

Implementação na branch `feat/design-system`, sem commit nesta passagem.

- Superfície `quiet` não foi criada: não há tokens correspondentes em `design-system/tokens.css`.
- `class-variance-authority` não foi instalada. Variantes tipadas com records cobrem Button e ButtonLink.
- Eyebrow usa Manrope (`font-sans`) com o token `text-label`. IBM Plex Mono continua fora do carregamento.
- Botão `sm` usa `--touch-target` (44 px) em todos os breakpoints. Continua recomendado só para ações secundárias.
- `[data-surface="light"]` foi adicionado para que seções claras aninhadas em escuras restabeleçam os tokens semânticos. Os valores da paleta provisória não mudaram.
- `--error-foreground` aponta para `--az-chalk-0`, para o destructive não herdar o foreground da superfície. Contraste esperado de `#D9363E` sobre branco: aproximadamente 4.62:1 (AA para texto normal). A primitiva Error não foi alterada.
- Links em nova aba passam por `mergeLinkRel`: `noopener` e `noreferrer` são obrigatórios e tokens extras do consumidor são preservados sem duplicação.

## Registro — Épico 3, shell e navegação

Implementação na branch `feat/site-shell`, sem commit nesta passagem.

- Header e DesktopNav permanecem Server Components. Só MobileNav/Sheet e Accordion são Client Components.
- A navegação é validada com Zod no servidor. O Header passa `items` e `cta` ao MobileNav por props serializáveis; o bundle do menu não importa Zod.
- `aria-current` da página atual no Header foi adiado para não criar um Client Component global.
- Wordmark textual “AZ Work Center” até P-001. Nenhum símbolo novo foi desenhado.
- Preferências de cookies não são apresentadas no Footer público enquanto P-008 não tiver um gerenciador funcional.
- O Footer usa grupos explícitos Atuação, Empresa e Legal, sem destinos duplicados. O Header continua com Soluções, Projetos, Como trabalhamos e Sobre.
- Accordion usa `forceMount` e IDs estáveis (`aria-controls` + `id` do painel) para manter pergunta, resposta e o elemento controlado no HTML inicial. Com JavaScript, o fechado some só visualmente (`data-[state=closed]:hidden`). Sem scripting, `@media (scripting: none)` reexibe o mesmo markup, sem segunda cópia.
- O CLI do shadcn não foi executado para não sobrescrever `globals.css` nem o Button existente. `components.json` foi criado manualmente; Dialog/Sheet e Accordion usam Radix com estilos da AZ.
- Rotas `/solucoes`, `/projetos`, `/como-trabalhamos`, `/sobre`, `/contato`, `/privacidade` e `/cookies` entram no contrato de navegação e ainda retornam 404 até o épico de páginas internas.
- AZ News, comunicação visual, telefone, e-mail, endereço e CNPJ continuam fora do Footer.
- `agentRules: false` em `next.config.ts` desativa a geração automática de regras do Next para preservar o `AGENTS.md` normativo do repositório.

## Registro — Épico 3, Home estrutural

Implementação na branch `feat/home-structure`, sem commit nesta passagem.

- A Home permanece Server Component. Nenhuma seção em `src/components/home` usa `"use client"`. A única ilha cliente da página é o `AccordionList` do FAQ.
- Motion, hide-on-scroll, accordion de soluções e sticky controlado por JavaScript ficaram de fora. Há no máximo um sticky CSS no mapa decorativo de Soluções, desligado em mobile e em `max-height: 40rem`.
- IBM Plex Mono continua fora do carregamento. Coordenadas e números do método usam Manrope/`text-label`.
- `SectionHeading` ganhou o tamanho `display-lg` com o token já existente. Nenhum token novo foi criado.
- Conteúdo estático usa `as const` + `satisfies`. Zod não valida literais da Home.
- `projects` permanece vazio. `getPublishedProjects()` fica reservado à segunda fase e não controla a Home.
- `EngagementSection` é renderizada incondicionalmente em `#capacidades` enquanto `FeaturedCases` não existir. `#projetos` não existe.
- A troca entre `EngagementSection` e `FeaturedCases` será atômica no Épico 9, sem estado intermediário que renderize `null`.
- Metadata da Home usa título absoluto `AZ Work Center | Tecnologia & Growth`. A description raiz deixou de mencionar site em desenvolvimento.
- Fotos dos fundadores, logos, depoimentos, CNPJ e prazo de resposta continuam pendentes (P-003, P-004, P-006, P-009). Nenhum placeholder visual foi publicado.

## Registro — Épico 4, planejamento e implementação estrutural

Implementação na branch `feat/internal-pages`. D-013 a D-016 foram aceitas por Matheus em 12 de setembro de 2026. WhatsApp `(77) 98125-7722` / `https://wa.me/5577981257722` e e-mail `contato@azworkcenter.com.br` / `mailto:contato@azworkcenter.com.br` foram confirmados. Endereço oficial, CNPJ, prazo de resposta e formulário/CRM continuam pendentes.

### D-013 — Remover “Projetos” da navegação até o Épico 9

- Data: 2026-09-12
- Status: substituída em 24/12/2026. Matheus confirmou a autorização dos três clientes e pediu o item no menu e no Footer.
- Contexto: `/projetos` não tem conteúdo aprovado (D-009). Header, menu mobile e Footer já exibiam o destino, que retornava 404.
- Decisão: remover o item da navegação; não criar página vazia; não redirecionar para a Home nem para `#capacidades`; reintroduzir no Épico 9 com cases reais.
- Alternativas rejeitadas: página “em breve”; teaser que duplica `/solucoes`; manter o link morto.
- Consequências: testes de nav/shell deixam de exigir `/projetos`. A URL digitada continua 404 até o Épico 7/9.
- Responsável: Matheus

### D-014 — Rotas de solução via `[slug]` com composição por oferta

- Data: 2026-09-12
- Status: aceita
- Contexto: `docs/06` listava quatro `page.tsx` individuais. O plano do Épico 4 recomenda uma rota tipada para metadata, `generateStaticParams` e `notFound`, com layout visual distinto por slug.
- Decisão: `src/app/(marketing)/solucoes/[slug]/page.tsx` + arquivos de composição privados + conteúdo estático por oferta.
- Alternativas: quatro páginas irmãs (docs/06).
- Consequências: slug inválido chama `notFound()`. As quatro páginas não podem compartilhar um único template visual.
- Responsável: Matheus

### D-015 — Privacidade e Cookies fora do Footer até P-008

- Data: 2026-09-12
- Status: aceita
- Contexto: o texto jurídico ainda não está aprovado. Publicar rascunho como política vigente ou manter o 404 no Footer seriam piores. Materializar as rotas com `notFound()` gerou HTML inicial incompleto (`__next_error__`, sem Header, Footer, main ou CSS).
- Decisão: Privacidade e Cookies ficam fora do Footer até P-008. Os módulos editoriais podem permanecer preparados em `src/content/legal.ts`. As rotas públicas não são materializadas enquanto o texto jurídico não estiver aprovado. `/privacidade` e `/cookies` retornam a 404 raiz completa. As rotas serão criadas ou reativadas no Épico 6 após P-008.
- Alternativas rejeitadas: página “em revisão” indexável; rotas com `published: false` → `notFound()`.
- Consequências: o grupo Legal do Footer permanece vazio. P-008 continua pendente.
- Responsável: Matheus / jurídico

### D-016 — `/contato` sem formulário no Épico 4, com canais reais

- Data: 2026-09-12
- Status: aceita com evolução
- Contexto: o formulário funcional, o destino/CRM e o consentimento continuam no Épico 6 (P-005, P-008). O prazo de resposta (P-006) permanece indefinido.
- Decisão: `/contato` permanece sem formulário, Server Action ou CRM. Passa a oferecer ações reais pelos canais confirmados por Matheus: WhatsApp e e-mail. Endereço, CNPJ, prazo e horário de atendimento não são publicados.
- Alternativas rejeitadas: página sem ação; botão inerte; canal provisório.
- Consequências: CTAs “Solicitar diagnóstico” apontam para uma página com conversa possível. O Épico 6 continua responsável pelo envio pelo site.
- Responsável: Matheus

## Registro — Épico 5, Fatia A (Motion e Hero)

Implementação na branch `feat/motion-polish`. D-017 a D-023 foram aceitas por Matheus em 12 de setembro de 2026. Service Story, linhas do processo/CTA, Section Reveal, hide-on-scroll e Motion em páginas internas ficam fora desta fatia.

### D-017 — Intensidade do Hero

- Data: 2026-09-12
- Status: aceita
- Contexto: `docs/05` pedia Hero 7/10 e H1 por linhas. O título aprovado é uma frase única; esconder texto no SSR viola progressive enhancement.
- Decisão: intensidade 6/10; conteúdo textual sempre visível; H1 como unidade, sem divisão artificial por linhas; coreografia concentrada no diagrama; sem animação por caracteres; sem Section Reveal no Hero.
- Alternativas: H1 por linhas no DOM; fade-up do bloco textual.
- Consequências: eyebrow, H1, lead, CTAs e prova permanecem Server e opacos no HTML inicial. Motion, se existir, fica no diagrama.
- Responsável: Matheus

### D-018 — Header

- Data: 2026-09-12
- Status: aceita
- Contexto: hide-on-scroll exigiria Client no chrome, foco, menu aberto, skip link e âncoras.
- Decisão: não implementar hide-on-scroll; manter o Header sticky atual; não transformar o Header em Client Component.
- Alternativas: ilha `HeaderChrome` com veto de foco/menu.
- Consequências: Fatia A e o restante do Épico 5 não tocam o comportamento de scroll do Header.
- Responsável: Matheus

### D-019 — Section Reveals

- Data: 2026-09-12
- Status: aceita
- Contexto: o catálogo máximo de fade-up por seção é o preset de landing page que a marca rejeita.
- Decisão: zero reveals genéricos em conteúdo; não aplicar fade-up em seções, listas, títulos ou parágrafos.
- Alternativas: reveal só em chrome decorativo.
- Consequências: nenhuma wrapper `SectionReveal` nesta fatia nem nas seguintes, salvo nova decisão humana.
- Responsável: Matheus

### D-020 — Páginas internas

- Data: 2026-09-12
- Status: aceita
- Contexto: repetir a coreografia da Home nas internas aumentaria o bundle sem função narrativa.
- Decisão: nenhuma ilha Motion nas páginas internas no Épico 5; preservar as transições CSS existentes.
- Alternativas: intro CSS de 160 ms; linha decorativa pontual.
- Consequências: `/solucoes`, `/sobre`, `/como-trabalhamos`, `/contato` e 404 não importam Motion.
- Responsável: Matheus

### D-021 — Performance

- Data: 2026-09-12
- Status: aceita
- Contexto: First Load da Home já inclui o runtime Next/React e o Accordion.
- Decisão: orçamento de performance prevalece; delta inicial máximo desejável da Fatia A: aproximadamente 20 KB gzip na Home. Se superar, substituir a linha do Hero por CSS e manter Motion fora do First Load da Home.
- Alternativas: aceitar delta maior em troca da linha Motion.
- Consequências: a Fatia A deve medir o artefato real e recuar para CSS se o teto for ultrapassado. Medição com `motion/react` + `LazyMotion`/`domAnimation` no First Load da Home: +25 971 B gzip (chunk `2vpj33li5jdgc.js`, 25 975 B). Teto ultrapassado; a linha do Hero passou a CSS com `--duration-deliberate` e `--ease-emphasized`. O pacote `motion@13.2.0` permanece instalado para a Fatia B assíncrona, fora do First Load.
- Responsável: Matheus

### D-022 — Service Story

- Data: 2026-09-12
- Status: aceita com condição
- Contexto: o painel atual é um único mapa estático.
- Decisão: só implementar na Fatia B se existirem quatro diagramas visuais realmente distintos; se for apenas troca de título ou cor, manter o mapa estático atual.
- Alternativas: painel Client só com crossfade de rótulo.
- Consequências: Fatia A não implementa Service Story.
- Responsável: Matheus

### D-023 — H1

- Data: 2026-09-12
- Status: aceita
- Contexto: quebrar o H1 em spans animados duplicaria o texto ou exigiria `aria-label`.
- Decisão: H1 permanece uma unidade semântica e visual; não quebrar o texto manualmente em spans animados; não adicionar aria-label para compensar duplicação visual.
- Alternativas: linhas manuais no DOM.
- Consequências: `SectionHeading` do Hero não é alterado para motion.
- Responsável: Matheus

### Registro de implementação — Fatia A

- `src/app/(marketing)/page.tsx`, `HeroSection` e `HeroDiagram` permanecem Server Components.
- Texto do Hero não é animado.
- A linha do Hero usa overlay CSS (`pathLength` + `stroke-dashoffset`) com tokens existentes. Sem `"use client"` na Fatia A. A linha-base usa `text-muted-foreground`; o overlay e o nó central permanecem `text-primary`.
- `motion@13.2.0` está no `package.json` e não é importado pelo First Load.
- Sem provider em `src/app/layout.tsx` nem no layout de marketing.
- Sem `optimizePackageImports` em `next.config.ts`.

### D-024 — Service Story da Fatia B

- Data: 2026-09-12
- Status: aceita
- Contexto: D-022 exigia quatro diagramas distintos; o orçamento da Fatia B pedia loader inicial ≤ ~5 KB gzip e painel + Motion ≤ ~30 KB gzip, com corte se o assíncrono estourasse sem justificativa.
- Decisão: manter o Service Story como melhoria progressiva no desktop. Cortar só o Motion do First Load já foi feito na Fatia A. Não desinstalar `motion@13.2.0`.
- Alternativas: remover o painel Motion e ficar só com o mapa Server + linhas CSS.
- Consequências: a lista das quatro ofertas, `ServicesSection`, `ServiceOffer` e o mapa estático permanecem Server. Dois observers com funções distintas: o loader observa o frame e importa o painel perto do viewport; o painel observa os quatro `[data-service-story-item]` em `#solucoes`. Reduced motion e mobile não disparam o import. A primeira medição com `import("motion/react")` + `motion/react-m` puxou o barrel completo (75 457 B gzip). O recuo oficial (`m` de `motion/react-m`, `domAnimation` via `export default`, `LazyMotion`/`MotionConfig` de `motion/react`) ficou em ~33 KB gzip assíncronos. O piso do runtime Motion nesta stack é ~26–29 KB (Fatia A: 25 971 B). O excedente de ~3 KB sobre o alvo de 30 KB é o painel, os quatro diagramas e o observer — não um segundo Motion. First Load da Home: 206 571 B gzip (+530 B vs. 206 041 B da Fatia A). Sem Motion nas internas.
- Responsável: Matheus

### Registro de implementação — Fatia B

- Quatro metáforas, mesmo `viewBox` `0 0 280 320`:
  - Sistemas: módulos laterais + coluna central + convergência; pulso no núcleo.
  - Automação: quatro estágios escalonados; caminho interrompido no terceiro (validar); pulso no validar.
  - Produtos/MVP: campo externo + recorte do primeiro release + módulos futuros só delineados; pulso no núcleo.
  - Web e Growth: três faixas; gap de medição no centro; saídas laterais; pulso no evento.
- Transição do painel: opacity + `y` 16 px; spring 220/28/1; `initial={false}`; sem scale, blur, glow, bounce, `AnimatePresence`, `useScroll`, layout ou drag.
- Sem JavaScript: mapa estático, quatro ofertas e linhas editoriais completas. Nenhuma `opacity: 0` em conteúdo essencial.
- Reduced motion: o loader não importa o painel; se a preferência mudar depois do load, o painel esconde o enhancement e o mapa volta a ficar visível.
- Mobile (`< lg`): frame `display: none`; lista linear; sem sticky narrativo e sem accordion.
- Processo: `<ol>` de quatro etapas intacto; linha CSS com base sempre visível e overlay `animation-timeline: view()` protegido por `@supports` e `prefers-reduced-motion: no-preference`.
- CTA final: costura curta (`w-48`) acima do grid, overlay `text-foreground` na superfície brand. Terceira linha da Home, depois do Hero e do Processo.
- Tokens novos em `motion-tokens.ts`: `panelSpring` e `panelShiftY`. Não vêm de `tokens.json`; a fonte é `docs/05`.

### Registro de fechamento — Fatia C / Épico 5

- Data: 2026-09-12
- Status: encerrado tecnicamente na branch `feat/motion-polish`, sem commit nesta passagem
- Catálogo efetivo à época do fechamento: Hero Line CSS; Service Story lazy no desktop; Process Line e CTA Line CSS/View Timeline; microinterações já existentes de Button, links, Accordion e Sheet. Sem Section Reveal, hide-on-scroll, Motion nas internas ou page transitions. A correção visual de 2026-09-13 (D-025) substituiu a Hero Line por mídia 3D; o catálogo vigente da Hero está em D-025.
- Corrida do loader: o módulo resolvido fica em memória do binding; `onPanelLoaded` só corre se desktop, frame visível e reduced motion inativo. Import único; sem retry.
- Progressive enhancement: `scripting: enabled` + `@supports (animation-timeline: view())` + `prefers-reduced-motion: no-preference` nas linhas editoriais. Sem JS, overlay do Hero some; Processo/CTA ficam no estado final.
- Limitação da auditoria: o agent-browser não emula zoom nativo do Chromium; 150%/200% não foram medidos como page scale. CPU 4× também não está disponível na ferramenta.
- First Load da Home: 206 646 B gzip (+605 B vs. 206 041 B da Fatia A). `/contato`, `/sobre` e 404: 200 773 B. Chunks do painel só no desktop após aproximar `#solucoes`. A correção da corrida não aumentou o First Load de forma material (+32 B vs. a correção cirúrgica).

## Registro — Hero 3D (correção visual da Home)

- Data: 2026-09-13
- Status: implementado na branch `feat/motion-polish`, sem commit nesta passagem
- Escopo: somente a Hero da Home, os ativos da ilustração, testes ligados a ela e a documentação necessária. Service Story, Process Line, CTA Line, Header, Footer e páginas internas permanecem.

### D-025 — Mídia 3D da Hero

- Data: 2026-09-13
- Status: aceita pela solicitação explícita mais recente
- Contexto: o H1 `display-lg` e o diagrama de retângulos/linhas empurravam os CTAs para baixo da primeira dobra. A ilustração aprovada é uma cena 3D com centro vazio para o conteúdo HTML.
- Decisão: substituir o line-draw da Hero por WebP animado no desktop e poster estático em mobile/`prefers-reduced-motion`, via `<picture>` nativo. Reposição da luz vermelha com um único halo CSS que acompanha o ponteiro fino. Tipografia da Hero passa a `text-h1` fluido, com altura em `svh` descontando o Header.
- Alternativas: manter o diagrama; usar `next/image`; escolher o arquivo com `matchMedia`/Motion.
- Consequências: `HeroDiagram`, `HeroLineOverlay` e `hero-diagram-geometry.ts` saem. `HeroSection` e `HeroMedia` continuam Server. `HeroInteractiveGlow` é a única ilha da Hero, em `src/components/motion/`, sem Motion e sem state por frame. Ativos em `public/media/hero/`, sem `.blend` no bundle.
- Responsável: implementação nesta passagem.

### D-026 — Vídeo Full HD da Hero

- Data: 2026-09-14
- Status: aceita pela solicitação explícita mais recente
- Contexto: o WebP animado 1280×720 oscilava a câmera e reiniciava com desaparecimento abrupto da matriz organizada.
- Decisão: poster WebP 1920×1080 no HTML Server; vídeo Full HD (WebM VP9, MP4 H.264, 7,5 s / 24 fps) só montado no cliente com `min-width: 768px` e `prefers-reduced-motion: no-preference`. Câmera estática no arquivo. Ciclo com saída ordenada à direita. Halo CSS permanece a única resposta ao ponteiro; a mídia não recebe scale, rotação, translate ou parallax.
- Alternativas: manter o WebP animado; colocar `<source>` de vídeo no HTML inicial; animar a câmera no CSS.
- Consequências: `HeroMedia` continua Server. `HeroVideoEnhancement` é uma segunda ilha Client da Hero, sem Motion e sem state por frame. `HeroInteractiveGlow` permanece. Ativos antigos `az-hero-transformacao-animada-luz-suave.webp` e `az-hero-transformacao-poster-luz-suave.webp` saem. Sem `.blend` no bundle.
- Responsável: implementação nesta passagem.

### D-027 — Reenquadramento da mídia da Hero na origem 3D

- Data: 2026-09-14
- Status: aceita pela solicitação explícita mais recente
- Contexto: o recorte desktop da Hero 16:9 em um palco mais largo e baixo ainda mostrava faixa escura no topo e escondia parte dos trilhos, mesmo com `object-fit: cover` ancorado no rodapé.
- Decisão: substituir WebM, MP4 e poster pelos renders reenquadrados na cena 3D original (`*-reframed.*`). Os nomes públicos em `public/media/hero/` permanecem. Câmera estática, loop, empilhamento à direita, carregamento condicional e `object-position` atuais não mudam nesta etapa.
- Alternativas: ajustar só o CSS (`object-position`, scale, altura da Hero); recortar os arquivos no browser.
- Consequências: o enquadramento passa a vir do arquivo 3D, não de um recorte de CSS. Sem `.blend` no bundle. Sem duplicatas `*-reframed.*` em `public`. Copy, H1, CTAs e halo ficam para uma decisão posterior, se ainda forem necessários.
- Responsável: implementação nesta passagem.

### D-028 — Hero sem trilhos e com bloco textual elevado

- Data: 2026-09-14
- Status: aceita pela solicitação explícita mais recente
- Contexto: os trilhos e pulsos vermelhos no piso competiam com os CTAs; o bloco textual ainda encostava visualmente na logomarca.
- Decisão: substituir WebM, MP4 e poster pelos renders `*-clean.*` (mesma cena e loop, sem trilhos nem pulsos no piso). Elevar eyebrow, H1, lead e CTAs como um único wrapper `[data-hero-content]` com `translate` responsivo (`clamp(0.75rem, 0.5rem + 1.8vw, 2.5rem)`). Em viewports curtas (`max-height: 36rem`), compactar só os gaps do wrapper para manter os CTAs na primeira dobra.
- Alternativas: apagar trilhos via CSS/overlay; posicionar H1 e CTAs isoladamente; mudar a altura da Hero ou o `object-position`.
- Consequências: a remoção dos trilhos e pulsos vem do arquivo 3D, não de máscara CSS. Copy, tipografia, H1, botões, halo e carregamento condicional permanecem. Sem `.blend`, PNGs de diagnóstico ou duplicatas `*-clean.*` em `public`.
- Responsável: implementação nesta passagem.

### D-029 — Art direction da Hero em retrato

- Data: 2026-09-14
- Status: aceita pela solicitação explícita mais recente
- Contexto: o poster 16:9 em `cover` cortava a marca AZ no celular; em tablet retrato a Hero herdava `min-height: 100svh - header` e criava um vazio enorme. Um único `object-position` não resolve os dois problemas.
- Decisão: poster vertical 1080×1350 (4:5) selecionado por `<picture>` quando a largura é até 767 px ou a orientação é retrato. Vídeo Full HD só com `min-width: 768px`, `orientation: landscape` e movimento permitido. Em retrato a partir de 768 px, `min-height: min(calc(100svh - var(--header-height)), 55rem)`. Enquadramento do poster vertical: `center center`. Paisagem desktop: `center bottom` inalterado.
- Alternativas: `object-position` extremo no 16:9; vídeo vertical; `background-image`; altura resolvida só com `translate` do conteúdo.
- Consequências: sem JS, o `<picture>` escolhe o poster. Celular e tablet retrato não pedem WebM/MP4. Ativos desktop atuais não foram substituídos. Sem `.blend` nem vídeo vertical nesta etapa. Em telas estreitas a mídia é decorativa e pode ficar parcialmente atrás do conteúdo (logo, módulos, copy ou CTAs); essa sobreposição é compromisso aceito, não pendência bloqueante do Épico 5, e não deve reabrir reposicionamento de layout.
- Responsável: implementação nesta passagem.

### Registro de fechamento — Épico 5 (consolidação 2026-09-14)

- Data: 2026-09-14
- Status: consolidação técnica na branch `feat/motion-polish`, sem commit nesta passagem
- Cronologia vigente: D-017 a D-023 definem o recorte original (sem Section Reveal, sem hide-on-scroll, Motion fora do First Load, H1 íntegro). A Fatia A registrou a linha CSS da Hero; D-024 e as Fatias B/C entregaram Service Story assíncrono, Process Line e CTA Line. D-025 a D-029 substituem o mecanismo visual da Hero pelo estado final 3D. O registro da Fatia A que cita `HeroDiagram` e o da Fatia C que fala do overlay CSS da Hero são históricos.
- Estado final da Hero: poster Server no HTML; art direction 4:5 em celular/retrato; vídeo Full HD só em paisagem ≥768 px com movimento permitido; halo CSS mínimo sem Motion e sem state por frame; pause fora da viewport e em aba oculta; câmera e mídia sem transform CSS. D-025 falava em uma ilha; D-026 acrescentou `HeroVideoEnhancement`. D-026 pedia vídeo a partir de 768 px; D-029 restringe também a paisagem.
- Catálogo efetivo: Hero 3D; duas linhas editoriais AZ (Processo no trilho superior do `<ol>`, CTA acima do botão); Service Story como painel de leitura, não como terceira linha; microinterações CSS de Button/ButtonLink, TextLink, navegação, Accordion e Sheet. Sem Section Reveal, fade-up de listas, hide-on-scroll, page transition ou Motion nas internas.
- Compromisso mobile: em viewport estreita a mídia permanece decorativa e pode intersectar o bloco textual; não é regressão a corrigir nesta entrega.
- Variante `outline` em `button-styles.ts`: necessária ao CTA secundário aprovado da Hero (`ButtonLink variant="outline"`). Difere de `secondary` pela borda `border-foreground` em vez de `border-border`. Não é resíduo órfão.
- Arquivos em `public/media/logo/*.png`: originais oficiais preservados fora do Git. A prévia de integração usa somente duas cópias curadas em `public/media/brand/`; seleção para outras superfícies e validação vetorial continuam em P-001. Ver `docs/03-manual-da-marca.md`.
- Metodologia de bundle: o `next build` com Turbopack 16.3.5 desta consolidação não imprime a coluna First Load JS usada nas Fatias A–C (206 041 B / 206 571 B / 206 646 B). A medição vigente é a soma de `encodedBodySize` dos resources de script após navegação document da Home em produção local (`pnpm start`), excluindo WebP/WebM/MP4. Não misturar esse número com o First Load histórico do webpack. Teto amplo do Épico 5: 220 KB gzip.
- Limitação da auditoria: o agent-browser não emula zoom nativo (150%/200%) nem CPU 4×; esses cenários não foram medidos.

### Pendências humanas ainda abertas

- P-001: treze rasters oficiais recebidos em `public/media/logo/`. O Header com a versão horizontal sem slogan foi aprovado por Matheus em 2026-09-17; o Footer com slogan permanece provisório por decisão dele, sem mudança adicional nesta passagem. Ainda faltam validação responsiva completa, seleção para superfícies claras/uso compacto e validação dos vetores. Os originais continuam untracked; ver `docs/03-manual-da-marca.md`.
- P-003: razão social e CNPJ recebidos (D-041). Exibição pública no Header, Footer ou Contato continua pendente.
- P-004: WhatsApp e e-mail confirmados; endereço cadastral recebido (D-041). Não publicar automaticamente; uso na etapa legal e conforme atendimento presencial.
- P-005: destino transacional e destinatários decididos (D-030, D-031). Adapter Resend no código. Verificado: domínio `azworkcenter.com.br` **Verified** no Resend; três registros DNS exigidos adicionados; team Vercel do projeto no **Pro**; quatro variáveis de contato configuradas **somente em Preview**; envio de teste em Preview com sucesso e recebimento em `matheusqueiroz@azworkcenter.com.br`. Ainda pendentes: variáveis e teste de **Production**, rate limit no Vercel Firewall, rotação da chave, CRM. Sem registrar chave, valores DNS completos ou dados de lead. Inspeção por mensagem de `replyTo`/SPF/DKIM não está registrada como feita. Ver `docs/14-checklist-configuracao-resend.md`.
- P-006: decidido não prometer prazo numérico (D-035). Não há SLA público a redigir nesta fase.
- P-007: Vercel Web Analytics escolhido (D-039). Não ativar agora; sem eventos, tags ou consent store.
- P-008: sem banner de cookies enquanto não houver rastreadores não essenciais (D-040). Validação jurídica e textos definitivos de privacidade/cookies continuam pendentes. `privacidade@azworkcenter.com.br` ainda precisa ser criado/confirmado (D-042).
- Credenciais selecionadas de Matheus para `/sobre`.
- Fotos reais até P-009.

## Registro — Épico 6, Fatia A (fundação local do formulário)

- Data: 2026-09-15
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Escopo: `/contato` com formulário acessível, validação Zod 4 no servidor, Server Action pública e provider desabilitado. Sem Resend, sem persistência, sem analytics, sem banner, sem páginas jurídicas publicadas e sem commit dos logos.

### D-030 — Entrega transacional via Resend e Server Action

- Data: 2026-09-15
- Status: aceita
- Contexto: o Épico 4 deixou `/contato` só com WhatsApp e e-mail (D-016). P-005 pedia destino do formulário/CRM.
- Decisão: a entrega futura dos leads será por e-mail transacional via Resend, acionada por Server Action tratada como endpoint público. Sem Route Handler para esta mutação. Sem banco ou CRM no MVP.
- Alternativas: webhook de CRM; persistência imediata; Route Handler `/api/contato`.
- Consequências: a Fatia A define o contrato (`submitContactLead` + provider). A Fatia B conecta o provider Resend. Preview não deve enviar leads reais ao destinatário de produção.
- Responsável: Matheus

### D-031 — Destinatários de produção e preview

- Data: 2026-09-15
- Status: aceita
- Contexto: P-005 e a regra de preview da arquitetura técnica.
- Decisão: produção envia para `contato@azworkcenter.com.br`. Preview e testes enviam para `matheusqueiroz@azworkcenter.com.br`.
- Alternativas: caixa única; discard em preview.
- Consequências: a Fatia B deve selecionar o destinatário pelo ambiente. A Fatia A não envia e-mail e não adiciona variáveis de ambiente.
- Responsável: Matheus

### D-032 — Remetente planejado e acesso DNS

- Data: 2026-09-15
- Status: aceita com condição
- Contexto: envio autenticado exige SPF/DKIM/DMARC no domínio.
- Decisão: remetente planejado `site@azworkcenter.com.br`, sujeito à validação DNS. Matheus possui acesso ao DNS de `azworkcenter.com.br`. Agentes não alteram DNS de produção.
- Alternativas: remetente em domínio de teste do Resend; `contato@` como From.
- Consequências: a Fatia B só ativa o envio depois da validação humana do DNS. P-010 continua aberto para inventário WordPress e para qualquer mudança de DNS.
- Responsável: Matheus

### D-033 — Campos do formulário

- Data: 2026-09-15
- Status: aceita
- Contexto: o diagnóstico precisa de contexto operacional sem coleta excessiva.
- Decisão: obrigatórios — nome, empresa, e-mail, tipo de necessidade (enum dos desafios já publicados em `src/content/contact.ts`) e contexto. Opcional — telefone/WhatsApp. Sem orçamento, faturamento, arquivo, CPF, CNPJ do lead, senha, newsletter ou checkbox de marketing. Sem checkbox jurídico apontando para política inexistente.
- Alternativas: só e-mail e mensagem; checkbox de política nesta fatia.
- Consequências: a Fatia A implementa esses campos e reserva o consentimento jurídico para a etapa legal.
- Responsável: Matheus

### D-034 — WhatsApp como fallback

- Data: 2026-09-15
- Status: aceita
- Contexto: D-016 já confirmou WhatsApp e e-mail reais.
- Decisão: o formulário não substitui esses canais. WhatsApp permanece secundário/fallback, visível em `/contato` junto com o e-mail.
- Alternativas: ocultar canais depois do formulário existir.
- Consequências: estados `unavailable`, `blocked` e erro interno apontam para WhatsApp e e-mail.
- Responsável: Matheus

### D-035 — Sem prazo numérico de resposta

- Data: 2026-09-15
- Status: aceita
- Contexto: P-006 pedia um prazo prometido. Não há evidência operacional para um número público.
- Decisão: nenhuma promessa numérica de prazo de resposta no site.
- Alternativas: “até X horas úteis”; horário de atendimento.
- Consequências: copy de expectativa/diagnóstico não ganha SLA. P-006 deixa de ser um texto a inventar e permanece como ausência de promessa.
- Responsável: Matheus

### D-036 — Sem banco/CRM; retenção na caixa comercial

- Data: 2026-09-15
- Status: aceita
- Contexto: P-005 também perguntava por CRM.
- Decisão: sem banco ou CRM no MVP. Leads não convertidos ficam retidos por até seis meses na caixa comercial, salvo necessidade contratual ou jurídica.
- Alternativas: persistir no Postgres; CRM imediato.
- Consequências: a Fatia A não grava filesystem, cookie, localStorage nem banco. A Fatia B envia e-mail; a retenção vive na caixa, não no app.
- Responsável: Matheus

### D-037 — Sem newsletter ou marketing nesta fase

- Data: 2026-09-15
- Status: aceita
- Contexto: consentimento de marketing exigiria oferta, base legal e copy aprovados.
- Decisão: não coletar newsletter nem consentimento de marketing nesta fase.
- Alternativas: checkbox opcional já no MVP.
- Consequências: o formulário não tem checkbox de marketing. Qualquer texto auxiliar sobre dados é factual e não finge política publicada.
- Responsável: Matheus

### D-038 — Hospedagem inicial na Vercel

- Data: 2026-09-15
- Status: aceita
- Contexto: a arquitetura técnica já sugeria Vercel.
- Decisão: Vercel é a hospedagem inicial do site institucional.
- Alternativas: VPS próprio; outro PaaS.
- Consequências: preview/produção seguem o modelo da Vercel. Não implica ativar produtos extras (Analytics, Speed Insights) nesta fatia.
- Responsável: Matheus

### D-039 — Vercel Web Analytics posterior

- Data: 2026-09-15
- Status: aceita
- Contexto: P-007 pedia a ferramenta de analytics.
- Decisão: Vercel Web Analytics é a escolha planejada, para fase posterior. Não ativar agora.
- Alternativas: GA4; Plausible; nada.
- Consequências: sem `@vercel/analytics`, sem eventos, sem tags. P-007 não está implementado.
- Responsável: Matheus

### D-040 — Sem banner de cookies por enquanto

- Data: 2026-09-15
- Status: aceita com condição
- Contexto: P-008 e D-015. Sem rastreadores não essenciais nesta fatia.
- Decisão: não há banner de cookies enquanto não houver rastreadores não essenciais. A decisão está sujeita à validação jurídica.
- Alternativas: banner preventivo; só aviso textual.
- Consequências: Footer sem preferências de cookies. D-015 permanece. P-008 não está resolvido.
- Responsável: Matheus, com revisão jurídica

### D-041 — Dados cadastrais sem publicação automática

- Data: 2026-09-15
- Status: aceita
- Contexto: P-003 e P-004 pediam razão social, CNPJ e endereço.
- Decisão: razão social `A Z WORK CENTER ESCRITORIO VIRTUAL LTDA - ME`; CNPJ `36.987.516/0001-19`; endereço cadastral `Rua Góes Calmon, nº 118 - sala 05. Centro. Vitória da Conquista-BA. CEP: 45.000-400`. Esses dados não entram automaticamente no Header, Footer ou Contato. O uso público será decidido na etapa legal e conforme o atendimento presencial.
- Alternativas: rodapé com CNPJ e endereço já nesta fatia.
- Consequências: `src/content/company.ts` permanece sem e-mail, telefone, endereço ou CNPJ. `/contato` não exibe o endereço cadastral.
- Responsável: Matheus

### D-042 — Canal de privacidade e redação da política

- Data: 2026-09-15
- Status: aceita com condição
- Contexto: P-008 e a necessidade de um canal do titular.
- Decisão: canal recomendado `privacidade@azworkcenter.com.br`, ainda pendente de criação/confirmação. A política poderá ser redigida com base na LGPD e em orientações da ANPD, mas não será apresentada como parecer jurídico. Revisão profissional permanece recomendada antes do lançamento.
- Alternativas: usar só `contato@` como canal de titular; publicar rascunho agora.
- Consequências: sem rotas públicas de privacidade/cookies. Sem link para política inexistente no formulário. D-015 e `legal.ts` (`published: false`) seguem.
- Responsável: Matheus, com revisão profissional

### Registro de implementação — Fatia A

- `page.tsx` de `/contato` permanece Server Component (async só para `connection()` e o instante `startedAt`).
- Schema, parser hostil e limites: `src/lib/contact-fields.ts` (constantes sem Zod) e `src/lib/contact-schema.ts` (Zod 4, só servidor).
- Estado serializável da Action: `src/lib/contact-action-state.ts`.
- Função de domínio `submitContactLead` e providers: `src/lib/contact-submit.ts`.
- Server Action: `src/app/(marketing)/contato/actions.ts`, sempre com `disabledContactProvider`.
- Ilha Client: `src/app/(marketing)/contato/_components/contact-form.tsx` (`useActionState`, pending e foco do feedback).
- Na aplicação, o provider desabilitado devolve `unavailable`. `success` só existe nos testes de domínio com fake injetado.
- Sem Resend, sem env, sem `console.log` de FormData, sem persistência, sem rate limit in-memory, sem CAPTCHA, sem analytics e sem banner.
- `connection()` deixa `/contato` dinâmica de forma intencional. `startedAt` é gerado por requisição/render (`Date.now()` depois de `connection()`), não congelado entre acessos. A checagem de tempo mínimo é heurística: token ausente ou inválido não bloqueia chamada direta. Não documentar isso como defesa suficiente contra abuso.
- Com JS, os valores de nome, empresa, e-mail, telefone, necessidade e contexto permanecem no estado local da instância após `validation`, `blocked`, `unavailable` ou exceção, enquanto o formulário continua montado. Só são limpos depois de `status: "success"` (`{ ok: true }` do provider). Desmontar a ilha ou sair de `/contato` descarta o rascunho; uma nova montagem começa vazia. `ContactActionState` não ecoa PII. Sem localStorage, sessionStorage, cookie, querystring, arquivo, log ou variável mutável de módulo desses campos.
- O botão de envio permanece focável durante `pending` (`aria-busy`, `aria-disabled`, texto `Enviando…`). Clique, Enter e Space repetidos não disparam segunda Action. Isso não é idempotência de segurança (Fatia B).
- Progressive enhancement: o `<form method="post">` usa a Server Action real (`submitContactAction`), não um wrapper Client. O HTML inicial do Next 16 na ilha pode exibir o placeholder `javascript:throw` do React até a hidratação; sem JS, o POST não recolocará PII na URL nem no estado serializado. Sem hidratação, os campos também não podem ser recolocados no HTML de erro — limitação do fallback sem JS, não um transporte de PII. WhatsApp e e-mail permanecem.
- Ilha Client de `/contato`: chunk `35xbfk9jgsz7y.js` (4 645 B gzip, sem Zod). Ausente em Home, `/sobre` e 404. Não carrega mídia da Hero nem Motion.

## Registro — Épico 6, Fatia B (entrega via Resend)

- Data: 2026-09-15
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Escopo: adapter Resend, configuração tipada por ambiente, e-mail interno com `text`/`html`, idempotência e proteção operacional best-effort. Sem envio real, sem DNS, sem variáveis da Vercel, sem Analytics, sem banner, sem páginas jurídicas, sem CRM/banco e sem confirmação ao remetente do lead.

### Contrato de ambiente

- Nomes: `CONTACT_PROVIDER`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `RESEND_API_KEY`. Nenhuma usa `NEXT_PUBLIC_`.
- `CONTACT_PROVIDER` aceita só `disabled` ou `resend`. Omissão ou vazio = `disabled`.
- Desenvolvimento/local permanece `disabled` por padrão (`.env.example`).
- Quando `CONTACT_PROVIDER=resend`, destinatário, remetente e chave são obrigatórios e validados antes do envio. Configuração ausente/inválida vira `unavailable`, sem detalhe ao usuário.
- A separação Preview/Production é feita pelos escopos de variáveis da Vercel, não por endereços hardcoded. Preview sem `CONTACT_TO_EMAIL` não herda o destinatário de Production.
- Destinatários aprovados para configuração posterior: Production `contato@azworkcenter.com.br`; Preview `matheusqueiroz@azworkcenter.com.br`; remetente desejado `AZ Work Center <site@azworkcenter.com.br>`. Esses valores não entram no código.

### Provider e fronteiras

- Interface `ContactProvider.deliver(lead, { idempotencyKey })` permanece no domínio (`src/lib/contact-submit.ts`).
- `getContactProvider()` escolhe `disabled` ou o adapter Resend. O SDK `resend` só é importado dinamicamente no servidor, no momento do envio.
- A ilha Client não importa Zod, schema, submit, provider, Resend nem a chave.
- `from` = `CONTACT_FROM_EMAIL`; `to` = `CONTACT_TO_EMAIL`; `replyTo` = e-mail do lead. O lead nunca é `from`.
- Assunto interno: `Pedido de diagnóstico pelo site`. Corpo: nome, empresa, e-mail, telefone se houver, tipo de necessidade e contexto. HTML escapa conteúdo do usuário.
- Sucesso devolve identificador opaco `c_` + hash; o id bruto do Resend não vai ao Client.
- Log operacional, se houver, usa só código estável, ambiente, id opaco e categoria (`timeout` | `provider_error` | `misconfigured` | `rejected`). Sem PII, sem mensagem bruta do provider.

### Idempotência

- `attemptId` (UUID v4) é gerado no Server render, separado de `startedAt`, enviado como campo oculto e validado no servidor.
- Chave Resend: `contact-lead/<attemptId>`, via opção oficial `idempotencyKey` (header `Idempotency-Key`).
- Janela do provider: 24 horas. Não é exactly-once absoluto. Payload diferente com a mesma chave pode retornar conflito (`invalid_idempotent_request`).
- Retry após falha inequívoca: o mesmo `attemptId` pode ser reenviado; o adapter não tenta de novo na mesma invocação.
- Timeout ambíguo: a invocação atual não dispara segundo POST; o retry do usuário reutiliza o `attemptId` para o Resend deduplicar. Preferimos duplicidade evitada a um segundo envio “por garantia”. Não rotacionar em `unavailable`/timeout.
- Envios concorrentes com o mesmo id coalescem na instância e compartilham a chave.
- Depois de `{ ok: true }`, o Server Action devolve `nextAttemptId` (UUID novo, sem PII). O Client limpa o rascunho e atualiza o campo oculto uma vez por `submissionId` (não a cada render em `success`), permitindo um segundo lead na mesma montagem com chave distinta. `validation`, `blocked` e `unavailable` conservam o identificador atual.
- Sem JavaScript: o POST continua sem PII na URL. Após o round-trip, um novo render de `/contato` gera outro `attemptId` via `createContactAttemptId()`. O `nextAttemptId` no estado serve sobretudo ao caminho com JS que permanece montado; sem JS não há garantia de reaproveitar o estado Client entre renders.

### Anti-spam

Ordem antes do provider: limite bruto → schema/normalização → honeypot e tempo mínimo → frequência best-effort da instância → provider.

A frequência in-memory (mapa limitado, TTL, sem IP bruto) é insuficiente em múltiplas instâncias/serverless. Sem IP confiável, não há bucket global. Rate limit distribuído fica como configuração posterior no Vercel Firewall, se o plano e o endpoint da Server Action permitirem; não está aplicado nesta passagem.

### Falha e fallback

WhatsApp e e-mail continuam visíveis. `unavailable` preserva o rascunho com JS e não revela recusa, supressão ou rate limit do Resend. Sem confirmação automática ao lead. Sem SLA numérico.

Retenção operacional: até seis meses na caixa comercial para leads não convertidos, depois exclusão, salvo necessidade contratual ou jurídica. O app não persiste o lead.

### Dependência

- `resend@6.28.1`: SDK oficial Node para `emails.send` e idempotência. Sem React Email; o aviso interno é `text`/`html` pequenos no servidor.

### Bundle e verificação local

- Ilha Client de `/contato`: chunk `392ymqehjndt0.js` (4 527 B gzip). Fatia A media `35xbfk9jgsz7y.js` em 4 645 B gzip; variação −118 B, sem materialidade. Sem `resend`, sem Zod e sem chave no Client. Chunk ausente em Home, `/sobre` e 404.
- Produção local em `http://127.0.0.1:3028/contato` com `CONTACT_PROVIDER=disabled`: overflow ausente em 320×568, 375×812, 768×1024, 1024×768 e 1440×900; envio válido → `unavailable` com rascunho preservado, foco em `#contato-form-status` e canais WhatsApp/e-mail visíveis; sem PII na URL. Sucesso real não foi exercido (sem envio externo); coberto por testes com fake.

### Pendências externas

Ver `docs/14-checklist-configuracao-resend.md`.

**Verificado (2026-09):** domínio `azworkcenter.com.br` Verified no Resend; três registros DNS exigidos adicionados; equipe Vercel do projeto no Pro; quatro variáveis de contato só em Preview; teste Preview com sucesso e e-mail recebido em `matheusqueiroz@azworkcenter.com.br`. Sem colar chave, DNS completo ou PII do lead.

**Ainda não concluído:** variáveis e envio em Production; Firewall/rate limit distribuído; procedimento de rotação da chave; política jurídica/Analytics da Fatia C. Confirmação por mensagem de `replyTo`/autenticação no cliente de e-mail não está registrada como inspecionada.

## Registro — Evolução pós-lançamento (planejamento)

- Data: 2026-09-16
- Status: direção estratégica aprovada por Matheus e Lucas para o **planejamento**; escopo técnico, orçamento, cronograma e implementação **não aprovados**
- Fonte incorporada ao repositório: `docs/15-plano-pos-lancamento.md`
- Esta passagem é somente documental. Não implementa frentes, não instala OpenClaw/Hermes, não configura Resend/Vercel/DNS e não altera o Launch gate nem os Épicos 6–8/9

### D-043 — Plano pós-lançamento como direção de planejamento

- Data: 2026-09-16
- Status: aceita
- Contexto: ideias pós-lançamento alinhadas entre Matheus e Lucas; risco de misturar com o cronograma do site.
- Decisão: incorporar o plano em `docs/15-plano-pos-lancamento.md` e apontá-lo a partir de `docs/08-roadmap-de-implementacao.md` como fase **posterior** ao lançamento. Não autoriza código, dependências de agentes, pilotos reais nem mudança do escopo de lançamento do site.
- Alternativas: adiar qualquer registro; embutir frentes nos Épicos 6–8 (rejeitado).
- Consequências: agentes e humanos tratam o documento como planejamento, não como backlog imediato. Pendências condicionais do MVP (P-005 a P-008 etc.) permanecem abertas.
- Responsável: Matheus e Lucas

### D-044 — `estrutura` como ferramenta interna com subsistemas

- Data: 2026-09-16
- Status: aceita (direção)
- Contexto: risco de interpretar a área administrativa como produto multiempresa ou como um único agente com acesso total.
- Decisão: `estrutura.azworkcenter.com.br` é ponto de entrada interno da AZ para Marketing/Vendas, Projetos/Desenvolvimento e Manutenção/Suporte. Trabalho e contexto autorizado transitam por handoffs, APIs e eventos versionados. Memória compartilhada = conhecimento/histórico por cliente e projeto, com origem, versão e permissões — não chat global.
- Alternativas: SaaS administrativo vendável; monolito com um agente global (rejeitados como direção).
- Consequências: hospedagem Vercel × VPS do `estrutura`, banco e workers ficam para decisão técnica futura; a hospedagem do site institucional na Vercel (D-038) não muda.
- Responsável: Matheus e Lucas

### D-045 — Oferta futura = método/serviço; visão restrita de resultados

- Data: 2026-09-16
- Status: aceita (direção)
- Contexto: distinguir o que a AZ pode comercializar do que permanece operação interna.
- Decisão: a oferta futura é o método/serviço (diagnóstico, planejamento, implementação e evolução). O cliente poderá, eventualmente, visualizar resultados e marcos em interface restrita, sem controlar CRM interno, agentes, filas ou a esteira. Harness de projetos exige aprovação humana para arquitetura, mudança de escopo, dados reais e deploy. Stack preferencial provisória React/Next.js, TypeScript, Node.js e Tailwind, a confirmar na auditoria do portfólio; repositórios anteriores só com leitura autorizada e curadoria humana.
- Alternativas: vender a plataforma de controle; liberar autonomia ampla de agentes no MVP pós-lançamento (rejeitadas como direção).
- Consequências: chatbot/funil/pilotos (AZ Work Center, Óticas Queiroz, AZ News) permanecem frentes futuras com autorização e dados separados; métricas de sucesso são conversão, tempo, retrabalho, qualidade, margem e custo — não volume de mensagens/código.
- Responsável: Matheus e Lucas

### D-046 — OpenClaw e Hermes Agent como candidatos

- Data: 2026-09-16
- Status: aceita (direção)
- Contexto: ferramentas externas aparecem no plano de pesquisa de agentes.
- Decisão: OpenClaw e Hermes Agent são candidatos a avaliação em experimentos internos futuros. Não são dependências deste repositório, não estão escolhidos e não substituem a arquitetura de dados/eventos.
- Alternativas: adotar já uma das ferramentas; proibir qualquer menção no planejamento.
- Consequências: nenhum `package.json` nem integração nesta passagem; comparação fica para piloto pós-lançamento com critérios explícitos.
- Responsável: Matheus e Lucas

### D-047 — Fundadores na página Sobre

- Data: 2026-09-17
- Status: aceita
- Contexto: a Home ficou mais focada depois da Hero e da assinatura de marca; a apresentação dos fundadores competia com a narrativa comercial.
- Decisão: retirar a seção `#equipe` da Home e reunir Matheus e Lucas em `/sobre#fundadores`, aproveitando os perfis já publicados sem repetição na mesma página.
- Consequências: a Home mantém a menção textual à condução direta no bloco de confiança. Não publicar fotografia provisória; os retratos reais continuam em P-009.
- Responsável: Matheus

### D-048 — ProblemSection nativa e microinterações do Header

- Data: 2026-09-17
- Status: aceita
- Contexto: a lista de `#problemas` estava sempre expandida; o Header sticky precisava de feedback hover/focus sem virar Client, sem esconder a barra e sem copiar chrome de referências.
- Decisão: `ProblemSection` usa `<details>`/`<summary>` no Server Component, com o primeiro item aberto e o conteúdo aprovado de `homeProblems` no HTML inicial. No desktop, o conjunto da `DesktopNav` ganha moldura discreta; os links passam à cor AZ com linha inferior crescente no hover fino e no `focus-visible`; o CTA “Solicitar diagnóstico” recebe preenchimento vermelho gradual por pseudo-elemento. Tudo CSS-only, com `prefers-reduced-motion`. Sem alterar Hero, menu mobile, logo oficial ou o comportamento sticky.
- Alternativas: Accordion Radix (já usado no FAQ); Header Client com Motion; barra flutuante com blur.
- Consequências: a seção permanece compreensível sem JavaScript. Hover não é o único acesso. D-018 e D-047 permanecem. Não reabre decisões da Hero, da marca ou da arquitetura.
- Responsável: implementação nesta passagem

### D-049 — Header flutuante e accordion exclusivo nativo

- Data: 2026-09-17
- Status: aceita
- Contexto: o Header sticky ainda lia como barra sólida; a `ProblemSection` abria vários itens ao mesmo tempo e o título dentro de `summary` não era conteúdo de phrasing válido.
- Decisão: o `<header>` permanece sticky e transparente, sem borda inferior nem sombra. Logo, navegação e CTA “Solicitar diagnóstico” ficam na mesma moldura interna, com tinta escura sutil, `backdrop-filter` moderado e borda de baixa opacidade. As microinterações CSS atuais permanecem. A `ProblemSection` usa o mesmo `name="problemas-home"` em todos os `<details>`: o navegador mantém no máximo um item aberto, o primeiro começa aberto e o usuário pode fechar o item atual. Os títulos usam `role="heading"` e `aria-level="3"` dentro de `summary`. Sem ilha Client, listeners ou Motion novos. Sem alterar Hero, logo oficial, menu mobile ou D-018.
- Alternativas: Accordion Radix exclusivo; Header Client com scroll; glassmorphism dominante.
- Consequências: D-018, D-047 e D-048 permanecem. O blur sai em `prefers-reduced-motion`, com fundo mais opaco para leitura. Não reabre decisões da Hero, da marca ou da arquitetura.
- Responsável: implementação nesta passagem

### D-050 — Header overlay na Home

- Data: 2026-09-18
- Status: aceita
- Contexto: o Header sticky ocupava fluxo e deixava uma faixa clara acima da Hero; a mídia não começava no topo da viewport.
- Decisão: a Home marca `main` com `data-header-overlay`. O Header Server permanece no layout de marketing e, só nesse caso, passa a `position: fixed` por CSS estrutural (`body:has([data-header-overlay])`). A Hero começa no topo, atrás da moldura translúcida, sem alterar object-position, mídias ou os cálculos originais de min-height. Páginas internas (`/sobre`, `/solucoes/[slug]`, `/como-trabalhamos`, `/contato`) não usam o atributo e conservam o Header sticky no fluxo. O índice `/solucoes` também marca `main` com `data-header-overlay`: o Header fica fixo e transparente, com a mesma moldura flutuante da Home, sem faixa de tinta sólida. Sem ilha Client, pathname por texto, listener de scroll ou Motion.
- Alternativas: Header Client com `usePathname`; dois layouts por route group; overlay em todas as rotas com spacer.
- Consequências: D-018, D-048 e D-049 permanecem. Âncoras continuam com `scroll-padding-top`. Não reabre decisões da Hero, da marca ou da arquitetura.
- Responsável: implementação nesta passagem

### D-051 — ProblemSection sem numeração visível

- Data: 2026-09-22
- Status: aceita
- Contexto: a lista de `#problemas` ainda exibia índices `01`–`05` ao lado dos títulos. A remoção foi decisão visual do responsável, não regressão de conteúdo.
- Decisão: a `ProblemSection` permanece sem numeração visível e sem `[data-problem-index]`. Os cinco summaries, títulos, descrições, o primeiro item aberto e o accordion exclusivo nativo (`name="problemas-home"`) continuam. Não substituir os números por outro marcador.
- Alternativas: manter `01`–`05`; trocar por ícones ou bullets.
- Consequências: D-048 e D-049 permanecem no disclosure nativo. Hero, Header, ServicesSection e ProcessSection não mudam.
- Responsável: Matheus

### Registro — Atuação (CTAs, estado ativo e diagramas)

- Data: 2026-09-18
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Escopo: refino da `ServicesSection` sem redesenho. Hero e Header permanecem. Sem nova ilha Client.
- CTAs das quatro ofertas passam de `TextLink` sublinhado para um controle editorial compacto (`data-service-cta`): borda fina, `min-h-touch`, radius `xs`, seta SVG própria e preenchimento vermelho gradual no hover/focus. Os hrefs e os nomes acessíveis não mudam.
- O observer já usado pelo Service Story marca `data-service-story-active` na lista. Filete vermelho e título acompanham o serviço em leitura no desktop, inclusive com `prefers-reduced-motion` (sem transições decorativas e sem importar Motion). Mobile não observa a lista. Os índices 01–04 saíram da lista.
- Os diagramas passam a miniaturas de interface/fluxo (shell, pipeline, roadmap e painel de canais). O fallback Server reusa o diagrama de Sistemas; o painel Motion continua com crossfade `opacity`/`y`. Sem imagens de banco, 3D ou bibliotecas novas.
- No mobile (`<1024px`), cada oferta vira `details` nativo com `name="solucoes-home"`: um aberto por vez, o primeiro inicia aberto e o atual pode ser fechado. Uma única árvore Server; no desktop o disclosure não opera e a lista/diagrama sticky permanecem. Sem nova ilha Client.

### Registro — Atuação (copy unificada, nomes e ilustrações)

- Data: 2026-09-19
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Escopo: refino da `ServicesSection` sem redesenho das duas colunas. Hero, Header, ProblemSection e ProcessSection permanecem. Sem nova ilha Client e sem dependências novas.
- Um parágrafo de ligação entra após o H2. Cada serviço passa a um parágrafo único, label “Frentes de entrega”, marcadores quadrados e CTA visual uniforme “Conhecer solução”, com nome acessível específico. Slugs e hrefs não mudam.
- Títulos visíveis: “Produtos digitais” e “Web e vendas digitais”. Metadados SEO das páginas internas permanecem. Sem redirects.
- O filete ativo cobre só título e parágrafo. As ilustrações viram interfaces abstratas de produto, com animação pontual de 650 ms na ativação e estado final estático em reduced motion.

### Registro — Como trabalhamos (esteira de quatro movimentos)

- Data: 2026-09-21
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Escopo: somente a `ProcessSection` da Home. Hero, Header, ProblemSection, ServicesSection, formulário, Footer e páginas internas permanecem. Sem nova ilha Client e sem dependências novas.
- A seção deixa a tabela com divisórias longas e vira esteira visual Entender → Definir → Construir → Evoluir. Desktop horizontal; abaixo de 1024 px, a mesma árvore vira narrativa vertical. Sem carousel, flip card ou conteúdo escondido no hover.
- Copy: subtítulo positivo sobre adaptação ao contexto; cada etapa ganha descrição curta e resultado específico. O rótulo visual “Resultado” não se repete; o prefixo fica só em `sr-only`. CTA editorial “Conhecer nosso método” → `/como-trabalhamos`, no mesmo padrão visual dos CTAs da Atuação.
- Ilustrações: o PNG oficial (`public/media/process/process-narrative.png`) entra via `next/image` no desktop e como recorte CSS do mesmo arquivo no mobile. Sem SVG de cenas e sem reinterpretação da arte.
- Motion: View Timeline nomeada `--process-progress` (`contain 42%` → `exit 52%`). Trilho e nós vermelhos revelam-se juntos por um único recorte horizontal; números e títulos só ficam vermelhos depois do nó. Reduced motion e `scripting: none` mantêm o estado final/estático, sem importar Motion.
- Desktop: uma narrativa SVG panorâmica Server, com quatro cenas alinhadas aos nós. Mobile: marcas simplificadas por etapa, sem reduzir a arte desktop. Padding-top da seção desce um nível (`section-space-compact`) para enxugar o vazio após a Atuação, sem mudar a ServicesSection.

### Registro — Divulgação progressiva das quatro frentes

- Data: 2026-09-28
- Status: histórico. A frase sobre manter o metadado SEO interno como “Produtos digitais e MVPs” foi substituída pelo registro “Atuação concisa e nomenclatura de SaaS”. O restante deste registro continua válido.
- Decisão: Home, índice de soluções e páginas internas deixam de compartilhar um único parágrafo. `preview.homeSummary` alimenta a Atuação da Home e os blocos de soluções relacionadas. `preview.indexLead` e `preview.indexDetail` alimentam `#ofertas` em `/solucoes`. As páginas internas seguem com o conteúdo detalhado já aprovado.
- SaaS entra no título da terceira frente, “Produtos digitais e SaaS”. Continuam quatro frentes. A rota permanece `/solucoes/produtos-digitais-mvp`. Não há `/saas`.
- Sistemas sob medida organizam a operação interna. Produtos digitais e SaaS são produto, plataforma ou serviço para usuários e clientes.
- Consequências: breadcrumb, soluções relacionadas e o eyebrow da página de produtos passam a usar o título novo. A orientação de não alterar o metadado SEO interno, que nesta passagem ainda dizia “Produtos digitais e MVPs”, está superada. O título vigente é “Produtos digitais e SaaS”, conforme o registro seguinte. Hero, Header, Footer e a composição visual de `#ofertas` permanecem.

### Registro — Atuação concisa e nomenclatura de SaaS

- Data: 2026-09-28
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Decisão: a Home deixa de mostrar o rótulo “Frentes de entrega” e as listas de capacidades. Cada serviço fica com título, `homeSummary` e CTA “Conhecer solução”, com nome acessível específico. As capacidades permanecem em `#ofertas`. No desktop, a faixa de leitura fica em torno de 58% da viewport para a quarta ilustração ativar durante a leitura do último serviço, e o respiro final da lista fica curto (`clamp(3.5rem, 10vh, 6.5rem)`, ou `8rem` em desktops largos e baixos) para o painel soltar sem uma faixa preta vazia. Este registro substitui a orientação anterior de manter o SEO interno como “Produtos digitais e MVPs”.
- O título da seção passa a “Quatro frentes, um mesmo ponto de partida”.
- O metadata da rota `/solucoes/produtos-digitais-mvp` passa a “Produtos digitais e SaaS”. A rota não muda e não há redirect.

### Registro — Fechamento único de `/solucoes`

- Data: 2026-09-28
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Decisão: as duas seções finais do índice deixam de existir separadas. “Quando as ofertas trabalham juntas” e a faixa vermelha “Qual processo está limitando o crescimento da sua empresa hoje?” viram uma única seção `#fechamento`. O motivo é evitar dois encerramentos consecutivos e colocar o argumento ao lado da conversão.
- Estrutura: superfície escura em largura total. Eyebrow “SOLUÇÕES CONECTADAS”, H2 “A solução começa pelo problema, não pelo pacote.” e o parágrafo de diagnóstico ficam à esquerda. O módulo `brand` à direita traz “PRÓXIMO PASSO”, o H3 “Vamos organizar o próximo passo.”, “Conte qual processo, produto ou canal precisa evoluir.” e o link “Solicitar diagnóstico” para `/contato`.
- Responsivo: container query em 58rem. Acima disso, colunas 7 e 5. Abaixo, uma coluna, com o argumento antes do módulo. A altura vem do conteúdo e do espaçamento padrão da seção, sem `min-height: 100vh` e sem faixa vermelha de viewport.
- Sem imagem e sem animação própria. O conteúdo e o CTA permanecem no HTML. A superfície escura descrita acima foi substituída pelo registro seguinte.

### Registro — Fechamento de `/solucoes` em papel

- Data: 2026-09-28
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Decisão: a consolidação em uma única seção `#fechamento` permanece. A primeira versão usava superfície escura, quase igual à do Footer, e a linha superior do rodapé não separava as duas massas. Argumento, CTA e navegação institucional pareciam o mesmo rodapé.
- Superfície: `#fechamento` passa a usar o papel de `#ofertas`. O módulo vermelho continua interno, na superfície `brand`. Não há faixa vermelha em largura total.
- Divisor: o último item de `#ofertas` mantém o filete da lista. O fechamento abre com uma linha no token de borda, alinhada ao container, para marcar a passagem entre as duas áreas claras.
- Footer: permanece escuro, com a estrutura e a borda atuais. A separação principal é papel claro contra o rodapé escuro.
- Ritmo: espaçamento compacto da seção, título no token de seção (`h2`), abaixo do display da Hero, e H3 no módulo. Sem imagem e sem animação própria. O módulo `brand` e o divisor próprio do fechamento foram substituídos pelo registro seguinte.

### Registro — Miniformulário de diagnóstico em `/solucoes`

- Data: 2026-09-28
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Decisão: `#fechamento` continua em papel claro, numa única seção. O módulo vermelho saiu porque dominava o H2 e parecia um card. No lugar, o argumento fica à esquerda e um miniformulário sem caixa fica à direita.
- Campos: nome, e-mail e contexto livre. Não há empresa, telefone, orçamento, prazo nem escolha de frente. O visitante descreve o cenário sem precisar saber a solução.
- Envio: a mesma Server Action e o mesmo `submitContactLead` de `/contato`. A origem `solucoes` escolhe um schema só com os três campos. Empresa e tipo não são preenchidos com texto inventado. Honeypot, tempo mínimo, attemptId e rate limit continuam. Sem JavaScript, a página estática envia o formulário e o servidor cria o attemptId quando ele vem vazio. Com JavaScript, o cliente gera esses tokens depois da hidratação.
- Estados: botão “Enviar contexto”, pending “Enviando...”, sucesso “Contexto enviado.” e erro “Não foi possível enviar agora. Tente novamente em instantes.” O sucesso limpa os campos. Erro recuperável conserva o que foi digitado. Não há redirect.
- Privacidade e analytics: o aviso factual de `/contato` é reutilizado. Não há checkbox novo, não há política publicada e não há evento com nome, e-mail ou mensagem. O e-mail interno omite empresa e tipo e inclui a origem `/solucoes`.
- Divisor: o filete do último item de `#ofertas` permanece. O filete extra de `#fechamento` foi removido. O Footer escuro continua separado pela mudança de superfície.
- A seleção do schema pelo campo `source` e o aviso de uso dos dados neste formulário foram substituídos pelo registro seguinte.

### Registro — Diagnóstico curto com origem no servidor

- Data: 2026-09-28
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Decisão: Home, `/solucoes` e `/contato` continuam com três funções. A Home permanece contato geral. `/contato` permanece a qualificação completa. `/solucoes` permanece o diagnóstico inicial, com nome, e-mail e contexto.
- Schema: `submitContactAction` sempre usa o parser completo. `submitSolutionsBriefAction` sempre usa o parser curto e grava a origem `solucoes` no servidor. As duas chamam `submitContactLead`. Um campo oculto, uma query string ou o Referer não escolhem o parser nem a origem do e-mail.
- Formulário: o aviso de uso dos dados saiu só deste miniformulário. Não há link de privacidade em `#fechamento`. Política de privacidade, cookies e termos continuam no Footer. Nome e e-mail ficam lado a lado a partir de 26rem de largura do próprio formulário. Abaixo disso, inclusive na coluna de 1024 px, empilham. O botão usa outro limite, 22rem: largura do conteúdo acima dele, para a coluna de 1024 px não esticar o botão, e largura total abaixo, no mobile. O textarea segue as três linhas do formulário compacto da Home.
- Analytics: nenhum provider novo. A origem confiável fica no lead e no e-mail. A mensuração agregada continua pendente.
- Páginas internas: seguem sem formulário, com os CTAs atuais.

### Registro — Página piloto de Sistemas sob medida

- Data: 2026-09-29
- Status: implementação técnica na branch `feat/forms-analytics-privacy`, sem commit nesta passagem
- Decisão: `/solucoes/sistemas-sob-medida` passa a ser a página piloto da nova profundidade das páginas internas. As outras três frentes, a Home e o índice `/solucoes` permanecem como estão.
- Prova: o ERP das Óticas Queiroz aparece só como contexto nessa página. O case explica o mapeamento da operação, o pedido como núcleo da jornada e o atendimento por WhatsApp conectado ao ERP. Datas de desenvolvimento e produção e o nome do banco ficam fora da página; boleto aparece apenas como integração com o serviço financeiro utilizado pela empresa. Não há métrica quantitativa, depoimento, relação familiar, link de repositório nem afirmação de que o atendimento por WhatsApp é IA.
- Rotas futuras: a página canônica do case será `/projetos/oticas-queiroz`. O índice `/projetos` será uma rodada própria. “Projetos” não entra na navegação principal até existir um conjunto mínimo de cases publicados.
- Mídia: quatro ilustrações autorais em `public/media/solutions/sistemas-sob-medida/` (`system-orchestration-hero.png`, `fragmented-to-connected-editorial-v2.png`, `operational-shared-core-v3.png` e `continuous-product-cycle.png`). A transformação usa uma composição isométrica editorial de fragmentos, núcleo e módulos organizados. O método usa um anel gráfico sem texto rasterizado; o centro e os quatro momentos permanecem em HTML. No case, a síntese visual é deliberadamente mais simples: uma única câmara central distribui a base do ERP por três saídas, correspondentes a administração, equipe e clientes. Não há entradas, rede de linhas nem texto rasterizado; “ERP Óticas Queiroz” permanece em HTML sobre o núcleo.
- Prints do case: `erp-dashboard-sanitized.png` e `erp-order-detail-sanitized.png` usam versões com os dados sensíveis ocultos. Os novos nomes evitam que o cache de otimização reutilize os prints anteriores. `whatsapp-order-status.jpeg` permanece como demonstração do fluxo e não expõe identificação do cliente. Nenhum desses assets entra em metadata, Open Graph ou JSON-LD.
- Revisão estrutural: a página saiu de uma sequência de seções independentes (sinais, prática, capacidades, case, processo, tecnologia, FAQ, relacionadas e CTA) para cinco macroblocos: Hero, transformação da operação, projeto Óticas Queiroz, método e fechamento. No desktop, a Hero ocupa no mínimo `100svh`; a síntese “Processos dispersos → Operação centralizada → Decisões com contexto” sai da coluna esquerda e passa para baixo da arte. Pulsos CSS, sem nova ilha Client, destacam entradas em ordem irregular, núcleo e três saídas em sequência; `prefers-reduced-motion` mantém uma leitura estática. No case, os três prints ancoram capítulos editoriais numerados: entendimento da rotina, pedido como eixo e atendimento conectado. Dashboard e pedido usam a mesma janela de produto, com barra escura, domínio e imagem integral, sem recorte do conteúdo. O fluxo operacional passa a acompanhar o dashboard. As três primeiras etapas do WhatsApp usam setas verticais e a última aponta para o print. A síntese de acesso reduz a peça industrial ao núcleo do ERP e três saídas; os perfis são relacionados por alinhamento e espaço, sem conectores, pontos ou divisórias. Pagamento e suporte viram duas notas discretas sob uma única linha de separação. O link do sistema autenticado permanece como prova de que a solução está em operação. O método deixa a matriz numerada: título e copy ficam ao lado do anel contínuo, “Produto em uso” ocupa o centro em HTML e os quatro momentos aparecem como notas editoriais sem numeração. Uma faixa escura apresenta o critério de arquitetura e escolha das tecnologias sem listar a stack do projeto. FAQ, próximo passo e dois links relacionados, lado a lado e sem setas, ficam no fechamento. A superfície escura da Hero continua atrás do Header fixo, só nesta rota. Os três prints ficam em `narrative.proof.captures`, com `kind`, `alt` e legenda, para a troca futura não refazer a composição.

### Pendências pós-lançamento (abertas — não resolvidas)

Não confundir com bloqueadores do lançamento do site. Detalhamento em `docs/15-plano-pos-lancamento.md`.

- P-021: definir ICP inicial (segmentos, porte, região, decisor, dores).
- P-022: decidir CRM pronto × módulo interno e ponto de integração com `estrutura`.
- P-023: regras de preço/prazo/capacidade e o que o chatbot pode dizer sem revisão humana.
- P-024: canais de captação autorizados, permissões Meta, opt-out e base legal.
- P-025: políticas de privacidade, retenção e uso de IA antes de chatbot/funil públicos.
- P-026: orçamento mensal máximo de IA, mensageria e infraestrutura; critérios de sucesso e de parada por piloto.
- P-027: inventário e autorização de repositórios anteriores; curadoria de padrões; stack preferencial confirmada.
- P-028: aprovações humanas obrigatórias (arquitetura, escopo, PR, dados, deploy) e isolamento por cliente.
- P-029: escopo, aprovadores, dados e retenção dos pilotos Óticas Queiroz e AZ News.
- P-030: contratos de handoff Vendas→Projetos e Projetos→Suporte; versionamento da memória compartilhada.
- P-031: avaliar OpenClaw, Hermes Agent ou outra ferramenta (nenhuma escolhida).
- P-032: o que o cliente visualiza na visão de resultados; precificação do método/serviço (sem vender a plataforma interna).

### D-052 — Formas de trabalhar unificadas em `#capacidades`

- Data: 2026-09-23
- Status: aceita pela solicitação explícita mais recente
- Contexto: a Home separava formatos de entrega e princípios de confiança em dois H2. A `ProcessSection` já explica o fluxo Entender → Definir → Construir → Evoluir; a parceria comercial precisava de uma leitura própria.
- Decisão: manter `EngagementSection` em `#capacidades`, sem alterar `homeSectionIds`. A seção tem um único H2 e, nesta ordem, diagnóstico inicial, quatro formatos em lista editorial e uma faixa “Em qualquer formato” com o parágrafo de compromisso e o CTA “Começar pelo diagnóstico” para `/contato`. `TrustSection` e `homeTrust` saem da Home. Não há segundo H2 de confiança, diagrama, fork ou grade de princípios.
- Alternativas: conservar as duas seções; transformar formatos em abas ou accordion.
- Consequências: a Home fica com seis H2. A menção à condução direta permanece no parágrafo da faixa “Em qualquer formato” (D-047). Os textos “Atuação regional, estrutura expansível”, “Construção, suporte e evolução”, o H2 “Clareza do diagnóstico à evolução.” e o eyebrow “Confiança” saem da Home. O argumento regional não foi para Sobre nesta passagem e pode ser reavaliado na revisão dessa página. O fechamento é uma faixa compacta, na largura da lista, com a mesma superfície sutil do diagnóstico e o CTA dentro dela: à direita a partir de 1024 px e abaixo do texto nos viewports menores. Um filete de 2 px em `var(--primary)` fica no lado direito da faixa, com os mesmos recuos do filete esquerdo do diagnóstico.
- Responsável: implementação nesta passagem

### D-053 — Formulário compacto no fechamento da Home

- Data: 2026-09-24
- Status: aceita pela solicitação explícita mais recente
- Contexto: o fechamento `#diagnostico` era um botão isolado para `/contato`. O envio já existia na página de contato, com a mesma Server Action, validação e proteção contra duplicidade.
- Decisão: a `FinalCtaSection` permanece Server Component. A seção inteira usa a superfície `brand`, até a borda da viewport, sem card, raio ou metade preta. O conteúdo fica no container padrão (`--container-max` e `--layout-gutter`): a copy começa no limite esquerdo e o formulário termina no limite direito. A partir de 1024 px as colunas dividem o container; abaixo disso empilham. O lado esquerdo mostra só a linha, o título e o parágrafo. À direita, no estado inicial, só campos e o botão. No modo compacto, “Tipo de necessidade” usa Select do Radix e envia um único `need`; `/contato` continua com o `<select>` nativo. O formulário compartilhado em `src/components/contact/contact-form.tsx` tem dois modos. `full` continua em `/contato`, com telefone opcional, caixas atuais e tokens gerados no servidor. `compact` na Home mostra nome, e-mail, empresa, tipo de necessidade e contexto em linhas pares no desktop, com controles de linha e sem telefone. Os tokens do modo compacto nascem em `useEffect` depois da hidratação, para `/` permanecer estática. Sem JavaScript, o formulário compacto fica oculto e um link abre `/contato`. Não há segunda Server Action, novo endpoint nem animação além da `CtaLine`.
- Alternativas: duplicar o formulário na Home; gerar `startedAt` e `attemptId` no render do servidor da Home; tornar `/` dinâmica com `connection()`.
- Consequências: D-033 e D-034 permanecem. O botão isolado “Solicitar diagnóstico” sai só dessa seção. Hero, Header e as demais seções não mudam. `/contato` continua dinâmica.
- Responsável: implementação nesta passagem

### D-054 — Eyebrow da Hero como disponibilidade

- Data: 2026-09-25
- Status: aceita pela solicitação explícita mais recente
- Contexto: a eyebrow da Hero anunciava “Tecnologia aplicada a negócios • Vitória da Conquista, BA”. A localização deixa de aparecer nesse ponto.
- Decisão: a copy passa a ser “Disponíveis para novos projetos”, vinda de `homeHero.eyebrow`, em caixa alta só por CSS. Um círculo de 8 px em `--success` precede o texto; um anel pulsa em CSS (2,2 s, `--ease-standard`, só `transform` e `opacity`). A duração fica na variável local `--hero-availability-pulse`, sem alterar os tokens globais de motion. `HeroSection` continua Server Component. A Home permanece estática. Com `prefers-reduced-motion: reduce`, a pulsação some (`animation-name: none`, `transform: none`) e o círculo com o texto permanecem.
- Alternativas: manter a localização na eyebrow; usar o vermelho primary no indicador; animar com Motion ou JavaScript.
- Consequências: H1, subtítulo, CTAs, mídia, Header e as demais seções não mudam. “Vitória da Conquista” continua em outras páginas e no FAQ. O indicador é decorativo (`aria-hidden`).
- Responsável: implementação nesta passagem

### D-055 — Abertura de Automação e IA como transformação visual

- Data: 2026-12-17
- Status: aceita pela solicitação explícita mais recente
- Contexto: a abertura de `/solucoes/automacao-inteligencia-artificial` tinha uma faixa clara acima da Hero, copy longa, nenhum CTA e uma grande área vazia. O início também não demonstrava a diferença entre automatizar o previsível e devolver exceções para uma pessoa.
- Decisão: Header e Hero compartilham a superfície escura. A copy passa a ser “Automatize rotinas repetitivas. Ganhe tempo para atender e decidir.”, seguida de um parágrafo curto, CTA de diagnóstico e âncora para o fluxo. O lado direito usa uma ilustração 3D exclusiva desta página: poucos fragmentos dispersos convergem para um núcleo e saem como uma única forma organizada. Não há palavras, cartões, rótulos, setas ou sequência escrita dentro da mídia. Três pulsos vermelhos discretos reforçam entrada, transformação e saída. A animação é explicativa, predeterminada, restrita a `transform` e `opacity` e não cria Client Component nem dependência. Em `prefers-reduced-motion: reduce`, a arte permanece estática.
- Alternativas: reaproveitar a arte do índice de Soluções; representar cada entrada e saída por caixas nomeadas; diagrama de linhas finas; vídeo; animação com Motion; manter a abertura sem mídia.
- Consequências: a coluna visual fica mais estreita e a coluna editorial recupera largura, reduzindo a altura do H1. A Hero ocupa a viewport no desktop e recebe uma composição compacta específica abaixo de 800 px de altura para manter os CTAs na primeira dobra. Tablet e mobile empilham copy e arte. As demais seções permanecem provisórias até suas revisões individuais.
- Responsável: implementação nesta passagem

### D-056 — Validação humana como checkpoint editorial

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente
- Contexto: a seção “O fluxo só fecha com validação humana” repetia a sequência numerada de quatro passos já usada em outras partes do site. A copy era abstrata e não preparava o exemplo real do robô de demandas jurídicas.
- Decisão: retirar os números e seguir a estratégia editorial já aprovada na página de Sistemas sob medida. No desktop, a ilustração 3D realista ocupa a coluna esquerda e título e argumento ficam empilhados à direita; no mobile, o texto volta a vir antes da arte. A manga foi prolongada dentro do próprio asset até sair pela borda superior. Uma máscara curta, restrita à faixa direita da arte, dissolve apenas a extremidade do tecido e evita o corte rígido sem clarear a mão nem os demais objetos. Três conceitos curtos em HTML fecham o bloco. “Uma pessoa valida” recebe um ícone vetorial de clique em vermelho, maior e sem contorno, que cria uma analogia com o controle físico da imagem sem adicionar outra mídia. O painel escuro e a nota de aplicação real saem. O robô de demandas jurídicas fica reservado para um bloco próprio. A seção não recebe animação, pois a Hero já concentra o movimento dominante e um segundo loop prejudicaria a hierarquia.
- Alternativas: manter a régua 01–04; manter o checkpoint como painel escuro; criar outro diagrama 3D; antecipar o case completo; animar a passagem entre as etapas.
- Consequências: a mensagem essencial permanece em HTML, a imagem é decorativa e a composição empilha em mobile. O case poderá aprofundar o projeto adiante sem repetir a explicação conceitual da fronteira entre IA e decisão humana. O asset `human-validation-control-v2.png` tem fundo transparente, 1448 × 1086 px e permanece lazy por estar abaixo da primeira dobra. A versão anterior foi preservada no repositório para comparação e possível reversão.
- Responsável: implementação nesta passagem

### D-057 — Aderência da automação como filtro de decisão

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente
- Contexto: “Quando a rotina pede automação — e quando não” repetia o mesmo `EditorialList` usado em resultados, capacidades e exemplos. A seção tinha pouca hierarquia, não ajudava o visitante a reconhecer uma oportunidade real e usava uma formulação genérica com travessão.
- Decisão: substituir a lista por uma composição editorial assimétrica. A área principal apresenta quatro sinais observáveis de uma rotina pronta para automação. Uma faixa lateral explicita a fronteira humana em três situações: risco ou consequência, informação incompleta e exceção fora da regra. O vermelho marca essa passagem de responsabilidade. A copy usa frases diretas, sem sequência numerada, e serve tanto a empresas quanto a profissionais que trabalham sozinhos.
- Alternativas: manter a lista de sintomas; criar cards de “automatizar” e “não automatizar”; usar outro diagrama; animar a mudança entre fluxo automático e revisão humana.
- Consequências: a seção deixa de parecer uma tabela e passa a orientar uma decisão. A Hero continua sendo o único momento animado dominante; esta composição permanece estática. O conteúdo essencial está em HTML, o layout empilha no mobile e a faixa lateral conserva sua função sem depender da cor.
- Responsável: implementação nesta passagem

### D-058 — Aderência da automação como pausa tipográfica

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente; substitui a composição visual da D-057
- Contexto: a grade de quatro sinais e a faixa “A fronteira” continuavam espalhando informação, repetindo limites já explicados e acumulando filetes. O fundo vermelho escuro competia com a hierarquia da página.
- Decisão: preservar a introdução em duas colunas e substituir toda a parte inferior por uma única mensagem tipográfica: “Quando a regra é clara, o fluxo segue. Quando o caso muda, alguém assume.” Abaixo dela ficam apenas três condições curtas, sem cards ou divisórias, e uma nota final informa que risco, exceção ou falta de informação tiram o caso do automático. O vermelho aparece somente na passagem para a responsabilidade humana e em um pequeno marcador.
- Alternativas: refinar a grade existente; manter a faixa vermelha com menos conteúdo; criar outro diagrama; antecipar o case do robô de demandas.
- Consequências: a seção ganha espaço negativo, reduz a carga cognitiva e deixa de competir com a ilustração da seção anterior. O conteúdo permanece em HTML, sem animação, e empilha naturalmente no mobile.
- Responsável: implementação nesta passagem

### D-059 — Instrumento visual para regra e contexto

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente; refina a D-058
- Contexto: a primeira simplificação retirou a bagunça, mas deixou a metade direita sem função e criou espaço negativo excessivo. A seção parecia apenas um cartaz tipográfico.
- Decisão: manter a introdução aprovada e reduzir a escala da mensagem principal. A parte inferior passa a usar duas áreas: copy e critérios à esquerda; à direita, um instrumento vetorial próprio representa a passagem de regra para contexto por meio de dois anéis, um ponteiro e um núcleo vermelho. O gráfico é decorativo, estático e não substitui o texto em HTML. Não há cards, tabela, faixa vermelha ou múltiplos conectores.
- Alternativas: retornar à grade; ampliar apenas a tipografia; usar outra imagem 3D; animar o instrumento.
- Consequências: a seção ocupa melhor a largura, preserva um foco visual e mantém a Hero como único momento de movimento dominante. No mobile, copy e instrumento empilham sem alterar a ordem de leitura essencial.
- Responsável: implementação nesta passagem

### D-060 — Instrumento em movimento e faixa de decisão

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente; refina a D-059
- Contexto: o princípio tipográfico ainda alongava a seção, o instrumento ficava em posição secundária e os critérios finais pareciam dois trechos soltos, sem relação clara com a decisão representada pelo ponteiro.
- Decisão: no desktop, o instrumento passa para a esquerda e a mensagem, em escala menor, para a direita. O ponteiro percorre brevemente os polos “Regra” e “Contexto” enquanto a seção entra na viewport e se estabiliza no centro. A lista e a nota isoladas dão lugar a uma única faixa editorial clara, dividida em “O fluxo pode seguir sozinho quando” e “Uma pessoa assume quando”.
- Alternativas: manter o instrumento estático; criar um loop contínuo; conservar os critérios abaixo da mensagem; transformar a faixa em dois cards.
- Consequências: a seção fica mais curta, o instrumento ganha função explicativa e o fechamento passa a conectar a regra à revisão humana. A animação usa somente `transform`, não repete em loop, não cria Client Component e deixa o ponteiro estático com `prefers-reduced-motion: reduce`.
- Responsável: implementação nesta passagem

### D-061 — Motion isolado para o instrumento de decisão

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente; substitui apenas o mecanismo de animação da D-060
- Contexto: a primeira implementação dependia de scroll-driven animations em CSS. Em navegadores sem suporte efetivo a `animation-timeline: view()`, o ponteiro permanecia estático e a intenção não ficava perceptível.
- Decisão: manter a composição aprovada e substituir somente o movimento por uma ilha Client em `src/components/motion`. O projeto já possui Motion 13.2.0; por isso, não entram GSAP nem Three.js. `useInView` dispara uma única sequência quando 45% do instrumento está visível, e `motion.g` movimenta apenas o ponteiro entre os polos antes de retornar ao centro. `LazyMotion` carrega `domAnimation`, enquanto `MotionConfig` e `useReducedMotion` preservam o estado estático para quem reduz movimento.
- Alternativas: corrigir a animação CSS com `IntersectionObserver`; introduzir GSAP; renderizar o instrumento em Three.js; manter o gráfico estático.
- Consequências: o movimento passa a funcionar de forma consistente sem transformar a seção inteira em Client Component. O bundle adicional fica restrito ao instrumento, o HTML editorial continua no servidor e não há loop, WebGL ou listener manual de scroll.
- Responsável: implementação nesta passagem

### D-062 — Oscilação ampla e desaceleração do ponteiro

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente; refina a D-061
- Contexto: a primeira sequência em Motion funcionava, mas percorria um ângulo pequeno e concluía rápido demais para comunicar visualmente a procura por equilíbrio.
- Decisão: ampliar a varredura para cerca de 82° entre os extremos e usar três oscilações com amplitude decrescente antes do repouso. A duração passa a duas vezes o token narrativo, 1,8 s, e as inversões usam a curva `ease-in-out` forte indicada para movimento na tela. O gatilho, a execução única e o estado de redução de movimento permanecem inalterados.
- Alternativas: criar um loop contínuo; usar uma mola sem trajetória controlada; aumentar apenas a duração da sequência existente.
- Consequências: o movimento fica mais legível e suave, sem transformar o instrumento em distração permanente. O ponteiro continua animando somente `transform` e termina exatamente centralizado.
- Responsável: implementação nesta passagem

### D-063 — Aplicações, Robô de Demandas e fechamento compacto

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente
- Contexto: resultados esperados, capacidades, exemplos de aplicação e método repetiam a mesma tabela editorial e alongavam a página depois de três seções visualmente expressivas. Outras soluções, FAQ e CTA também ocupavam três blocos separados.
- Decisão: reduzir as quatro seções intermediárias a duas. “Onde a automação entra” reúne capacidades e exemplos em atendimento e conhecimento, documentos e informações, e rotinas e integrações. A composição é tipográfica, não recebe mídia nem movimento. O Robô de Demandas aparece como exemplo anônimo de automação aplicada: demanda em texto livre pelo WhatsApp, estruturação com IA, minuta versionada e revisão humana obrigatória. O cliente, o domínio, o estado de implantação e qualquer afirmação de produção não entram na página. Uma visualização estática usa somente estados verificáveis do fluxo e nenhum dado real. FAQ e CTA passam a dividir a mesma seção, seguidos por dois links relacionados sem descrição ou seta.
- Alternativas: manter as quatro listas; criar uma grade de capacidades; publicar uma captura real do painel; separar novamente FAQ, CTA e relacionadas.
- Consequências: a página perde duas macroseções, alterna momentos visuais com uma pausa tipográfica e usa o projeto como evidência sem expor o cliente. O conteúdo essencial permanece em HTML e a composição continua Server Component.
- Responsável: implementação nesta passagem

### D-064 — Uma camada de leitura por frente de automação

- Data: 2026-12-18
- Status: aceita pela solicitação explícita mais recente
- Contexto: a seção “Onde a automação entra” mantinha quatro camadas de texto por coluna — título, descrição, exemplo e ressalva — e voltava a explicar individualmente a validação humana já estabelecida nas seções anteriores.
- Decisão: preservar a composição editorial em três colunas, mas reduzir cada frente a título e um único parágrafo. Exemplos e ressalvas individuais saem; uma faixa escura centralizada fecha a seção com uma frase comum e reafirma que a automação prepara o trabalho enquanto a decisão permanece com quem conhece o contexto.
- Alternativas: manter as quatro camadas; transformar exemplos em acordeões; criar cards; adicionar uma nova ilustração.
- Consequências: a seção fica mais curta, escaneável e distinta dos blocos anteriores, sem perder as três áreas de aplicação nem repetir mídia ou movimento.
- Responsável: implementação nesta passagem

### Registro — Abertura de Produtos digitais e SaaS

- Data: 2026-12-23
- Status: aprovada por Matheus em 2026-12-23
- Contexto: a abertura usava o componente genérico das páginas internas, sem ilustração, sem botões e com um título difícil de entender.
- Decisão: seguir a abertura de Sistemas sob medida e Automação e IA aplicada, com cabeçalho sobreposto, texto à esquerda e ilustração 3D à direita. O painel é o produto. A peça vermelha é a primeira versão, e as peças soltas são os recursos que entram depois.
- Movimento: a peça vermelha encaixa uma única vez ao carregar, só com `transform` e `opacity`, usando os tokens existentes. Com redução de movimento, ela já aparece encaixada.
- Implementação: Server Component, sem Motion no cliente. O CSS fica em `src/styles/produtos-digitais.css`. As imagens são duas camadas WebP renderizadas do mesmo modelo 3D.
- Ajuste em 2026-12-24: a legenda sob a ilustração saiu a pedido de Matheus. As frases pareciam soltas, e a seção seguinte já explica as peças.

### Registro — A primeira versão em Produtos digitais e SaaS

- Data: 2026-12-23
- Status: aprovada por Matheus em 2026-12-23
- Contexto: a seção “O primeiro release tem borda” tinha dois parágrafos em colunas e usava termos internos, como “recorte” e “release”.
- Decisão: uma única cena 3D mostra o painel da abertura já em uso e as peças que entram depois. O filete sob a cena é cheio em “Entra agora” e tracejado em “Fica para depois”.
- Implementação: Server Component, sem movimento. A cena foi cortada em duas imagens WebP que se encontram no desktop e ficam acima da própria lista no celular. A copy vive em `productNarrative.firstVersion`.

### Registro — Do protótipo ao SaaS em Produtos digitais e SaaS

- Data: 2026-12-23
- Status: aprovada por Matheus em 2026-12-23
- Contexto: “Capacidades” listava seis itens de título e descrição, sem mostrar como um leva ao outro.
- Decisão: três etapas (protótipo navegável, MVP e plataforma SaaS), cada uma com a pergunta que responde. A mesma tela de agendamento ganha acabamento e tamanho a cada etapa. O produto é fictício e a legenda diz isso.
- Implementação: Server Component, sem movimento. As telas são HTML e CSS decorativos (`aria-hidden`) em `produtos-phase-screens.tsx`. A copy vive em `productNarrative.phases`.

### Registro — Quando faz sentido em Produtos digitais e SaaS

- Data: 2026-12-23
- Status: aprovada por Matheus em 2026-12-24
- Contexto: “Sinais de que a ideia ainda não tem recorte” e “Exemplos de aplicação” diziam coisas parecidas em duas listas separadas.
- Decisão: quatro situações escritas do ponto de vista do cliente, cada uma ligada à etapa por onde começar. O marcador de três blocos repete a ordem da seção “Do protótipo ao SaaS”. Seção tipográfica, sem ilustração, para alternar o ritmo.
- Implementação: Server Component, sem movimento. A copy vive em `productNarrative.situations`.

### Registro — Depois do lançamento em Produtos digitais e SaaS

- Data: 2026-12-24
- Status: aprovada por Matheus em 2026-12-24
- Contexto: “Resultados esperados” e o método em quatro passos repetiam ideias já ditas nas seções anteriores.
- Decisão: um ciclo de três passos (observar, corrigir, acrescentar) ao lado do mesmo painel 3D, agora com os encaixes ocupados e uma nova peça vermelha chegando. A linha à esquerda dos passos volta do último ao primeiro.
- Movimento: a peça desce até o encaixe conforme a ilustração entra na tela, só com `transform` e `opacity`, em `animation-timeline: view()`. Sem suporte ou com redução de movimento, ela já aparece no lugar.
- Implementação: Server Component, sem JavaScript no cliente. A copy vive em `productNarrative.afterLaunch`.

### Registro — Fechamento de Produtos digitais e SaaS

- Data: 2026-12-24
- Status: aprovada por Matheus em 2026-12-24
- Contexto: soluções relacionadas, perguntas e chamada ocupavam três blocos separados, com termos como “recorte”.
- Decisão: um fechamento único, igual ao de Automação e IA aplicada. As respostas e a chamada foram reescritas em linguagem direta.
- Implementação: `solution-close.tsx` e `solution-close.css` servem também para a próxima página. A página de produtos passa de 10 blocos para 6 seções.

### Registro — Abertura de Web e vendas digitais

- Data: 2026-12-24
- Status: aprovada por Matheus em 2026-12-24
- Contexto: a abertura era genérica, listava nove serviços em uma frase e começava pelo que a empresa não faz.
- Decisão: título sobre o que o site pode trazer e ilustração 3D com três janelas de navegador em sequência. Os blocos são as visitas, e o bloco vermelho é o contato, pedido ou venda que sai do caminho.
- Movimento: o bloco vermelho sai da última janela uma única vez ao carregar. Com redução de movimento, ele já aparece no lugar.
- Implementação: a abertura virou `solution-hero.tsx`, compartilhada com Produtos digitais e SaaS, com as regras comuns em `solution-base.css`.

### Registro — Presença, medição e conversão em Web e vendas digitais

- Data: 2026-12-24
- Status: aprovada por Matheus em 2026-12-24
- Contexto: as três ideias ocupavam três faixas numeradas quase vazias.
- Decisão: uma cena 3D com as mesmas doze visitas em três momentos. Os encaixes vazios mostram quem saiu, e os blocos vermelhos, quem comprou ou entrou em contato. A cena é ilustrativa e não traz números.
- Implementação: Server Component, sem movimento. A cena foi cortada em três imagens iguais, contínuas no desktop e empilhadas no celular. A copy vive em `webNarrative.journey`.

### Registro — O que construímos em Web e vendas digitais

- Data: 2026-12-24
- Status: aprovada por Matheus em 2026-12-24. O exemplo da marcenaria foi mantido por decisão dele
- Contexto: capacidades, resultados e exemplos repetiam as mesmas ideias em três listas.
- Decisão: uma seção escura com três formatos (site, página de campanha e loja), demonstrados por telas da mesma marcenaria fictícia. O texto da seção informa que a empresa é fictícia; nomes de móveis e preços são ilustrativos.
- Implementação: Server Component, sem movimento. As telas são HTML decorativo com `aria-hidden`, sem elementos interativos. As fotos dos móveis são renders 3D próprios em `public/media/solutions/web-growth/demo/`.

### Registro — Quando anunciar em Web e vendas digitais

- Data: 2026-12-24
- Status: aprovada por Matheus em 2026-12-24
- Contexto: a ordem entre estrutura e tráfego pago aparecia espalhada em sintomas, método e FAQ.
- Decisão: uma ilustração 3D em camadas. Página, medição e atendimento formam a base em grafite; o anúncio, em vermelho, fica por cima. A lista de sintomas sai da página.
- Implementação: Server Component, sem movimento. No desktop, cada texto fica na altura da camada correspondente e se liga a ela por um filete; no celular, a lista vem abaixo da imagem.

### Registro — Como conduzimos em Web e vendas digitais

- Data: 2026-12-24
- Status: aprovada por Matheus em 2026-12-24
- Contexto: o método era uma lista numerada genérica, com termos como "recorte" e "adquirir".
- Decisão: seção tipográfica com quatro etapas (entender, desenhar, construir, melhorar), cada uma com a entrega que o cliente recebe. O filete vermelho avança 25% por etapa. A melhoria contínua depende do acompanhamento combinado na proposta.
- Implementação: Server Component, sem mídia e sem movimento, para dar respiro depois de três seções com imagem.

### Registro — Fechamento de Web e vendas digitais

- Data: 2026-12-24
- Status: em avaliação por Matheus
- Contexto: relacionadas, FAQ e chamada ocupavam três seções, com termos internos e título de busca antigo ("Web e Growth").
- Decisão: usar o mesmo fechamento de Produtos digitais e SaaS (`SolutionClose`), com quatro perguntas em linguagem direta e duas soluções relacionadas. O título de busca passa a "Web e vendas digitais". Não há garantia de posição no Google nem de vendas.

### Registro — Projetos em Web e vendas digitais e página /projetos

- Data: 2026-12-24
- Status: em avaliação por Matheus; faltam os projetos, as imagens e a autorização dos clientes
- Contexto: Matheus pediu um portfólio na página Web e uma página própria.
- Decisão: a seção "Conheça sites que já entregamos" fica entre o método e o fechamento e mostra até três projetos: um site, uma página de campanha e uma loja. `/projetos` reúne todos os tipos e começa pela Óticas Queiroz, que já aparece em Sistemas sob medida.
- Implementação: o conteúdo vive em `src/content/portfolio.ts`. Itens com `published: false` são espaços reservados e só aparecem com `PORTFOLIO_PREVIEW=1`. Sem essa variável, a seção da página Web não é exibida até existir projeto publicado.
- Pendência: `/projetos` ainda não entra no menu nem no rodapé, até haver um conjunto mínimo de projetos.

### Registro — Novas mídias em Automação e IA aplicada

- Data: 2026-12-24
- Status: em avaliação por Matheus
- Contexto: Matheus apontou que as mídias não seguiam as páginas novas. A abertura era horizontal e deixava espaço vazio.
- Decisão: ilustrações 3D no mesmo material das páginas de Produtos e Web. Abertura: esteira em circuito com portal vermelho. Revisão humana: documento, botão e aprovação, sem foto. Decisão: a trilha segue e o caso diferente vai para a plataforma ao lado. O Robô de demandas ganha uma tela clara de demonstração, com dados de exemplo.
- Implementação: a página passa a usar `SolutionHero`. Saem os pulsos contínuos, o mostrador animado (`automation-decision-dial.tsx`) e o CSS sem uso em `globals.css`. O CSS novo fica em `src/styles/automacao.css`.

### Registro — Novas mídias em Sistemas sob medida

- Data: 2026-12-24
- Status: em avaliação por Matheus
- Contexto: Matheus apontou que algumas mídias não seguiam o padrão das páginas novas.
- Decisão: ilustrações 3D no mesmo material das outras páginas. Abertura: quatro módulos travados por um núcleo vermelho, sem a legenda com setas. Operação: itens soltos, o mesmo núcleo da abertura e as informações em ordem. Acessos: uma base com o nome da loja e três pilhas de alturas diferentes, na ordem Administração, Equipe e Clientes. Ciclo: quatro trechos encadeados, com as cores das marcas da lista. Os prints das Óticas Queiroz continuam.
- Implementação: saem os pulsos contínuos e o CSS sem uso em `globals.css`. O CSS novo fica em `src/styles/sistemas.css`. A abertura usa as camadas de `solution-base.css`.

### Registro — Redesenho de Como trabalhamos

- Data: 2026-12-24
- Status: página aprovada por Matheus
- Decisão: a página passa de 13 blocos para 5 seções. A abertura segue as páginas de solução, com `SolutionHero`. A ilustração mostra quatro degraus: peças soltas, base definida, construção e bloco completo.
- Decisão: "O caminho do projeto" reúne diagnóstico, descoberta, construção e evolução, uma linha por etapa, com o que o cliente recebe. A descoberta continua descrita como etapa paga e opcional.
- Decisão: "O que fica combinado" destaca o escopo, com ilustração do que entra, do que fica de fora e do que depende de terceiros. Comunicação, qualidade, documentação e propriedade ficam em uma lista curta.
- Decisão: "Formas de contratar" compara projeto por escopo e time dedicado. Os sete princípios de parceria viram quatro compromissos, válidos para os dois formatos.
- Decisão: Matheus achou as ilustrações parecidas demais entre as seções. Só a abertura mantém as pilhas de blocos. Cada etapa e cada formato passa a ter um objeto próprio: balões de conversa, lupa, tela, painel de ajustes, planta, percurso com bandeiras e mesa com pessoas.
- Decisão: o fechamento usa `SolutionClose` em superfície escura, com links para as quatro soluções.
- Pendência: a discussão sobre animar as ilustrações 3D fica para depois de todas as páginas.

### Registro — Redesenho de Sobre

- Data: 2026-12-24
- Status: página aprovada por Matheus; faltam as fotos dos fundadores
- Decisão: a página passará de 12 blocos para 5 seções: abertura, história, quem conduz, como pensamos e fechamento.
- Decisão: a pedido de Matheus, Sobre tem linha editorial própria, por ser uma página informativa. A abertura não usa `SolutionHero` nem botões: título em largura total na fonte Newsreader, ilustração à esquerda e texto à direita. Os títulos principais das seções também usam Newsreader. O Header continua sobreposto. Matheus recusou a primeira ilustração, uma casa ao lado da empresa, porque não transmitia uma empresa de tecnologia. A nova mostra uma estação de desenvolvimento web: código no monitor e o site no celular. O título também passa a começar pela tecnologia.
- Decisão: "A história" reúne origem, pandemia, mudança de foco, situação atual, Gildásio e AZ News. A linha do tempo só usa a data confirmada (abril de 2020). Na ilustração, vários cabos entram em um conector e sai um só; o cabo menor, à parte, é o AZ News.
- Decisão: "Quem conduz" apresenta Matheus e Lucas lado a lado, com um objeto para cada papel: processador para engenharia e megafone para vendas. As imagens são decorativas e não representam as pessoas.
- Decisão: o fechamento tem a única chamada para contato da página, com duas xícaras de café para representar a conversa.
- Decisão: Contato será refeita na mesma linha editorial depois de Sobre, com o formulário logo no começo.
- Decisão: "Como pensamos" reúne quatro princípios, a região de atuação e a ideia central do manifesto. O marcador no mapa é ilustrativo e não indica um endereço.
- Pendência: Matheus pediu para trocar os objetos de "Quem conduz" por fotos reais dele e de Lucas. As fotos ainda serão enviadas.

### Registro — Redesenho de Contato

- Data: 2026-12-24
- Status: seção 1 (abertura com formulário) aprovada por Matheus; seção 2 (primeira conversa) e página completa aprovadas em 24 de dezembro de 2026
- Decisão: Contato segue a linha editorial de Sobre, com títulos em Newsreader (`editorial-page.css`) e Header sobreposto.
- Decisão: o formulário sobe para a abertura, ao lado do título. WhatsApp e e-mail ficam na coluna do título; no celular, vêm depois do formulário.
- Decisão: campos, validação e envio não mudam. O aviso repetido sobre os outros canais sai do formulário.
- Decisão: "Como é a primeira conversa" reúne o que era expectativa, preparo e diagnóstico. "Tipos de desafio" sai, porque as mesmas opções já estão no formulário.
- Decisão: o WhatsApp da empresa é `(77) 98125-7722`. Ele substitui o número anterior em todo o site.
- Decisão: a pedido de Matheus, o breadcrumb fica só nas quatro páginas de solução. As outras páginas mostram o próprio nome no eyebrow.
- Animação das aberturas: Matheus escolheu Como trabalhamos para o teste. Montagem peça por peça aprovada por ele em 24 de dezembro de 2026. As outras aberturas seguem uma por vez; Sobre, Produtos digitais e SaaS e Web e vendas digitais aprovadas na mesma data; Em Automação e IA aplicada, ele recusou a montagem e pediu um ciclo contínuo, com esteira ou braço robótico. A nova abertura usa os dois e foi aprovada em 24/12/2026. O braço é industrial; a restrição a robô humanoide continua. Sistemas sob demanda, a última, foi aprovada na mesma data como montagem única.

## Decisões que agentes não podem tomar sozinhos

- renomear a empresa;
- alterar logo;
- trocar a paleta principal;
- publicar métricas;
- publicar case;
- adicionar serviço principal;
- usar imagem gerada como se fosse foto real;
- instalar CMS;
- instalar GSAP/Three.js/WebGL;
- escolher ferramenta que recebe dados pessoais;
- remover o WordPress/backup;
- alterar DNS de produção;
- habilitar analytics sem consentimento aplicável.

## Template de nova decisão

```md
### D-XXX — Título

- Data:
- Status: proposta | aceita | rejeitada | substituída
- Contexto:
- Decisão:
- Alternativas:
- Consequências:
- Responsável:
```

### Registro — Mídias da Home e fotos dos fundadores

- Data: 24/12/2026
- Status: Home aprovada por Matheus
- Contexto: Matheus pediu para avaliar as mídias de Atuação e Como trabalhamos na Home. O vídeo da abertura não muda.
- Problema: as quatro telas de Atuação eram quase iguais, com letra pequena demais para ler, e não apareciam no celular. Os ícones de Como trabalhamos tinham outro material e saíam cortados no celular.
- Decisão proposta: Atuação usa a cena 3D da abertura de cada solução, também no celular. Como trabalhamos usa um objeto por etapa: lupa, planta, painel e controles.
- Implementação: `ServiceStoryArt` substitui `ServiceStoryDiagram` na Home. O componente antigo e o CSS dele foram removidos.
- Fotos: a seção "Quem conduz" usa fotos provisórias de Matheus e Lucas. Elas serão trocadas pelas fotos com a farda da empresa.
- Projetos: Matheus enviou três sites para o portfólio: Déborah Queiroz Advocacia (site), Rebouças & Bulhões (página de campanha) e Flowra Care (loja). As telas foram capturadas em 24/12/2026, sem avisos de cookies, contagem de promoção ou balões flutuantes.

### Registro — Página Soluções

- Data: 24/12/2026
- Status: aprovada por Matheus em 24/12/2026
- Contexto: Matheus pediu para conferir se `/solucoes` segue o padrão das outras páginas.
- Problema: a mesma figura de quatro blocos aparecia na abertura e nas quatro soluções, mudando só o bloco vermelho. No computador, metade da seção ficava vazia. A abertura era a única sem animação e o título encostava na foto.
- Decisão proposta: um objeto 3D próprio por solução, em duas colunas; abertura em que o módulo vermelho acende; filete vermelho no formulário, como no fechamento das páginas de solução.
- Correção: na navegação sem recarga, o menu continuava marcando "Soluções" em outras páginas. Cada rota passou a ter o próprio slot de Header.

### Registro — Páginas legais e menu de Soluções

- Data: 24/12/2026
- Status: aprovadas por Matheus em 25/12/2026; revisão jurídica recomendada
- Contexto: Matheus pediu as páginas de privacidade, cookies e termos e um menu com as quatro áreas em "Soluções".
- Conteúdo: `src/content/legal.ts`. Os textos descrevem o que o código faz: campos dos formulários, Vercel, Resend, código derivado do IP na memória por dez minutos e retenção de até seis meses (D-036). A navegação em seis páginas não gravou cookies nem dados no navegador e não chamou outros domínios.
- Escolhas a confirmar: razão social pública, sem o endereço cadastral (D-041); `contato@azworkcenter.com.br` como canal de privacidade, porque `privacidade@` ainda não existe (D-042); resposta em até 15 dias; foro de Vitória da Conquista.
- Pontos para o advogado: os contratos padrão da Vercel e da Resend não citam a LGPD nem as cláusulas-padrão da ANPD (Resolução CD/ANPD 19/2024), e o texto usa o art. 33, IX, da LGPD para o envio do formulário; guarda de registros de acesso pelo art. 15 do Marco Civil da Internet.
- Menu: `NavDropdown`. O link continua levando a `/solucoes`; o painel abre com o mouse ou pelo botão ao lado, fecha com Escape, clique fora ou saída do foco. No celular, a lista abre dentro do menu.
- Formulário de contato: ganhou o link para a política de privacidade.

### Registro — Revisão final antes da produção

- Data: 25/12/2026
- Status: aguardando a aprovação de Matheus para juntar ao `main` e publicar
- Contexto: Matheus aprovou todas as páginas e pediu uma revisão completa, o teste do formulário, um botão flutuante do WhatsApp e o ícone da aba do navegador.
- Botão do WhatsApp: `WhatsappButton`, em todas as páginas, com mensagem inicial pronta. Sai da tela enquanto um formulário está visível, para não cobrir campos nem o botão de envio. O verde é mais escuro que o do aplicativo para manter contraste de 3:1 em fundo claro e escuro.
- Ícone: letras AZ da logo oficial, sem a seta, que some em 16 px (`favicon.ico`, `icon.png` e `apple-icon.png`).
- Buscadores e compartilhamento: endereço canônico, título, descrição e imagem de compartilhamento em cada página; sitemap com as 13 páginas públicas.
- Correções: ids repetidos nos ícones do rodapé e na página de termos; ícone do Instagram que quebrava de linha em telas de 375 px.
- Formulários: Contato, Home e Soluções testados com um servidor local no lugar do Resend, em 1440 e 390 px. Cada envio gerou um e-mail, mesmo com clique duplo, com resposta para o visitante. Campos inválidos e falha do provedor mostram aviso e mantêm o texto digitado. O envio real em produção continua pendente (ver `docs/14-checklist-configuracao-resend.md`).
- Produção: compilação local com `VERCEL_ENV=production`, `SITE_URL` e `ALLOW_INDEXING=true` liberou os buscadores e manteve `/dev/design-system` em 404.
- Domínio: em 25/12/2026, `azworkcenter.com.br` já é servido pela Vercel com a versão de setembro do `main`, bloqueada para buscadores. Juntar o PR ao `main` publica o site nesse endereço, sem mudança de DNS.
- Endereços antigos: os sete caminhos do WordPress previstos em `docs/02-arquitetura-de-informacao-e-conteudo.md` redirecionam para a página equivalente ou para a Home (`src/lib/legacy-redirects.ts`).

### Registro — Novos projetos

- Data: 25/12/2026
- Status: aguardando avaliação de Matheus
- Contexto: Matheus pediu para incluir M. Agendy e Dentyvo em `/projetos` e em Produtos digitais e SaaS, e para planejar como citar AZ News, os trabalhos para a Rebouças & Bulhões, a AABB Eunápolis e o DomiMais.
- Decisão proposta: `/projetos` passa a ter blocos: Óticas Queiroz em destaque, Produtos digitais, Rebouças & Bulhões (um bloco para os sete trabalhos do mesmo cliente) e Sites e outros trabalhos. Produtos digitais e SaaS ganha a seção "Produtos no ar".
- AZ News: aparece como portal desenvolvido pela empresa, com operação própria, e não como cliente. O texto de Sobre foi ajustado, porque dizia que o AZ News não fazia parte do portfólio.
- Robô de demandas: o case era anônimo em Automação. O bloco da Rebouças & Bulhões agora o associa ao escritório, a pedido de Matheus. Falta confirmar a autorização do cliente.
- Textos: descrevem só o que os próprios sites mostram. Números de uso e depoimentos dos produtos não foram repetidos. O Dentyvo aparece como pré-lançamento, como no site dele.
- Telas: capturadas em 25/12/2026, sem avisos de cookies e balões. No M. Agendy, o selo "40% menos faltas" foi ocultado por não ter fonte. As plataformas de acesso restrito não têm tela nem link.
