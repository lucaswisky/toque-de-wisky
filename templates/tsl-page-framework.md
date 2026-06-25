# TSL Page Framework — Template Padrao Toque de Wisky

> **Versao:** 2.5
> **Tipo:** Low-ticket Direct Response (ate R$97)
> **Approach:** MOBILE-FIRST (375px base)
> **Principio:** Menos texto, mais impacto visual. Cada secao deve caber em 1-2 telas de celular.
> **Referencia HTML (gold standard):** `squads/Yoshinori/outputs/pages/tsl.html`
> **Referencia HTML (alternativa):** `squads/Medina/outputs/pages/tsl.html`
> **Visual Assets Framework:** `templates/visual-assets-framework.md` (OBRIGATORIO)

---

> **HIERARQUIA DE DOCUMENTOS (REGRA INVIOLAVEL):**
> 1. `rules/landing-page-rules.md` = LEI SUPREMA (aplica-se a TODA LP do Toque de Wisky)
> 2. Este template (`tsl-page-framework.md`) = IMPLEMENTACAO DETALHADA para TSL
> 3. Se o manifesto de regras definir algo que este template nao cobre, a REGRA PREVALECE.
> 4. Se houver conflito entre os dois, a REGRA PREVALECE.
> 5. Este template ja INCORPORA todas as regras do manifesto (v2.5). Se o manifesto for atualizado no futuro, as novas regras se aplicam automaticamente.

---

## CHANGELOG v2.5

- **Unificacao com Manifesto de Regras** (`rules/landing-page-rules.md`):
  - Absorvidos 7 elementos do manifesto que faltavam neste template
  - Adicionada clausula de hierarquia no topo
  - Ordem explicita da 1a dobra (6 elementos numerados)
  - Sobrancelha = urgencia imediata + max 1 linha mobile
  - Frase Segmentadora com prova social embutida
  - Secao de Dor com 2 abordagens visuais (foto central OU 4-6 fotos)
  - Stack Resumo como imagem obrigatoria
  - Bio do Expert com angulo fotografico especifico
  - Pacto WebP: PROIBIDO PNG/JPG no deploy

## CHANGELOG v2.4

- **2 Carrosseis de Social Proof Obrigatorios (CRITICO):**
  - **Carrossel #1 (pos-hero):** Titulo "O Que Falam Sobre o Metodo" — posicionado logo apos a 1a dobra (hero/expert quote). Carrossel horizontal de screenshots de depoimentos em imagens (prints WhatsApp, Instagram DM, comentarios). Minimo 3 slides.
  - **Carrossel #2 (pos-oferta):** Titulo "Este Tipo de Coisa Pode Acontecer Com Voce" — posicionado logo apos a secao de preco/oferta e CTA. Carrossel com prova social/resultado visual sem antes/depois explicito. Minimo 3 slides.
  - Ambos carrosseis usam `.ba-carousel-section` com navegacao por setas SVG, track flexbox com translateX JS
  - Disclaimer legal obrigatorio: "Os depoimentos/resultados acima sao experiencias pessoais e nao garantem resultados iguais."
  - **Referencia de implementacao:** `squads/Medina/outputs/pages/tsl.html` (Secoes 4B e 17B)
  - **NEM a LP Long NEM a LP Short podem ser geradas sem estas 2 secoes**

## CHANGELOG v2.3

- **Yoshinori Gold Standard:** Todas as paginas devem seguir o padrao de qualidade, estrutura e volume de imagens da implementacao Yoshinori (`squads/Yoshinori/outputs/pages/tsl.html`)
- **Visual Assets Framework:** Novo template obrigatorio `templates/visual-assets-framework.md` define os 18+ ativos visuais minimos, promptbook, Scroll Test e 4 Lili Rules
- **Integracao Visual Obrigatoria:** Copy e imagens devem ser construidos JUNTOS na mesma fase. O casamento copy-imagem por secao deve ser documentado no `visual-assets-spec.md`
- **Offer Cards com Thumbnail:** Cada item do offer stack requer imagem propria 80x80px (NAO tabela de texto)
- **Jornada com Background Image:** Cards de jornada OBRIGATORIAMENTE com `background-image` + overlay gradient (NAO cards solidos)
- **Mecanismo com Icones 3D Individuais:** Cada passo do mecanismo tem icone 3D proprio 80x80px dentro do card
- **Secao Custo da Inacao:** OBRIGATORIA — split visual verde/vermelho (se agir vs nao agir)
- **Secao 3 Opcoes:** OBRIGATORIA — Ignorar / Tentar Sozinho / Comecar Protocolo
- **Post-Compra Timeline:** Visual com SVG icons + setas entre steps

## CHANGELOG v2.2

- **CTA Single-Line:** Texto do botao OBRIGATORIO em 1 linha (mobile e desktop). CSS: `white-space: nowrap` + `font-size: clamp(13px, 3.8vw, 16px)` para escalar automaticamente. NUNCA quebrar texto do CTA em 2 linhas.
- **Hero — Imagem de Alto Impacto:** Adicionada imagem obrigatoria entre sub-headline e CTA no hero. Container `.hero-prova-visual` com max-width 480px, max-height 340px, object-fit cover. Legenda/disclaimer obrigatorio. (Alinhamento com implementacao Medina)
- **Carrossel Antes/Depois #2:** Nova secao 17B entre Bio Expert e FAQ (v2.1)
- **Botoes CTA:** Verde com efeito 3D de profundidade (gradient `#2ecc71`->`#27ae60` + `border-bottom: 4px solid #1e8449`)
- **Texto CTA padrao:** Texto unificado em todos os botoes, uma linha no mobile
- **Carrossel Antes/Depois:** Nova secao entre expert quote e problema
- **Jornada:** Cards com imagem de fundo (3 cards, nao timeline)
- **Garantia:** 7 dias com referencia ao Art. 49 do CDC. Icone SVG shield (sem imagem de selo)
- **Infografico:** Sem border-radius, background unificado com a secao
- **Icones:** SVG inline obrigatorio (PROIBIDO usar emojis — regra de branding MidasHub)
- **Sticky CTA:** Removido (nao usar)
- **Precos dos bonus:** Estilo strikethrough (risco cortando o valor)
- **Social Proof Bar:** Removida (dados integrados em outros locais)

---

## REGRAS FUNDAMENTAIS

### R1. Mobile-First Obrigatorio
- CSS base = 375px (iPhone SE/mini)
- Breakpoints ascendentes: 768px (tablet), 1024px (desktop)
- NUNCA desktop-first com overrides mobile

### R2. Densidade de Texto
- **Headlines:** Maximo 15 palavras
- **Sub-headlines:** Maximo 25 palavras
- **Paragrafos:** Maximo 3 linhas no mobile (60 palavras)
- **Secoes:** Maximo 2 telas de scroll no mobile

### R3. Imagens Obrigatorias (LEIA visual-assets-framework.md)
- Cada secao DEVE ter pelo menos 1 elemento visual DEDICADO
- Minimo 18 ativos visuais por pagina (ver `templates/visual-assets-framework.md`)
- PROIBIDO reutilizar mesma imagem em secoes diferentes
- Imagens com `max-width: 100%` e `height: auto`
- Lazy loading em imagens abaixo do fold
- Casamento copy-imagem documentado no `visual-assets-spec.md`
- O Scroll Test (8 mensagens visuais SEM ler texto) e gate BLOQUEANTE

### R4. CTA Distribution
- Minimo **5 CTAs** distribuidos ao longo da pagina
- Regra: 1 CTA a cada 2-3 secoes de conteudo
- CTA sempre com sub-texto de reforco abaixo do botao

### R5. Sem Emojis
- PROIBIDO usar emojis em qualquer lugar (regra branding)
- Usar SVG inline para todos os icones
- Referencia de icones: Feather Icons / Heroicons (stroke-based)

### R6. Pacto WebP (OBRIGATORIO)
- PROIBIDO PNG e JPG no deploy final
- TODAS as imagens DEVEM ser convertidas para `.webp`
- Cada imagem < 100KB apos conversao
- Redimensionar para tamanho real de exibicao (2x retina max)
- Google Fonts com `display=swap` e `media="print"` onload
- Pagina completa deve carregar em < 1.8s no 3G
- Referencia: `scripts/enforce-webp.sh`

---

## ESTRUTURA DE PAGINA

### BLOCO 1 — ABERTURA (Secoes 1-4B)

#### SECAO 1: HERO

**ORDEM OBRIGATORIA DA PRIMEIRA DOBRA (6 elementos nesta sequencia EXATA):**
1. **Sobrancelha (Eyebrow):** Frase de URGENCIA IMEDIATA — uppercase, cor primaria. Max 1 linha no mobile. Deve fazer o avatar NAO querer abandonar a pagina. Ex: "Oferta encerra em XX:XX"
2. **Headline (H1):** UPPERCASE, max 15 palavras, max 3 linhas no mobile. Direta e relacionada EXCLUSIVAMENTE com a TRANSFORMACAO prometida. Palavras de DOR ou DESEJO em destaque (cor accent, negrito ou marca-texto).
3. **Subheadline:** Max 25 palavras. Deve trazer PLAUSIBILIDADE a promessa da headline. Deve citar o Mecanismo Unico ou o nome do metodo.
4. **Hero Image:** Imagem de alto impacto (prova visual):
   - Container `.hero-prova-visual` com `max-width: 480px; margin: 0 auto 28px`
   - Imagem: `max-height: 340px; object-fit: cover; object-position: top center`
   - Legenda/disclaimer obrigatorio abaixo da imagem
   - Referencia: implementacao Medina (`squads/Medina/outputs/pages/tsl.html`)
5. **Frase Segmentadora:** Prova social embutida SEM numeros inteiros exatos. Ex: "Mais de 350 medicos plantonistas ja testaram" (NAO "400 medicos").
6. **CTA 1:** Botao verde com profundidade 3D

- Background: imagem lifestyle ou gradiente com textura
- Trust badges com SVG icons inline (Compra Segura, Garantia 7 Dias, Acesso Imediato)

#### SECAO 2: PROVA VISUAL
- Prova visual aspiracional ou social proof sem comparacao antes/depois
- Imagens com CSS crop (`object-fit: cover; object-position: top center`)
- Disclaimer legal obrigatorio

#### SECAO 3: EXPERT QUOTE
- Background escuro
- Citacao do expert (max 40 palavras)
- Assinatura: Nome + Titulo/Credencial

#### SECAO 4B: CARROSSEL SOCIAL PROOF #1 — "O Que Falam Sobre o Metodo" (OBRIGATORIA v2.4)
- **Posicao:** IMEDIATAMENTE apos a 1a dobra (Hero + Expert Quote)
- **Titulo padrao:** "O Que Falam Sobre o Metodo"
- **Conteudo:** Carousel de prints/screenshots de depoimentos reais (WhatsApp, Instagram, comentarios)
- **Minimo:** 3 slides de imagens de prova social
- **Estrutura HTML:** `.ba-carousel-section` > `.ba-carousel` > `.ba-track` > `.ba-slide img`
- Setas de navegacao em SVG (circulos com chevron)
- JavaScript `moveCarousel(dir)` para navegacao
- Disclaimer legal na parte inferior
- CTA verde abaixo do carrossel
- **GATE BLOQUEANTE:** Nenhuma pagina deve ser gerada sem esta secao

### BLOCO 2 — PROBLEMA E MECANISMO (Secoes 5-8)

#### SECAO 5: PROBLEMA (DOR)
- Background claro
- **ABORDAGEM VISUAL (escolher UMA das opcoes abaixo):**
  - **Abordagem A:** 1 foto central gigante demonstrando a DOR MAIS PROFUNDA do avatar, com varios baloes de fala/pensamento ao redor remetendo as dores. A imagem deve transmitir tristeza, dor e desconforto.
  - **Abordagem B:** 4 a 6 fotos independentes, onde CADA UMA remete a uma dor profunda do avatar. Cada imagem com cenario que transmita desconforto e que case com o texto da dor citada.
- Lista de frustracoes com icone SVG "X" vermelho (nao emoji)
- Frase de fechamento em destaque

#### SECAO 7: MECANISMO
- Background: `#111111` (cor unica, unificada)
- Badge "O Fenomeno Revelado" em destaque
- Infografico: `border-radius: 0` (sem bordas arredondadas)
- Eixos explicativos em cards com `border-left: 4px solid var(--accent)`
- Comparativo "metodo antigo vs novo" com strikethrough

#### SECAO 8: CTA BAR #2

### BLOCO 3 — JORNADA E TRANSFORMACAO (Secoes 9-12)

#### SECAO 9: JORNADA (REDESENHADA v2.2)
- **Cards com imagem de fundo OBRIGATORIA** (nao timeline, nao cards solidos)
- 3 cards: fase inicial, fase intermediaria, fase de conquista (nomes variam por nicho)
- Cada card DEVE ter:
  - `background-image: url(...)` com foto real representando a fase da jornada
  - Overlay gradient escuro para legibilidade: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.2) 100%)`
  - `background-size: cover; background-position: center;`
  - Texto posicionado na parte inferior do card sobre o overlay
  - `border-radius: 16px; overflow: hidden;`
- Quando imagens reais nao estiverem disponiveis, usar placeholder gradients tematicos com nota `[TROCAR: descricao da foto ideal]`
- Min-height: 280px mobile, 320px desktop
- Mobile: empilhados (gap 16px). Desktop: lado a lado (3 colunas)
- **Referencia visual:** Squad Medina `tsl.html` Secao 9

#### SECAO 11: OFFER STACK
- Cards com icones SVG inline (nao emojis)
- Cada item do stack com thumbnail 80x80px (NAO tabela de texto)
- Precos dos bonus com **text-decoration: line-through** (strikethrough)
- Frase de ancoragem OBRIGATORIA: "No total tudo deveria custar R$XXX,XX. Mas hoje voce tem acesso ao metodo completo por apenas:"
- **STACK RESUMO (imagem OBRIGATORIA):** Imagem unica agrupando TODOS os mockups de bonus e entregaveis. Deve criar sensacao de ALTO VOLUME de entrega. Posicao: ENTRE a frase de ancoragem e o bloco de preco.
- PROIBIDO usar padrao "De R$XXX / Por R$YY" simples. A ancoragem ja foi feita na frase, NAO repetir no bloco de preco.
- PROIBIDO omitir o mockup cluster (Stack Resumo) entre a frase e o preco.

#### SECAO 12: CTA BAR #3

#### SECAO 12B: FASCINATIONS (OBRIGATORIA — Minimo 15 bullets)
- **Posicao:** Apos Offer Stack e CTA, antes do Preco
- **Objetivo:** Gerar curiosidade IRRESISTIVEL sobre o conteudo do produto
- **Formato:** Bullets cegos (revelam beneficio, escondem mecanismo)
- **Minimo OBRIGATORIO:** 15 fascinations
- **Template de preenchimento (o agente DEVE preencher todos os 15):**
  1. O [elemento misterioso] que [beneficio especifico sem revelar como]...
  2. Por que [crenca popular] esta ERRADO — e o que [resultado real] quando voce [acao correta]...
  3. A tecnica de [XX] minutos que [promessa de resultado]...
  4. O erro #1 que [percentual] das pessoas cometem ao [acao do nicho] (pagina X)...
  5. Como [autoridade/celebridade] [conseguiu resultado] sem [metodo obvio que nao funciona]...
  6. [Numero especifico] [elementos/ingredientes/passos] que [transformacao] em [tempo]...
  7. A verdade sobre [mito do nicho] que [consequencia de nao saber]...
  8. Por que [solucao popular] pode estar [consequencia negativa] (e o que fazer no lugar)...
  9. O segredo de [profissao/grupo] para [resultado desejado] que [razao de ser desconhecido]...
  10. Como eliminar [dor especifica] em [tempo] usando apenas [recurso simples]...
  11. [Pergunta provocativa sobre o nicho]? A resposta na pagina X vai te surpreender...
  12. O [metodo/protocolo] de [origem] que [resultado] — e por que [razao de ser ignorado]...
  13. [Numero] sinais de que [problema] esta [piorando] — e como reverter cada um...
  14. A combinacao [elemento A] + [elemento B] que [resultado potencializado]...
  15. O que [grupo de autoridade] nao te conta sobre [tema do nicho] (e por que)...
- **Regra:** CADA fascination deve ter especificidade (numeros, nomes, paginas, tempos)
- **PROIBIDO:** Fascinations genericas tipo "Dicas para melhorar sua vida"

### BLOCO 4 — PRECO E GARANTIA (Secoes 13-16)

#### SECAO 13: PRECO
- Comparacoes de custo com icone SVG "X"
- Preco grande centralizado
- Daily breakdown
- **Parcelas: calcular corretamente (ex: 8x para low-ticket)**

#### SECAO 14: GARANTIA (ATUALIZADA v2.0)
- **7 dias** (nao 15)
- Icone SVG shield (nao imagem de selo)
- Texto referenciando **Art. 49 do Codigo de Defesa do Consumidor**
- Sem mencionar "acordo" ou "condicoes" — garantia incondicional

#### SECAO 15: DEPOIMENTOS
- Cards com avatar inicial + texto + detalhes
- Aspas decorativas

#### SECAO 16: CTA BAR #4

### BLOCO 5 — AUTORIDADE E FECHAMENTO (Secoes 17-22)

#### SECAO 17: BIO DO EXPERT
- **Foto OBRIGATORIA:** Angulo fechado (da barriga/cintura para cima), rosto NITIDO e bem enquadrado.
  - Se expert REAL: usar foto do proprio expert (NUNCA gerar por IA)
  - Se expert FICTICIO: gerar com IA mas NAO pode parecer IA — deve parecer uma pessoa REAL, fotografica, sem brilhos/texturas plasticas de IA generica.
- Galeria complementar (fotos em contexto do nicho)
- Stats de impacto (numeros concretos)

#### SECAO 17B: CARROSSEL SOCIAL PROOF #2 — "Este Tipo de Coisa Pode Acontecer Com Voce" (OBRIGATORIA v2.4)
- **Posicao:** IMEDIATAMENTE apos a secao de preco/oferta + CTA (antes do FAQ ou Bio)
- **Titulo padrao:** "Este Tipo de Coisa Pode Acontecer Com Voce"
- **Conteudo:** Carousel com prova social/resultado visual sem antes/depois explicito
- **Minimo:** 3 slides de imagens de transformacao (diferentes do carrossel #1)
- **Estrutura HTML:** `.ba-carousel-section` > `#baCarousel2` > `#baTrack2` > `.ba-slide img`
- Navegacao INDEPENDENTE do carrossel #1 (track ID e JS separados: `moveCarousel2(dir)`)
- Disclaimer legal obrigatorio
- **Regra de distribuicao:** Carrossel #1 = prints de depoimentos/social proof. Carrossel #2 = resultados visuais/social proof sem antes/depois explicito. NAO misturar os tipos.
- **GATE BLOQUEANTE:** Nenhuma pagina deve ser gerada sem esta secao

#### SECAO 18: FAQ ACCORDION
- Minimo 8 perguntas
- Accordion com seta SVG

#### SECAO 20: FRAMEWORK 3 OPCOES
- 3 cards: Ignorar, Tentar Sozinho, Comecar o Protocolo
- Opcao 3 visualmente destacada

#### SECAO 21: CTA FINAL
- Background: `linear-gradient(135deg, var(--primary), var(--primary-dark))`
- **Botao verde** (herda estilo global — NAO usar amber/accent)
- 3 P.S. blocos

#### SECAO 22: FOOTER

---

## CSS ARCHITECTURE (Mobile-First) — v2.0

### Variaveis
```css
:root {
  --primary: #E05A6D;
  --primary-dark: #c0485a;
  --secondary: #F5E6D3;
  --accent: #E8A830;
  --dark: #1a1a1a;
  --light: #ffffff;
  --text: #333333;
  --text-light: #ffffff;
  --font-heading: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --container-max: 960px;
  --border-radius: 12px;
  --btn-radius: 200px;
}
```

### CTA Button (PADRAO v2.2)
```css
.cta-btn {
  display: block;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 18px 24px;
  font-size: clamp(13px, 3.8vw, 16px); /* ESCALA para caber em 1 linha no mobile */
  font-weight: 700;
  text-transform: uppercase;
  text-align: center;
  white-space: nowrap; /* OBRIGATORIO: texto SEMPRE em 1 linha */
  border-radius: var(--btn-radius);
  background: linear-gradient(180deg, #2ecc71 0%, #27ae60 100%);
  color: #ffffff;
  text-decoration: none;
  border: none;
  border-bottom: 4px solid #1e8449;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(39,174,96,0.4), 0 2px 4px rgba(0,0,0,0.15);
  line-height: 1.2;
}
.cta-btn:hover {
  background: linear-gradient(180deg, #27ae60 0%, #1e8449 100%);
  transform: translateY(-2px);
}
.cta-btn:active {
  transform: translateY(1px);
  border-bottom-width: 2px;
}
```

### Breakpoints
```css
/* Tablet 768px+ */
@media (min-width: 768px) {
  .cta-btn { width: auto; padding: 21px 48px; font-size: 22px; }
}

/* Desktop 1024px+ */
@media (min-width: 1024px) {
  .cta-btn { font-size: 20px; padding: 20px 40px; }
}
```

---

## ANTI-PATTERNS (NUNCA FAZER)

1. PROIBIDO usar emojis (usar SVG inline)
2. PROIBIDO paragrafos com mais de 3 linhas no mobile
3. PROIBIDO secao sem elemento visual
4. PROIBIDO CTA apenas no topo e no final
5. PROIBIDO desktop-first com overrides mobile
6. PROIBIDO botao amarelo/amber no CTA (sempre verde)
7. PROIBIDO sticky CTA no mobile
8. PROIBIDO border-radius no infografico
9. PROIBIDO garantia maior que 7 dias sem validacao legal
10. PROIBIDO FAQ com menos de 8 perguntas
11. PROIBIDO texto do CTA que quebre em 2 linhas (mobile ou desktop) — usar `white-space: nowrap` + `font-size: clamp()`
12. PROIBIDO gerar pagina HTML (Long ou Short) SEM os 2 carrosseis de social proof (Carrossel #1 pos-hero + Carrossel #2 pos-oferta)

---

*Template padrao Toque de Wisky para paginas de vendas TSL (Low-Ticket Direct Response)*
*Baseado na implementacao Medina TSL validada + framework Q48 + otimizacoes Hormozi*
*Versao 2.0 — 2026-03-24*
