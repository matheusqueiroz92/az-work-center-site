# Motion system

## 1. Princípio

Movimento deve explicar que a AZ organiza complexidade: elementos dispersos entram, conectam-se e encontram uma posição estável.

Não usar animação como ruído decorativo nem esconder conteúdo essencial até o JavaScript carregar.

## 2. Intensidade

- Global: 6/10.
- Hero: 7/10, um momento coreografado.
- Seções informativas: 3–5/10.
- Formulários e navegação: 2–3/10.
- Mobile: reduzir quantidade e distância em aproximadamente 30–50%.
- Reduced motion: 0–1/10, usando principalmente opacity instantânea/curta.

## 3. Tokens

### Duração

| Token | Valor | Uso |
|---|---:|---|
| instant | 80 ms | feedback visual mínimo |
| fast | 160 ms | hover, focus, tooltip |
| base | 240 ms | botões, accordion, menu |
| slow | 420 ms | entrada de seção |
| deliberate | 650 ms | hero/arte principal |
| narrative | 900 ms | transição editorial pontual |

### Easing

| Token | Curva | Uso |
|---|---|---|
| standard | `[0.22, 1, 0.36, 1]` | entradas e deslocamentos |
| emphasized | `[0.16, 1, 0.3, 1]` | hero e painéis |
| exit | `[0.4, 0, 1, 1]` | saídas mais rápidas |
| linear | `[0, 0, 1, 1]` | progresso ligado ao scroll |

Springs:

- UI: stiffness 320, damping 30, mass 0.8;
- painel: stiffness 220, damping 28, mass 1;
- evitar bounce perceptível em conteúdo B2B.

## 4. Regras globais

- Sem provider Motion nos layouts. `MotionConfig reducedMotion="user"` fica só no painel do Service Story.
- Carregar recursos avançados com `LazyMotion` quando houver benefício real.
- Um observer compartilhado ou recursos internos da Motion; não criar listener de scroll por componente.
- Animar `transform` e `opacity`.
- Nunca animar layout de grandes áreas com `width`, `height`, `top` ou `left` em loop.
- `will-change` apenas durante a animação.
- O DOM inicial precisa conter conteúdo legível e indexável.
- Animações de entrada devem ocorrer uma vez, salvo componentes explicitamente interativos.

## 5. Catálogo

Estado vigente do Épico 5 na Home:

- Hero 3D (poster Server + vídeo condicionado + halo CSS);
- duas linhas editoriais AZ: Processo e CTA;
- Service Story como painel de leitura no desktop, não como terceira linha AZ;
- microinterações CSS já existentes de Button/ButtonLink, TextLink, navegação, Accordion e Sheet.

Não entram nesta entrega: Section Reveal (5.2), Case Preview (5.5), Metric Transition (5.6) e Page Transition (5.10).

### 5.0 Montagem das aberturas internas

Cada abertura tem um movimento próprio, dura cerca de 3 s e toca uma vez. A peça vermelha entra sempre por último. A exceção é Automação, que tem um ciclo contínuo.

- Como trabalhamos: os quatro degraus surgem um a um e cada um recebe o seu bloco.
- Sobre: a estação se monta, o código aparece linha por linha e o site surge no celular.
- Produtos digitais e SaaS: a barra e o menu deslizam para o painel, as próximas peças se afastam para o lado e a primeira versão, vermelha, encaixa.
- Web e vendas digitais: as visitas chegam pela esquerda, as três janelas se abrem no sentido do caminho e o pedido, vermelho, sai da última.
- Sistemas sob demanda: os quatro módulos chegam separados, um de cada lado, deslizam até se juntar sobre a base, e o núcleo vermelho desce e trava o conjunto.
- Automação e IA aplicada: ciclo de 4,8 s, sem emenda. Blocos soltos chegam à esteira, um braço robótico passa cada um para a esteira de saída e o portal vermelho entrega o bloco pronto. O último quadro continua no primeiro.

Regras comuns:

- As peças vêm da mesma cena 3D, reunidas em uma imagem WebP (`hero-parts.webp`). No fim, a ilustração completa assume o lugar delas.
- Só `transform` e `opacity`, em CSS. `HeroBuild` apenas espera as peças carregarem e a arte entrar na tela.
- Movimento reduzido, falha ou demora acima de 3 s mostram a ilustração parada. Sem JavaScript, ela aparece sozinha.

Regras do ciclo (`HeroLoop`):

- WebM VP9 e MP4 H.264, 1052×750, cerca de 320 KB cada. O navegador baixa só um. A imagem parada é o primeiro quadro.
- Pausa fora da tela e com a aba oculta. Há um botão de pausar, porque o movimento dura mais de 5 s (WCAG 2.2.2).
- Movimento reduzido, economia de dados ou falha mantêm a imagem parada, sem baixar o vídeo quando a preferência já é conhecida.

### 5.1 Hero Assembly

Entregue no Épico 5 e corrigido depois: mídia 3D Full HD no fundo da Hero, câmera estática. O texto aprovado permanece HTML centralizado. Sem stagger de H1, sem fade de seções e sem Motion no First Load. Sem scale, rotação, translate ou parallax da mídia.

O poster entra no HTML inicial via `<picture>`:

- celular (`max-width: 767px`) ou retrato: WebP 4:5 (`/media/hero/az-hero-transformacao-mobile-poster.webp`, 1080×1350), `object-position: center center`;
- paisagem a partir de 768 px: poster desktop 16:9 (`/media/hero/az-hero-transformacao-loop-poster.webp`).

O vídeo é melhoria progressiva (`HeroVideoEnhancement`) e só monta com as três condições ao mesmo tempo:

- `min-width: 768px`;
- `orientation: landscape`;
- `prefers-reduced-motion: no-preference`.

Nesse caso monta `<video>` com WebM VP9 e MP4 H.264 (`/media/hero/az-hero-transformacao-loop-fullhd.*`), 1920×1080, 7,5 s, 24 fps, loop com saída ordenada à direita, `object-position: center bottom`. Mobile, retrato, reduced motion, sem JavaScript ou falha de carga permanecem no poster correspondente. O vídeo só fica visível depois de `loadeddata`/`canplay`; pause fora do viewport ou com a aba oculta. Em retrato a partir de 768 px a Hero usa `min-height: min(calc(100svh - var(--header-height)), 55rem)`. Em telas estreitas a mídia é decorativa e pode ficar parcialmente atrás do conteúdo; esse recorte é compromisso aceito, não pendência do Épico 5.

A iluminação vermelha continua como um único halo CSS (`HeroInteractiveGlow`). O acompanhamento do ponteiro só existe com `(hover: hover) and (pointer: fine)` e movimento permitido. Sem JavaScript, em touch ou com reduced motion, o halo fica estático no centro. O halo é a única interação de ponteiro da Hero.

A eyebrow da Hero é um indicador de disponibilidade: círculo sólido de 8 px em `--success` e um anel que nasce no mesmo centro. Só o anel anima, em loop de 2,2 s (`--hero-availability-pulse`, variável local da Hero; as durações globais param em 900 ms) com `--ease-standard`, usando apenas `transform` e `opacity`. O anel cresce até 20 px e some. O círculo central não se move. Sem JavaScript, sem Motion e sem Client Component novo. A Home permanece estática. Com `prefers-reduced-motion: reduce`, `animation-name: none` e `transform: none`; o anel fica oculto e o círculo com o texto “Disponíveis para novos projetos” continuam visíveis.

### 5.2 Section Reveal

Não implementado (D-019). O catálogo original previa opacity/Y de 420 ms; a Home não usa fade-up nem stagger de listas.

### 5.3 AZ Line Draw

SVG com `pathLength 0 → 1`. Uso em:

- método;
- transição para CTA final.

Máximo de duas linhas AZ na Home: Processo e CTA. A Hero deixou de usar line-draw; a mídia 3D ocupa esse momento. O Service Story é um painel de leitura, não uma terceira linha AZ. Deve ser decorativa e `aria-hidden`. A `FinalCtaSection` não anima painel, campos, botão nem mensagens; o único enhancement dessa seção é a `CtaLine`. Com `prefers-reduced-motion: reduce`, a copy e o formulário permanecem visíveis.

A `ProcessSection` é uma esteira Server: um único `<ol>` com quatro estações. No desktop (`≥1024px`) a narrativa tem quatro ilustrações (`/media/home/metodo-*.webp`), uma por etapa; o trilho e os nós em 12,5% / 37,5% / 62,5% / 87,5% alinham-se às quatro colunas. Uma camada-base cinza e uma camada vermelha idêntica (trilho + quatro nós) compartilham a mesma geometria; só a vermelha é revelada por `clip-path` horizontal na View Timeline nomeada (`--process-progress`, faixa `contain 42%` → `exit 52%`). Números e títulos mudam de cor depois do nó correspondente, com os mesmos percentuais da faixa. As ilustrações permanecem estáticas. Sem listener novo, sem Motion em `src/components/home` e sem animações independentes de nó.

No mobile e no tablet (`<1024px`) o mesmo PNG é recortado por overflow para mostrar um quarto por etapa. O trilho vertical usa duas camadas geométricas idênticas (linha + quatro nós): a cinza permanece visível; a vermelha é revelada de cima para baixo por um único `clip-path: inset(...)` na View Timeline `--process-progress-mobile` (eixo `block`, subject `[data-process-mobile-set]`, faixa `entry 45%` → `cover 66%`). Um nó só fica vermelho quando o preenchimento alcança a posição dele. Sem carousel, sem rolagem horizontal e sem segunda ilha Client.

Sem JavaScript ou com `prefers-reduced-motion: reduce`, o conteúdo textual permanece visível, o trilho e a composição ficam no estado final/estático e não há translação.

A `EngagementSection` não tem diagrama, ramificação nem animação própria. Os quatro formatos são uma lista editorial estática. O CTA segue o preenchimento já usado em Atuação e Processo.

### 5.4 Service Story

Desktop:

- títulos/descrições rolam normalmente e permanecem no HTML Server;
- o diagrama estático de Sistemas permanece no painel sticky como fallback Server;
- a melhoria Motion só carrega perto do viewport, fora do First Load;
- mudança de serviço faz crossfade e deslocamento de 12–20 px, spring 220/28/1;
- quatro ilustrações de produto ocupam o painel: sistemas (shell operacional com sidebar, módulos e atividade), automação (orquestração com validação humana), produtos (fidelidade crescente até a primeira versão) e web/vendas digitais (canais, funil, análise e ciclo); não há barra de progresso nem métricas inventadas.
- as ilustrações usam quatro níveis de superfície/borda (`shell`, `surface`, `inset`/`chrome` e `guide`) para criar profundidade sem repetir o mesmo contorno branco; o vermelho fica só em estado, progresso ou validação.
- ao ativar um serviço, a ilustração correspondente executa uma animação curta (400–700 ms) uma vez: sincronização dos módulos, sinal no pipeline, avanço do roadmap ou desenho da conversão. Sem loop, parallax ou listener de scroll.
- a lista marca o item ativo com filete vermelho do título ao parágrafo unificado, usando o observer compartilhado da ilha já existente; reduced motion mantém o estado final visível, sem transições decorativas e sem importar Motion. Sem índices 01–04.

Mobile:

- disclosure nativo exclusivo (`details[name="solucoes-home"]`); o primeiro item começa aberto, abrir outro fecha o anterior e o atual pode ser fechado;
- sem pinning e sem Motion; o conteúdo permanece no HTML Server;
- nenhuma rolagem horizontal forçada;
- o chunk do painel não carrega enquanto o frame estiver `display: none`.

### 5.5 Case Preview

- imagem responde ao hover com scale máximo 1.02;
- máscara/clip revela informação complementar;
- cursor permanece padrão ou pointer; não substituir por cursor customizado obrigatório;
- teclado recebe o mesmo estado visual via focus-visible.

### 5.6 Metric Transition

Somente para métricas aprovadas. Número pode contar uma vez, mas o valor final deve existir no HTML/aria-label. Não animar números falsos ou placeholders.

### 5.7 Header Behavior

Header sticky Server, sem hide-on-scroll (D-018). Chrome externo transparente, sem borda inferior nem sombra. A moldura interna usa tinta escura sutil, `backdrop-filter` moderado e borda de baixa opacidade (D-049). Na Home e no índice `/solucoes`, o Header fica `fixed` e transparente sobre a abertura via `data-header-overlay` (D-050); a moldura flutua sem faixa sólida. As demais páginas internas permanecem com o Header sticky no fluxo. Em `prefers-reduced-motion`, o blur some e o fundo fica mais opaco. Âncoras continuam compensadas com `scroll-padding-top`.

Na Hero de `/solucoes`, a foto dos módulos começa apagada e o módulo vermelho acende uma vez. A camada apagada usa o mesmo arquivo e só muda de opacidade, em CSS, dentro de `prefers-reduced-motion: no-preference`. Não há blur, parallax, escala ou Motion. No desktop, o Header flutua sobre a Hero e a arte horizontal é full-bleed em `min-height: 100svh`, sem transformação. Abaixo de 1024 px a Hero pode crescer além da viewport quando a copy não cabe. O numeral “04” e a animação `solutions-mark-in` foram removidos. O link “Explorar as soluções” rola com `scroll-behavior: smooth` em `html` somente dentro de `prefers-reduced-motion: no-preference`. Em `reduce`, a navegação é imediata (`scroll-behavior: auto`). A compensação do Header sticky é única: `scroll-padding-top: var(--header-height)` em `html`. `#ofertas` não soma `scroll-margin`.

Na seção `#ofertas`, a coluna visual sticky é transparente e os módulos com alpha ficam sobre `var(--az-paper-50)`. A troca usa `IntersectionObserver` e escolhe a frente que cruza a linha de leitura, por volta de 42% da altura da viewport. O crossfade é apenas `opacity`, em `--duration-fast`, sem deslocamento, escala, parallax ou listener de `scroll`. Como só uma frente pode conter essa linha, o índice não oscila. Em `prefers-reduced-motion: reduce`, a troca é imediata. Sem JavaScript, a primeira arte permanece. Abaixo de 1024 px não há sticky nem troca: cada frente traz a própria imagem no fluxo, sobre o papel.

### 5.8 Accordion

O Accordion do FAQ usa `--duration-fast` e `--ease-standard` só em `color`, `border-color` e `background-color` do marcador. Não gira, não escala e não anima altura. O conteúdo permanece no DOM. Em reduced motion, a troca de estado é instantânea.

A `ProblemSection` da Home usa disclosure nativo exclusivo (`details[name="problemas-home"]`): o primeiro item começa aberto, abrir outro fecha o anterior e o usuário pode deixar todos fechados. Animação CSS-only, 240 ms em `opacity`/`transform`, sem ilha Client nem JavaScript de accordion.

A `ServicesSection` reusa o mesmo padrão só abaixo de 1024 px (`details[name="solucoes-home"]`). No desktop a lista permanece linear, o corpo fica visível por CSS e o painel sticky/Motion não muda. O FAQ continua no Accordion acessível existente.

### 5.9 Button

- hover: deslocamento de seta 3–4 px;
- active: scale 0.98;
- foco: ring sem animação longa;
- loading: spinner discreto;
- sem brilho percorrendo o botão em loop.

### 5.10 Page Transition

Não implementado no Épico 5: não há `template.tsx`, View Transitions nem `AnimatePresence` de rota. Continua opcional após o MVP. Preferir transição curta por opacity/clip, preservando foco e posição esperada. A View Transition API pode ser avaliada progressivamente, mas não deve comprometer navegação, anúncio de leitores de tela ou compatibilidade.

### 5.11 Instrumento de regra e contexto

Na seção de aderência de `/solucoes/automacao-inteligencia-artificial`, o ponteiro do instrumento ilustra a busca de equilíbrio entre regra conhecida e contexto humano. Uma ilha Client isolada usa Motion, `useInView` e `motion.g`: ao atingir 45% de visibilidade, o ponteiro percorre um arco amplo entre os dois polos e faz oscilações progressivamente menores até retornar ao centro. A sequência dura duas vezes `--duration-narrative` e usa a curva forte de movimento `ease-in-out` (`0.77, 0, 0.175, 1`). A execução ocorre uma vez, usa apenas `transform` e carrega `domAnimation` por `LazyMotion`. Não há loop nem listener manual de scroll. O SVG é decorativo e todo o sentido permanece no texto HTML. Com redução de movimento, `MotionConfig` e `useReducedMotion` mantêm o ponteiro centralizado.

## 6. Efeitos proibidos

- scroll-jacking;
- smooth scroll que substitui comportamento nativo em todo o documento;
- texto seguindo cursor;
- cursor customizado necessário para compreender ação;
- parallax em texto;
- rotação infinita de elementos centrais;
- marquee automático sem controle;
- glitch, scanlines ou neon cyberpunk;
- loading intro que bloqueia a página;
- animação de todas as palavras/caracteres;
- partículas seguindo o mouse;
- 3D em runtime (Three/WebGL) no hero; a mídia aprovada é vídeo renderizado com câmera estática, não uma cena interativa.

## 7. Reduced motion

Regras obrigatórias:

- `MotionConfig reducedMotion="user"` somente no painel do Service Story;
- o loader não baixa Motion quando `prefers-reduced-motion: reduce`;
- substituir transformações grandes por opacity;
- desativar parallax e autoplay;
- mostrar estado final de linhas, diagramas e counters;
- manter feedback funcional de formulário;
- permitir navegação sem atraso artificial.

## 8. Performance budget de motion

- Nenhuma animação deve causar long task acima de 50 ms em uso normal.
- Evitar mais de 12 elementos animando simultaneamente.
- Não manter loops offscreen.
- Pausar animação quando `document.hidden`.
- Testar em dispositivo Android intermediário ou em CPU throttling quando a ferramenta de auditoria oferecer esses controles. O agent-browser desta consolidação não emula zoom nativo do Chromium nem CPU 4×; esses cenários não devem ser declarados como medidos.
- Efeitos avançados abaixo da dobra devem ser carregados dinamicamente.

## 9. Ferramenta: Motion ou GSAP?

### Padrão

Motion é a ferramenta oficial do projeto.

### GSAP permitido somente se

- houver sequência de timeline/pinning que Motion/CSS não resolva com clareza;
- a dependência e licença forem revisadas;
- a seção estiver isolada;
- houver cleanup, reduced motion e orçamento de performance;
- a decisão for registrada.

Não instalar as duas bibliotecas apenas por conveniência.

## 10. Critério de aceite

Uma animação só é aprovada se:

- sua função pode ser descrita em uma frase;
- conteúdo continua acessível sem ela;
- teclado e leitor de tela não perdem contexto;
- reduced motion foi testado;
- não piora Core Web Vitals;
- mantém 60 fps no cenário-alvo ou degrada graciosamente;
- parece parte da identidade AZ, não um preset copiado.

