# Frameworks Visual — Guia de Imagens para LPs DR Low Ticket
> Knowledge base extraido da re-analise visual de 7 paginas TSL (Times 3 e 4).
> OBRIGATORIO para todos os squads filhos do Toque de Wisky.
> **Atualizado com LILI RULES — insights da pagina de R$500k/mes.**

---

## PREMISSA FUNDAMENTAL

> **O brasileiro no celular SCROLLA olhando as IMAGENS. Ele so PARA pra ler se uma imagem CHAMAR a atencao. A imagem e o HOOK VISUAL. Sem hook visual, a copy genial nunca sera lida.**

> **"Uma imagem fala mais do que mil palavras"** — Esse principio e LITERAL em paginas de low ticket BR. As imagens sao tao ou MAIS importantes que a copy.

---

## 1. SPEC DE IMAGEM OBRIGATORIA POR SECAO

Cada secao da pagina DEVE conter uma imagem que segue este spec. O agente de design (page-generator ou UX designer) DEVE criar/solicitar CADA uma destas imagens ANTES de gerar o HTML.

### 1.1 HERO IMAGE (Prioridade: CRITICA)
```yaml
funcao: "Parar o scroll. Comunicar o mecanismo em 2 segundos SEM texto."
tipo: composicao_fotografica OU ilustracao_transformacao
conteudo_obrigatorio:
  - Visual do RESULTADO prometido
  - Visual do PROBLEMA atual (contraste)
  - OU: Expert central + mini-fotos comparativas
variantes_por_nicho:
  fitness: "Expert treinando + thumbnails ERRADO(vermelho)/CERTO(verde)"
  marketing_b2b: "Tabela de metricas ANTES(vermelho)/DEPOIS(verde) com numeros"
  saude_feminina: "Foto REAL da MESMA pessoa em 2 estados (antes/depois full body) com seta direcional — LILI RULE (R$500k usa foto real, nao ilustracao)"
  educacao_skills: "Expert + exemplos visuais do conteudo (projetos, templates)"
  branding: "Antes/depois de MARCAS reais transformadas"
dimensao: "full-width mobile, 16:9 ou 4:3"
formato: "WebP, max 150KB"
casamento_copy: "A imagem CONFIRMA a headline. Se headline = resultado numerico, imagem = numeros visuais"
como_criar:
  - "Photoshop/Canva: foto do expert PNG + mini-fotos comparativas laterais com labels coloridos"
  - "AI Image: ilustracao de transformacao com seta direcional (esquerda=antes, direita=depois)"
  - "Canva/Figma: tabela visual 2 colunas com numeros grandes (vermelho vs verde)"
regra_georgi: "A imagem do hero DEVE conter o Two-Part Mechanism SEM texto"
```

### 1.2 PROVA SOCIAL / ANTES-DEPOIS (Prioridade: CRITICA)
```yaml
funcao: "Provar que a promessa e REAL com resultados tangiveis"
tipo: grid_fotografico OU screenshots_reais
conteudo_obrigatorio:
  - Minimo 9-12 pares de antes/depois (LILI RULE 1 — correlacao direta entre VOLUME de provas e revenue)
  - Labels coloridos (cor primaria) com "Antes" e "Depois"
  - Legenda CURTA: resultado_numerico + prazo + "sem [objecao]"
  - Diversidade de corpos/idades para AMPLIAR o range de identificacao
variantes_por_nicho:
  fitness: "Fotos reais de corpo (foco na area do resultado) + legenda: 'Perdeu Xkg em Y dias sem Z'"
  marketing_b2b: "Screenshots de dashboard (Meta Ads, GA) com metricas GRIFADAS em amarelo"
  educacao: "Portfolio/projetos de alunos com explicacao de transformacao"
  branding: "Cases visuais de logos/materiais antes e depois"
dimensao: "Grid 3x2 ou 3x1, cada foto max 300x400px"
formato: "WebP, max 80KB por foto"
casamento_copy: "Aparece logo APOS o hero com sub-headline 'Veja resultados reais'"
regra_halbert: "Antes/depois e o P.S. visual — a area mais persuasiva da pagina"
PROIBIDO: "Stock photos, fotos de banco de imagem, resultados nao verificaveis"
```

### 1.3 PROBLEMA / DOR (Prioridade: CRITICA)
```yaml
funcao: "Autodiagnostico visual — o prospect olha e pensa 'ESSE SOU EU'"
tipo: foto_recortada + thought_bubbles
conteudo_obrigatorio:
  - Foto de pessoa no PERFIL do avatar (idade, genero, contexto)
  - Expressao facial de frustacao/duvida (NUNCA sorrindo)
  - 3-4 thought bubbles com dores ESPECIFICAS na linguagem do avatar
variantes_por_nicho:
  fitness: "Jovem magro/gordo confuso na academia + bubbles sobre treino"
  marketing_b2b: "Pessoa estressada no computador + bubbles sobre ROI/vendas"
  saude_feminina: "Mulher cansada + labels apontando sintomas (fadiga, barriga, etc)"
  educacao: "Aluno frustrado + bubbles sobre duvidas tecnicas"
  branding: "Designer frustrado + bubbles sobre falta de resultados"
dimensao: "600px largura, centered"
formato: "PNG (fundo transparente) + overlay de bubbles em CSS/SVG, ou composicao WebP"
casamento_copy: "Headline: 'Voce se sente [DOR]?' + Imagem materializa EXATAMENTE essa dor"
lili_rule_3: "Converter fotos de DOR para PRETO-E-BRANCO. P&B = passado/negativo vs Cor = futuro/positivo. Cria contraste emocional AUTOMATICO."
como_criar:
  - "Selecionar/gerar foto de pessoa no perfil do avatar"
  - "Recortar PNG com fundo transparente"
  - "APLICAR FILTRO GRAYSCALE (P&B) — LILI RULE 3"
  - "Adicionar 3-4 rounded rectangles (baloes) com texto das dores"
  - "Usar icone SVG de rosto pensativo nos bubbles (NUNCA emojis)"
regra_georgi: "DOR precisa de ROSTO — NUNCA represente dor com icones abstratos"
```

### 1.4 MECANISMO / SOLUCAO (Prioridade: ALTA)
```yaml
funcao: "Explicar o COMO de forma visual — transformar complexidade em simplicidade"
tipo: layout_numerado + icones_3d_renderizados OU fotos_contextuais
conteudo_obrigatorio:
  - 3-4 passos com numero GIGANTE (200px+) na cor primaria
  - Titulo em 3-5 palavras maximo por passo
  - ICONE 3D RENDERIZADO por passo (LILI RULE 2) OU foto contextual DIFERENTE
  - Layout alternado (imagem esquerda/texto direita, depois inverte)
lili_rule_2: "Icones 3D renderizados (estilo Blender/C4D sobre fundo claro) nos passos transmitem 'premium' e 'tecnologia'. Flat icons parecem generico."
como_criar_icones_3d:
  - "Midjourney: '3D rendered icon of [ITEM] on light [COR] circular background, modern product style, no text'"
  - "OU usar bibliotecas 3D (Icons8, Flaticon 3D)"
  - "Tamanho: 200x200px, fundo circular tom da cor primaria diluido"
variantes_por_nicho:
  fitness: "Icones 3D de: camera(avaliacao), kettlebell(exercicio), prato(dieta) — LILI PATTERN"
  marketing_b2b: "Screenshots de interface, graficos, dashboards"
  educacao: "Fotos de projetos, exemplos de aplicacao"
  branding: "Exemplos de marcas em cada etapa do framework"
  cientifico: "Infograficos estilo dashboard medico + overlays visuais (termografia, fogo) — ADRIAN PATTERN"
dimensao: "Icones 200x200px OU Fotos 400x300px, numeros 200px font-size"
formato: "WebP ou PNG, max 100KB por icone/foto"
casamento_copy: "Cada passo tem NOME PROPRIETARIO. Ex: 'Passo 1: Cascata Logica'"
```

### 1.5 OFFER STACK / MOCKUPS (Prioridade: CRITICA)
```yaml
funcao: "Tangibilizar o digital — fazer o prospect VER o que vai receber"
tipo: mockup_cluster_3d + lista_valores_riscados + itens_fisicos_simbolicos
conteudo_obrigatorio:
  - Mockup individual para cada modulo/bonus principal
  - CAPA personalizada visivel em cada device
  - Cluster final agrupando TODOS os devices (impressao de volume)
  - Valores riscados em COR CONTRASTANTE ao lado de cada item
  - MOCKUP DE APP/PLATAFORMA se o produto tem app (LILI RULE 4 — eleva perceived value 3-5x)
  - 2-3 itens fisicos simbolicos do nicho no cluster (frutas, kettlebell, livros) — LILI PATTERN
lili_rule_4: "Se o produto tem app ou plataforma, SEMPRE mostrar mockup do app no stack. 'Nao e so PDF/video — tem APP' eleva perceived value drasticamente."
composicao_cluster:
  - "1 laptop central mostrando area de membros/modulo principal"
  - "2 tablets mostrando modulos diferentes"
  - "2 smartphones mostrando bonus + app real"
  - "2-3 itens fisicos/simbolicos do nicho (LILI PATTERN)"
  - "Angulo 3D, posicao de 'fanning/leque'"
dimensao: "Cluster max 800px largura, centrado"
formato: "PNG transparente ou WebP, max 200KB total"
casamento_copy: "O stack visual deve ter ancora minimo 7x. Cada mockup = 1 item do stack = 1 valor riscado"
como_criar:
  - "Smartmockups.com: template de cluster 3D, inserir capas"
  - "Canva: template de mockup + capas personalizadas"
  - "NUNCA usar mockup sem capa real do produto — mockup vazio = perceived value ZERO"
  - "Para 5+ bonus: considerar CARDS INDIVIDUAIS com mockup 3D + badge 'Gratis' (MAXXIMA BIO PATTERN)"
```

### 1.6 BIO / AUTORIDADE (Prioridade: MEDIA)
```yaml
funcao: "Validar a autoridade do expert — quem e essa pessoa e por que confiar"
tipo: foto_profissional_contextual
conteudo_obrigatorio:
  - Expert no AMBIENTE do nicho
  - Expressao confiante (NUNCA pose exagerada)
  - Credenciais visuais se aplicavel (placa, trofeu, jaleco)
variantes_por_nicho:
  fitness: "Na academia, shape visivel, boa iluminacao"
  marketing: "Com placa de conquista monetaria ou em palco"
  saude: "Com jaleco ou no consultorio/clinica"
  educacao: "Ensinando ou com projetos/alunos"
  branding: "No estudio/escritorio com projetos ao fundo"
dimensao: "400x500px ou circular crop 300x300px"
formato: "WebP, max 100KB"
casamento_copy: "Bio com exatamente 2 numeros + 1 credencial ao lado da foto"
```

### 1.7 GARANTIA (Prioridade: MEDIA)
```yaml
funcao: "Reduzir risco percebido no ponto de decisao"
tipo: badge_svg_inline
conteudo_obrigatorio:
  - Selo circular/escudo com "7 DIAS DE GARANTIA"
  - Icones de pagamento: PIX + Cartao + Cadeado
  - Texto "Compra 100% Segura" + "Acesso Imediato"
dimensao: "Selo 120x120px, icones 32x32px, em SVG"
formato: "SVG inline (NUNCA rasterizado — precisa ser escalavel)"
casamento_copy: "SEMPRE logo apos o preco, ANTES do ultimo CTA"
nota_branding: "Seguir brandbook MidasHub — SVG inline, ZERO emojis"
```

### 1.8 CUSTO DA INACAO (Prioridade: ALTA — NOVO, nenhuma pagina tem)
```yaml
funcao: "Criar urgencia visual mostrando o que acontece se o prospect NAO agir"
tipo: comparacao_visual_temporal
conteudo_obrigatorio:
  - Coluna VERDE: resultado aspiracional (se agir agora)
  - Coluna VERMELHA/CINZA: estado atual mantido (se NAO agir)
  - Titulo: "Daqui 6 meses, voce estara AQUI ou AQUI?"
dimensao: "2 colunas, full-width"
formato: "Ilustracao ou foto, WebP max 150KB"
casamento_copy: "Inserir ANTES do CTA final como 'ultimo empurrao'"
nota: "GAP identificado — 0/7 paginas analisadas tem isso. ALTO IMPACTO potencial."
```

### 1.9 POS-COMPRA TIMELINE (Prioridade: ALTA — NOVO, nenhuma pagina tem)
```yaml
funcao: "Reduzir ansiedade do clique — mostrar o que acontece APOS comprar"
tipo: timeline_visual_3_etapas
conteudo_obrigatorio:
  - "Em 2 min: recebe o acesso no email"
  - "Em 30 min: assiste a primeira aula"
  - "Em 72h: aplica e ve primeiros resultados"
dimensao: "Horizontal full-width (3 blocos com setas)"
formato: "SVG inline ou ilustracao, max 100KB"
casamento_copy: "JUNTO ao CTA principal — 'Ao clicar, voce sera redirecionado ao checkout seguro. Em 5 minutos, recebera tudo no seu email.'"
nota: "GAP identificado — 0/7 analisadas tem. Reduz friccao no PONTO de compra."
```

---

## 2. SCROLL TEST (Validacao Obrigatoria)

Antes de publicar qualquer pagina, executar o **Scroll Test**:

> Scrollar a pagina INTEIRA sem ler UMA palavra. Apenas olhando as imagens, o prospect DEVE entender:

| # | Mensagem Visual | Imagem Responsavel |
|---|----------------|-------------------|
| 1 | "Existe um resultado incrivel" | Hero (transformacao/comparacao) |
| 2 | "Pessoas reais conseguiram" | Prova (antes/depois, screenshots) |
| 3 | "Eu estou sofrendo com isso agora" | Dor (rosto + thought bubbles) |
| 4 | "Existe um caminho simples" | Mecanismo (passos numerados + fotos) |
| 5 | "Vou receber MUITA coisa" | Stack (mockups cluster) |
| 6 | "O preco e ridiculo" | Preco (ancora riscada + preco grande) |
| 7 | "Quem ensina sabe o que faz" | Bio (expert contextual) |
| 8 | "Nao tem risco" | Garantia (selo + badges) |

**Se qualquer mensagem NAO for comunicada visualmente, a pagina tem um GAP que DEVE ser corrigido.**

---

## 3. PALETA DE CORES POR NICHO (Imagens + Pagina)

| Nicho | Fundo Principal | Cor Destaque | CTA | Errado/Negativo | Certo/Positivo |
|-------|----------------|-------------|-----|----------------|---------------|
| Fitness/Saude | #0d1117 (preto) | #39ff14 (neon) | #22c55e (verde) | #ef4444 (vermelho) | #22c55e (verde) |
| Marketing/B2B | #f0f9ff (azul claro) | #1e40af (azul) | #22c55e (verde) | #ef4444 | #22c55e |
| Educacao/Branding | #1A1A2E (azul escuro) | #6C3CE1 (roxo) | #22c55e (verde) | #ef4444 | #22c55e |
| Saude Feminina | #0a0a0a (preto) | #0d9488 (teal) | #f97316 (laranja) | #ef4444 | #22c55e |

---

## 4. LILI RULES — Insights da Pagina de R$500k/mes

> Estas 4 regras foram EXCLUSIVAMENTE identificadas na pagina da Lili, que gera R$500k/mes.
> Sao diferenciais de RECEITA, nao apenas de design.

### LILI RULE 1: Volume de Prova Visual = Revenue
- Minimo **9-12 pares** de antes/depois (nao 3-6)
- Cada par adicional REDUZ a objecao "sera que funciona pra mim?"
- Diversidade de corpos/idades amplia o range de identificacao
- Correlacao direta: Lili (12+ pares) = R$500k vs Menega (6 pares) = menos

### LILI RULE 2: Icones 3D nos Passos = Perceived Premium
- Usar icones 3D renderizados (estilo Blender/C4D) nos passos do mecanismo
- Flat icons = generico. 3D icons = premium, moderno, tecnologia
- Gerar: `"3D rendered icon of [ITEM] on light [COR] circular background, modern product style"`

### LILI RULE 3: P&B para Dor + Cor para Resultado
- Converter TODAS as imagens da secao de dor para preto-e-branco
- P&B = passado/negativo vs Cor = futuro/positivo
- Cria contraste emocional AUTOMATICO sem esforco cognitivo

### LILI RULE 4: App/Plataforma no Stack = Value Multiplier
- Se o produto tem app ou plataforma, SEMPRE mostrar mockup no stack
- "Nao e so PDF/video — tem APP" eleva perceived value 3-5x
- Se nao tem app real, mostrar "area de membros" no mockup do celular

---

## 5. REGRAS COMPLEMENTARES (Adrian + Maxximas)

### ADRIAN RULE: Metafora Visual para Mecanismo Cientifico
- Para nichos com mecanismo cientifico/abstrato, usar OVERLAYS VISUAIS
- Exemplos: termografia, efeito de fogo, dashboard medico, raio-X, infograficos
- Transforma conceitos INVISIVEIS (hormonios, inflamacao) em algo TANGIVEL

### MAXXIMA BIO RULE: Borrowed Authority para B2B
- Para nichos B2B/marketing, fotos de INFLUENCERS do nicho > antes/depois
- 3-5 fotos circulares + quote/depoimento
- O prospect valida pela PESSOA, nao pelo resultado

### MAXXIMA KIT RULES:
- **Pattern Interrupt:** Paleta DIFERENTE do padrao do nicho = destaque visual
- **Exemplos por Nicho:** Se produto multi-nicho, criar grade visual com exemplos REAIS por nicho

---

## 6. RANKING VISUAL — 7 PAGINAS ANALISADAS

| # | Pagina | Revenue | Score Visual | Diferencial Principal |
|---|--------|---------|-------------|----------------------|
| 1 | **Lili** | R$500k/mes | **9.7** | 12+ antes/depois, icones 3D, P&B para dor, APP mockup |
| 2 | **Menega** | Alto | **9.3** | Pattern ERRADO/CERTO no hero, thought bubbles |
| 3 | **Maxxima Kit** | Medio-Alto | **9.1** | Pattern interrupt roxo, exemplos por nicho |
| 4 | **Maxxima T** | Medio-Alto | **8.9** | Tabela ROI numerica, dashboard screenshots |
| 5 | **Adrian** | Medio | **8.7** | Metafora termografica, infograficos cientificos |
| 6 | **Maxxima Bio** | Medio | **8.6** | Borrowed authority, cards individuais |
| 7 | **Mari** | Medio | **8.2** | Ilustracao para conceitos abstratos |

---

## 7. CHECKLIST VISUAL COMPLETO (26 itens — inclui LILI RULES)

### COPY + IMAGEM (6):
- [ ] Hero: Two-Part Mechanism visual (foto real MESMA pessoa em 2 estados)
- [ ] Prova: **9-12 pares** de antes/depois COM legendas (numero+prazo+"sem") **(LILI RULE 1)**
- [ ] Dor: rosto humano + thought bubbles **em P&B** **(LILI RULE 3)**
- [ ] Mecanismo: passos com **icones 3D renderizados** **(LILI RULE 2)**
- [ ] Bio: expert no contexto do nicho
- [ ] Scroll Test: story visual passa em 8/8 mensagens

### OFERTA + IMAGEM (6):
- [ ] Mockups com capas reais dos modulos
- [ ] Cluster 3D agrupando devices + itens fisicos simbolicos
- [ ] **Mockup de APP/plataforma** no stack **(LILI RULE 4)**
- [ ] Valores riscados em cor contrastante
- [ ] Preco 52px+ cor destaque
- [ ] Parcela visivel

### DESIGN + IMAGEM (8):
- [ ] Paleta do nicho aplicada
- [ ] **P&B para secao de dor, COR para resultado** **(LILI RULE 3)**
- [ ] Fundo alternado escuro/claro
- [ ] CTA contrastante
- [ ] Trust badges SVG colados ao CTA
- [ ] Full-width no mobile
- [ ] Imagens nitidas em 375px
- [ ] Pattern interrupt se nicho saturado **(MAXXIMA KIT RULE)**

### UX + IMAGEM (6):
- [ ] 1+ elemento visual por secao
- [ ] < 100KB WebP + lazy loading
- [ ] Alt text descritivo
- [ ] Custo da Inacao visual
- [ ] Timeline Pos-Compra
- [ ] Exemplos por nicho se produto multi-nicho **(MAXXIMA KIT RULE)**

---

*Knowledge consolidado pelo Time 3 + Time 4 para integracao no Toque de Wisky*
*Versao: 2.0.0 | Data: 2026-03-31 | Atualizado com Lili Rules (R$500k) + 4 paginas adicionais*
