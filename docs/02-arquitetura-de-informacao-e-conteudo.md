# Arquitetura de informação e conteúdo

## 1. Sitemap

```text
/
├── /solucoes
│   ├── /solucoes/sistemas-sob-medida
│   ├── /solucoes/automacao-inteligencia-artificial
│   ├── /solucoes/produtos-digitais-mvp
│   └── /solucoes/web-growth
├── /projetos
│   └── /projetos/[slug]
├── /como-trabalhamos
├── /sobre
├── /contato
├── /privacidade
├── /cookies
└── /404
```

`/conteudos` fica reservado para a segunda fase. Não lançar uma área vazia.

## 2. Navegação global

### Desktop

- Logo → Home
- Soluções
- Projetos
- Como trabalhamos
- Sobre
- CTA: Solicitar diagnóstico

### Mobile

- Logo compacto
- botão de menu com nome acessível
- painel em tela cheia ou sheet
- mesmos itens e mesma ordem do desktop
- CTA persistente dentro do menu, não sobrepondo o conteúdo

O WhatsApp flutuante é opcional. Se usado, precisa respeitar safe areas, não cobrir foco/conteúdo e ter label explícito. Preferência: CTA contextual no header e no fim das seções.

A logomarca continua sendo o acesso à Home. O menu não inclui “Início”. Em `/solucoes`, o link “Soluções” recebe `aria-current="page"` por uma propriedade explícita do Header Server. As outras rotas não marcam item atual.

`/solucoes` é página de primeiro nível e não renderiza breadcrumb. O breadcrumb permanece nas filhas, como `/solucoes/sistemas-sob-medida`.

A abertura de `/solucoes` usa o mesmo Header flutuante da Home, transparente por fora, sem faixa sólida atrás da moldura. A copy da Hero é: eyebrow “Soluções”; H1 “Da operação à presença digital, construímos o que faz o negócio avançar.”; parágrafo “Sistemas sob medida, automação e IA, produtos digitais e experiências web. Cada frente pode atuar separadamente ou em conjunto, conforme o contexto da empresa.”; link “Explorar as soluções” para `#ofertas`. Nenhuma dessas quatro linhas usa travessão. O fundo é decorativo e estático: duas artes WebP de quatro módulos geométricos, em `public/media/solutions/`. Abaixo de 1024 px o navegador carrega só a arte vertical (`solutions-hero-modules-mobile.webp`, 941×1672); a partir de 1024 px, só a arte horizontal (`solutions-hero-modules-desktop.webp`, 1672×941), via `<picture>` e `<source media>`. A imagem tem `alt=""`, fica absoluta atrás da copy, com `object-fit: cover`, e não é anunciada. No desktop ela preenche a Hero inteira, sem escala. Overlays em `var(--az-ink-950)` escurecem a região do texto e deixam os módulos visíveis: degradê vertical no mobile e degradê horizontal no desktop. O Header flutua sobre a Hero, que ocupa a primeira dobra; abaixo de 1024 px a Hero pode crescer quando a copy não cabe. O numeral “04” e o rótulo “frentes de atuação” não fazem parte da abertura.

A seção `#ofertas`, “Quatro frentes, um mesmo ponto de partida”, começa na superfície `var(--az-paper-50)` imediatamente depois da Hero, em toda a largura, sem degradê, faixa preta ou continuidade escura. A introdução diz: “Quatro frentes que podem atuar separadamente ou em conjunto, conforme o momento e a necessidade do negócio.” Abaixo dela, a partir de 1024 px, a coluna esquerda (cerca de 44% da largura útil) fica sticky e transparente: os módulos com canal alpha apoiam-se direto no papel, sem painel, borda, raio ou sombra de CSS. À direita, as quatro frentes seguem em sequência editorial, com respiro e filetes horizontais, sem cards. Cada frente guarda o número, o título, o lead do índice, o detalhamento quando existir, a lista curta e o link. A copy não é a mesma da Home: a Home usa `preview.homeSummary`; esta seção usa `preview.indexLead` e `preview.indexDetail`. As artes são WebP quadradas de 1254×1254 com alpha em `public/media/solutions/`: `solution-sistemas-sob-medida.webp`, `solution-automacao-ia.webp`, `solution-produtos-digitais.webp` e `solution-web-vendas.webp`. São decorativas (`alt=""`, fora da árvore acessível). Sem JavaScript, o desktop permanece na primeira arte e o texto e os links continuam no HTML. Abaixo de 1024 px o sticky some e cada frente mostra a própria arte antes do texto, também sobre o papel. Entre 768 e 1023 px a arte e o texto ficam lado a lado; abaixo disso, em uma coluna. `<picture>` com `media` faz cada breakpoint baixar a arte só no lugar em que ela aparece.

O índice não termina em duas seções seguidas. Depois de `#ofertas` há um único fechamento, `#fechamento`, na superfície de papel, em largura total. O argumento fica à esquerda: eyebrow “SOLUÇÕES CONECTADAS”, H2 “A solução começa pelo problema, não pelo pacote.” e o parágrafo sobre diagnóstico, prioridade e combinação. À direita, sem card e sem fundo, ficam o eyebrow “PRÓXIMO PASSO”, o H3 “Conte o que precisa evoluir.”, o texto “Não precisa ter a solução definida. Conte o cenário em poucas linhas.” e um miniformulário com nome, e-mail e contexto. Os três formulários têm papéis distintos: a Home é contato geral; `/solucoes` é o diagnóstico inicial, com nome, e-mail e contexto; `/contato` é a qualificação completa, com empresa, tipo de necessidade e os demais campos. O miniformulário chama `submitSolutionsBriefAction`, que fixa a origem `solucoes` no servidor e usa o schema curto. `submitContactAction` continua no schema completo e ignora qualquer `source` enviado pelo navegador. As duas actions passam por `submitContactLead`, com o mesmo provider, honeypot, tempo mínimo, attemptId, deduplicação e rate limit. O e-mail curto traz só os dados enviados e a origem `/solucoes`. Não há aviso de uso dos dados nesse formulário, nem link de privacidade junto ao botão. As políticas ficam no Footer. Nome e e-mail ficam na mesma linha quando o formulário tem pelo menos 26rem; abaixo disso, inclusive na coluna de 1024 px, empilham. O botão fica na largura do conteúdo a partir de 22rem e ocupa a coluna inteira só abaixo disso. Não há evento de analytics nem PII nesse canal, e a mensuração agregada continua pendente. As páginas internas de solução não têm formulário. O vermelho fica no botão primário e no foco. O filete final de `#ofertas` é o único divisor antes do fechamento. A partir de 58rem de largura do container, as colunas são 7 e 5, alinhadas pelo topo; abaixo disso, o argumento vem primeiro. A altura segue o conteúdo, com o espaçamento compacto. O Footer permanece escuro.

## 3. Home

### 3.1 Header

Objetivo: permitir orientação sem competir com o hero.

Comportamento:

- transparente/tonal no topo;
- torna-se superfície sólida ao rolar;
- pode recolher levemente ao descer e reaparecer ao subir;
- sem menus de três níveis;
- foco visível e área clicável mínima de 44 px.

### 3.2 Hero

Eyebrow:

> Disponíveis para novos projetos

A eyebrow é um indicador de disponibilidade, sem a localização. O texto fica em caixa alta por CSS, com um círculo verde semântico (`--success`) e um anel que pulsa só em CSS. Em `prefers-reduced-motion: reduce` o círculo e o texto permanecem e a pulsação some. A Home continua estática.

H1:

> Tecnologia que elimina gargalos e acelera empresas.

Texto:

> Desenvolvemos sistemas sob medida, automações com inteligência artificial e estruturas digitais para empresas que querem operar melhor e crescer com mais controle.

CTAs:

- Solicitar diagnóstico
- Conhecer soluções

Arte recomendada:

- composição abstrata baseada em fluxo, módulos e conexões;
- trechos reais e anonimizados de interfaces;
- textura discreta inspirada em impressão/engenharia;
- nunca foguete, robô ou globo futurista.

Prova curta sob o hero:

> Estratégia, desenvolvimento e evolução conduzidos diretamente pelos fundadores.

### 3.3 Reconhecimento do problema

Título:

> Quando a empresa cresce, os improvisos começam a custar caro.

Problemas:

- informações espalhadas;
- tarefas repetitivas;
- sistemas que não conversam;
- decisões sem dados confiáveis;
- presença digital que não converte.

Formato: uma lista editorial progressiva, não cinco cards idênticos.

### 3.4 Soluções

Título:

> Construímos a estrutura digital que o próximo estágio do seu negócio exige.

Itens:

1. Sistemas sob medida
2. Automação e IA aplicada
3. Produtos digitais e SaaS
4. Web e vendas digitais

A divulgação é progressiva. Na Home, cada serviço mostra somente o título, o resumo curto (`preview.homeSummary`) e o CTA. As três capacidades ficam no índice `/solucoes#ofertas`, junto de `preview.indexLead` e `preview.indexDetail`. As páginas internas continuam o nível de aprofundamento. Blocos de soluções relacionadas usam o resumo curto, não o texto do índice. Pode usar accordion no mobile e painel visual sticky no desktop. O título do índice é “Quatro frentes, um mesmo ponto de partida”.

SaaS entra na terceira frente, com o título “Produtos digitais e SaaS”. Não existe uma quinta frente nem a rota `/saas`. O slug e a URL permanecem `/solucoes/produtos-digitais-mvp`.

Sistemas sob medida são software para organizar a operação interna de uma empresa. Produtos digitais e SaaS são software concebido como produto, plataforma ou serviço para usuários e clientes.

A página `/solucoes/sistemas-sob-medida` é o piloto da profundidade das páginas internas. Ela deixou a sequência de seções independentes e passou a uma narrativa em cinco macroblocos: abertura, transformação da operação, projeto das Óticas Queiroz, método e fechamento. No desktop, a Hero ocupa no mínimo a altura integral da viewport; pulsos CSS percorrem entradas dispersas, núcleo e saídas ordenadas, enquanto a síntese em três tempos fica junto da arte e não comprime a coluna textual. Em redução de movimento, o estado permanece estático e legível. A transformação usa uma ilustração isométrica editorial: poucos fragmentos entram num núcleo comum e saem como módulos organizados. O método abandona a matriz numerada e usa um anel gráfico de quatro segmentos, com “Produto em uso” e os quatro momentos mantidos em HTML. Uma faixa escura fecha esse bloco com o critério de arquitetura e escolha tecnológica, sem expor uma lista de ferramentas. O texto essencial não depende das imagens. O ERP das Óticas Queiroz aparece como prova contextual em três capítulos: conhecer a rotina da loja, reunir a jornada no pedido e conectar o atendimento por WhatsApp à mesma base. Dashboard, pedido e conversa deixam de formar uma galeria e passam a comprovar cada capítulo. O fluxo operacional acompanha o dashboard, enquanto o atendimento é explicado como uma sequência vertical cuja última seta conduz ao print. A síntese de acessos usa uma peça industrial simplificada: uma única câmara central distribui a base do ERP por três saídas, correspondentes a administração, equipe e clientes. Entradas e conectores editoriais foram retirados para não repetir a narrativa da seção anterior. A ilustração não contém texto rasterizado; “ERP Óticas Queiroz” permanece em HTML sobre o núcleo. Datas do projeto e o nome do banco não entram na página; a integração é descrita pelo papel que cumpre no fluxo. Não há métricas inventadas nem página própria. Os prints de dashboard e pedido usam versões com os dados sensíveis ocultos; a captura do WhatsApp demonstra somente o fluxo de consulta, sem identificação do cliente. A rota canônica do case será `/projetos/oticas-queiroz`. O índice `/projetos` entra numa rodada própria. “Projetos” não entra na navegação principal até existir um conjunto mínimo de cases publicados.

A revisão de `/solucoes/automacao-inteligencia-artificial` começou pela abertura. Header e Hero formam uma única superfície escura, com dois CTAs e a mensagem “Automatize rotinas repetitivas. Ganhe tempo para atender e decidir.”. A composição usa uma ilustração 3D própria, sem texto, cartões ou legendas: poucos fragmentos dispersos convergem para um núcleo industrial e deixam a cena como uma única forma organizada. Pulsos vermelhos discretos percorrem a própria silhueta da arte; não há trilho textual nem reaproveitamento da imagem do índice de Soluções. O movimento é CSS, explicativo e limitado a `transform` e `opacity`; com redução de movimento, a arte permanece estática e legível. A ilustração é decorativa, enquanto a promessa essencial continua no HTML. A seção seguinte repete a estratégia editorial aprovada em “Da fragmentação ao controle”: título e argumento em duas colunas, uma ilustração dominante sem texto e três conceitos curtos em HTML. A arte 2.5D mostra entradas brutas, um controle acionado por uma pessoa e saídas organizadas. Não há sequência numerada, painel escuro, listas internas nem antecipação do case. A seção permanece estática porque a Hero já concentra o movimento dominante da abertura. O bloco seguinte deixa de repetir a tabela editorial das demais seções e passa a funcionar como filtro de decisão. Um instrumento vetorial contrapõe regra e contexto; seu ponteiro percorre os dois polos uma vez e desacelera até o centro. A mensagem tipográfica e a faixa editorial explicam em HTML quando o fluxo pode seguir sozinho e quando uma pessoa assume. O movimento fica isolado numa pequena ilha Motion, respeita redução de movimento e não transforma a seção inteira em Client Component. As quatro seções genéricas seguintes passam a dois blocos. “Onde a automação entra” reúne três frentes tipográficas, cada uma com um único argumento curto, e encerra com uma conclusão compartilhada sobre decisão e contexto; não recebe mídia, cards ou nova animação. O Robô de Demandas funciona como prova anônima: a narrativa mostra a entrada pelo WhatsApp, a estruturação com IA, a geração versionada da minuta e a revisão humana obrigatória, sem citar cliente, domínio, tecnologias, implantação ou produção. Uma visualização estática representa os estados do fluxo sem usar dados reais. Resultados e método deixam de existir como tabelas independentes e ficam demonstrados dentro do case. No fechamento, FAQ e CTA dividem a mesma seção; duas soluções relacionadas aparecem somente como links discretos.

### 3.5 Método

Título:

> Da complexidade à solução, em quatro movimentos.

Etapas:

1. **Entender** — contexto, processo e objetivo.
2. **Definir** — prioridade, escopo e indicadores.
3. **Construir** — ciclos curtos, validação e qualidade.
4. **Evoluir** — dados, suporte e melhoria contínua.

O método deve ser visualizado como fluxo contínuo, não como promessa de processo linear inflexível.

A Home separa esse fluxo operacional da estrutura comercial. `#capacidades` (`EngagementSection`) explica, nesta ordem, o diagnóstico inicial, quatro formatos em lista editorial e uma faixa “Em qualquer formato” com o parágrafo de compromisso e o CTA para `/contato`. Não repete Entender → Definir → Construir → Evoluir e não abre um segundo H2 de confiança.

O argumento “Atuação regional, estrutura expansível” saiu da Home nesta passagem. Não foi movido para Sobre; pode ser reavaliado na revisão dessa página.

### 3.6 Projetos

Até aprovação dos cases:

- manter a estrutura no código;
- usar flag `published: false`;
- não exibir cards vazios ou textos fictícios;
- substituir temporariamente por uma seção de capacidades/demonstrações autorizadas.

Quando publicados, ordem inicial sugerida:

1. Óticas Queiroz;
2. M.Agendy;
3. Dentyvo;
4. Rebouças & Bulhões.

### 3.7 Fundadores na página Sobre

Título:

> Tecnologia com visão de negócio e gente responsável por cada entrega.

Apresentar Matheus e Lucas em `/sobre#fundadores`, com funções objetivas e trajetórias resumidas. As fotos reais entram quando os dois retratos estiverem aprovados (P-009), sem placeholder. A Home não tem seção de fundadores. A menção à condução direta fica no parágrafo “Em qualquer formato”, dentro de `#capacidades`, sem H2 próprio de confiança. A história de Gildásio e da formação familiar também fica em Sobre, sem sugerir atuação operacional diária onde ela não exista.

### 3.8 Prova e confiança

Aceitável:

- logos autorizados;
- tecnologias usadas;
- depoimentos aprovados;
- CNPJ e endereço;
- processo transparente;
- projetos em produção;
- atendimento direto.

Não aceitável:

- contadores animados sem fonte;
- “+300 clientes” sem lista/evidência;
- percentuais genéricos;
- logos chamados de parceiros quando são clientes ou iniciativas internas.

### 3.9 FAQ

Perguntas iniciais:

- Vocês atendem empresas fora de Vitória da Conquista?
- Como vocês definem o valor de um projeto?
- Como vocês definem o prazo de um projeto?
- Há suporte depois da entrega?
- Vocês assumem projetos que já foram iniciados?
- Como saber o que vale a pena automatizar?
- Vocês ajudam a validar novas ideias de produto?

As respostas devem explicar variáveis e próximo passo, não evitar a pergunta com frases vagas.

### 3.10 CTA final

Este bloco descreve o fechamento da Home e das páginas que ainda usam a faixa contextual. O índice `/solucoes` usa o fechamento único descrito na arquitetura da página, não esta faixa em largura total.

Título:

> Qual processo está limitando o crescimento da sua empresa hoje?

Texto:

> Conte o contexto. Em uma conversa inicial, ajudamos a organizar o problema e avaliar o próximo passo mais adequado.

CTA: **Solicitar diagnóstico**

### 3.11 Footer

Colunas:

- Soluções;
- Empresa;
- Contato;
- Legal.

Bloco secundário “Outras iniciativas”:

- AZ News;
- comunicação visual e pesquisas sob consulta.

Incluir razão social/nome empresarial correto, CNPJ, cidade, e-mail, telefone, links legais e ano dinâmico.

## 4. Páginas de solução

Estrutura padrão:

1. Hero específico orientado ao problema;
2. sintomas que indicam necessidade;
3. resultados esperados;
4. capacidades/entregas;
5. exemplos de aplicação;
6. como trabalhamos;
7. projeto relacionado, quando aprovado;
8. FAQ específica;
9. CTA de diagnóstico.

Evitar páginas que sejam apenas banners. Cada página deve responder o suficiente para um decisor encaminhá-la internamente.

`/solucoes/sistemas-sob-medida` é o piloto dessa profundidade, em cinco macroblocos narrativos: abertura, transformação da operação, projeto, método e fechamento. As ilustrações conceituais acompanham o texto. Os prints de dashboard e pedido usam versões com os dados sensíveis ocultos; a captura do WhatsApp demonstra somente o fluxo de consulta, sem identificação do cliente. A página canônica do case continua futura, em `/projetos/oticas-queiroz`. As outras três páginas internas seguem a estrutura padrão.

## 5. Página Como trabalhamos

Conteúdo:

- princípios de parceria;
- diagnóstico e descoberta;
- modelos de contratação;
- comunicação e rituais;
- qualidade, segurança e documentação;
- entrega e propriedade intelectual;
- suporte/evolução;
- perguntas frequentes comerciais.

## 6. Página Sobre

Ordem:

1. Origem familiar e abril de 2020;
2. evolução e aprendizados;
3. decisão pelo foco em tecnologia;
4. fundadores e papéis atuais;
5. relação com Vitória da Conquista e região;
6. princípios de trabalho;
7. AZ News e demais frentes como parte da história;
8. CTA.

Não transformar em currículo longo. As formações de Matheus entram como credenciais selecionadas.

## 7. Contato e diagnóstico

Campos:

- Nome completo — obrigatório;
- Empresa — obrigatório;
- WhatsApp — obrigatório;
- E-mail — obrigatório;
- Cidade/UF — opcional;
- Tipo de desafio — obrigatório;
- Descrição do contexto — obrigatório;
- Consentimento de privacidade — obrigatório.

Opções de desafio:

- Organizar ou integrar processos;
- Desenvolver um sistema;
- Automatizar tarefas com IA;
- Criar ou validar um produto digital;
- Melhorar site, e-commerce ou aquisição;
- Ainda não sei definir.

Após envio:

- confirmar recebimento;
- informar prazo real de retorno, quando definido;
- não redirecionar automaticamente para WhatsApp;
- registrar evento de conversão apenas após sucesso confirmado.

## 8. Tom e microcopy

### Usar

- “Conte seu contexto”;
- “Vamos entender o problema”;
- “Solução adequada à operação”;
- “Resultados verificáveis”;
- “Atendimento direto”.

### Evitar

- “Revolucione seu negócio”;
- “Soluções inovadoras de ponta a ponta”;
- “Leve sua empresa ao próximo nível”;
- “Transformação digital 360º”;
- “Potencialize resultados exponenciais”;
- “Clique aqui”.

## 9. Redirecionamentos planejados

Mapa inicial a confirmar por crawl antes da migração:

| URL antiga | Destino sugerido |
|---|---|
| `/az-digital-growth/` | `/solucoes` |
| `/desenvolvimento-sites` | `/solucoes/web-growth` |
| `/web-design` | `/solucoes/web-growth` |
| `/az-solucoes-visuais/` | página informativa secundária ou Home |
| `/az-pesquisas/` | página informativa secundária ou Home |
| `/identidade-visual` | página informativa secundária ou Home |
| `/marketing-digital` | `/solucoes/web-growth` |

Todos os redirects devem ser 301/308 e testados. Não redirecionar todas as URLs indiscriminadamente para a Home.
