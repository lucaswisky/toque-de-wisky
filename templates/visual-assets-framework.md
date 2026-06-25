# Visual Assets Framework — Template Obrigatorio Toque de Wisky v3.0

> **Versao:** 1.0
> **Status:** OBRIGATORIO — GATE BLOQUEANTE (Fase 3c)
> **Referencia de implementacao:** `squads/Yoshinori/outputs/visual/visual-assets-spec.md`
> **HTML de referencia (gold standard):** `squads/Yoshinori/outputs/pages/tsl.html`

---

## REGRA ABSOLUTA

**NENHUMA pagina HTML sera gerada sem que TODOS os ativos visuais listados
aqui estejam criados e aprovados. A Fase 7 (HTML) depende da Fase 3c (Visual)
como pre-requisito BLOQUEANTE.**

A pagina da Lili (R$500k/mes) provou: imagens vencem copy em revenue real.
Copy ficou em 4o lugar (7.2/10); Visual ficou em 1o (9.7/10).

---

## ATIVOS VISUAIS OBRIGATORIOS — Minimo 18 Imagens

### Grupo 1: Imagens de Contexto (7 ativos raster)

| # | Ativo | Arquivo | Secao da LP | Regra |
|---|-------|---------|-------------|-------|
| 1 | **Hero Image** (antes/depois split OU transformacao OU produto hero) | `hero-image.png` | HERO | Lili Rule 3: lado P&B (antes) + lado cor (depois) |
| 2 | **Dor em P&B** (pessoa frustrada + thought bubbles) | `pain-image-bw.png` | DOR/PROBLEMA | OBRIGATORIO grayscale. "ESSE SOU EU" |
| 3 | **Offer Stack Cluster** (devices + itens fisicos) | `offer-stack-cluster.png` | STACK DE OFERTA | Lili Rule 4: tangibilizar digital |
| 4 | **App/Product Mockup** (iPhone/iPad com interface do produto) | `app-mockup.png` | STACK DE OFERTA | Lili Rule 4: perceived value 3-5x |
| 5 | **Bio do Expert** (foto contextual — consultorio/lab/campo) | `bio-photo.png` | AUTORIDADE | Context shot: "essa pessoa VIVE o que ensina" |
| 6 | **Custo da Inacao** (split verde vs vermelho, se agir vs nao agir) | `cost-of-inaction.png` | CUSTO DA INACAO | CLOSER step O: projecao visual do futuro |
| 7 | **Infografico do Mecanismo** (panoramico — OPCIONAL se icones 3D individuais existirem) | `mechanism-infographic.png` | MECANISMO | Resumo visual do processo completo |

### Grupo 2: Icones 3D do Mecanismo (3-4 ativos individuais)

| # | Ativo | Arquivo | Secao | Regra |
|---|-------|---------|-------|-------|
| 8 | Icone Passo 1 do Mecanismo | `mec-step1.png` | MECANISMO | Lili Rule 2: icones 3D renderizados |
| 9 | Icone Passo 2 do Mecanismo | `mec-step2.png` | MECANISMO | 80x80px no card, com `border-radius: 12px` |
| 10 | Icone Passo 3 do Mecanismo | `mec-step3.png` | MECANISMO | Cor dominante: accent do nicho |
| 11 | Icone Passo 4 do Mecanismo (se aplicavel) | `mec-step4.png` | MECANISMO | Mesmo estilo visual dos outros |

### Grupo 3: Cards de Jornada (3 ativos background)

| # | Ativo | Arquivo | Secao | Regra |
|---|-------|---------|-------|-------|
| 12 | Jornada Fase 1 (inicio/base) | `jornada-fase1.png` | JORNADA | Background de card com overlay escuro |
| 13 | Jornada Fase 2 (progressao) | `jornada-fase2.png` | JORNADA | min-height: 280px mobile |
| 14 | Jornada Fase 3 (conquista/resultado) | `jornada-fase3.png` | JORNADA | Foto lifestyle aspiracional |

### Grupo 4: Thumbnails de Produto no Offer Stack (1 por produto)

| # | Ativo | Arquivo | Secao | Regra |
|---|-------|---------|-------|-------|
| 15 | Thumbnail Produto Principal | `prod-principal.png` | OFFER STACK | 80x80px no card com `object-fit: cover` |
| 16 | Thumbnail Bonus 1 | `prod-bonus1.png` | OFFER STACK | Cada produto tem imagem propria |
| 17 | Thumbnail Bonus 2 | `prod-bonus2.png` | OFFER STACK | Mockup de ebook/video/planilha |
| 18 | Thumbnail Bonus 3 | `prod-bonus3.png` | OFFER STACK | Nao reutilizar imagem generica |

### Grupo 5: SVG Inline (criados direto no HTML — NAO sao arquivos)

| # | Ativo | Tipo | Secao |
|---|-------|------|-------|
| 19 | Selo Garantia (shield + check) | SVG inline | GARANTIA |
| 20 | Trust Badges (PIX, cartao, cadeado) | SVG inline | CTA |
| 21 | Timeline Pos-Compra (circulos + setas) | SVG inline | POS-COMPRA |
| 22 | Setas FAQ (chevron) | SVG inline | FAQ |

---

## CASAMENTO COPY-IMAGEM (Obrigatorio para cada secao)

Cada secao do HTML DEVE ter uma imagem que comunica a mensagem **SEM LER O TEXTO**.
A spec `visual-assets-spec.md` de cada squad deve documentar este casamento:

```markdown
### [Numero]. [NOME DA SECAO]
- **Copy:** "[Headline da secao]"
- **Imagem:** [Descricao do que a imagem mostra]
- **Funcao:** [O que o visitante entende ao VER a imagem sem ler]
```

---

## SCROLL TEST (8 Mensagens Visuais — Gate Obrigatorio)

| # | Mensagem (SEM ler texto) | Ativo Visual Responsavel |
|---|--------------------------|--------------------------|
| 1 | "Existe um resultado incrivel" | Hero image (transformacao) |
| 2 | "MUITAS pessoas conseguiram" | Proof grid / depoimentos |
| 3 | "Eu SOFRO com isso agora" | Pain image P&B |
| 4 | "Existe um caminho simples" | Icones 3D do mecanismo |
| 5 | "Vou receber MUITA coisa" | Offer Stack Cluster + App Mockup |
| 6 | "O preco e ridiculo" | Tipografia preco (no HTML) |
| 7 | "Quem ensina sabe o que faz" | Bio contextual do expert |
| 8 | "Nao tem risco" | SVG garantia + CDC |

**CRITERIO:** 8/8 deve PASSAR. Se qualquer item falhar, a pagina NAO avanca.

---

## 4 LILI RULES (Mandatorias)

### Rule 1: Proof Grid
- Minimo 9-12 provas visuais/social proof com legendas numericas
- Se nao houver fotos reais, usar depoimentos textuais como fallback

### Rule 2: Icones 3D Renderizados
- CADA passo do mecanismo tem icone 3D individual (NAO flat icon)
- Formato: 80x80px no card, com sombra e profundidade

### Rule 3: Dor em Preto e Branco
- TODA imagem de dor/problema DEVE ser grayscale
- Imagens de resultado/conquista DEVEM ser em cores vibrantes
- Contraste emocional: P&B (dor) → Cor (solucao)

### Rule 4: App/Product Mockup
- Stack de oferta DEVE conter mockup de device (iPhone/iPad/laptop)
- "Nao e so video, tem plataforma" = perceived value 3-5x
- Mockup com interface realista (checklist, progresso, receitas, etc.)

---

## PROMPTBOOK — Padrao de Prompts para Geracao de Imagens

### Prompt Hero (Antes/Depois Split)
```
Fotografia profissional split screen — lado esquerdo em preto e branco mostrando
[AVATAR frustrado/a com PROBLEMA], lado direito em cores vibrantes mostrando
[AVATAR feliz/confiante com RESULTADO]. Transicao suave no centro.
Iluminacao profissional de estudio. Estilo editorial, alta qualidade.
Sem texto na imagem.
```

### Prompt Dor P&B
```
Fotografia em preto e branco de [AVATAR] em situacao de [DOR ESPECIFICA],
expressao de [EMOCAO]. [CONTEXTO VISUAL]. Alto contraste, iluminacao dramatica
estilo documentario. Sem texto na imagem.
```

### Prompt Icone 3D Mecanismo
```
Icone 3D renderizado de [OBJETO] representando [CONCEITO DO PASSO].
Fundo escuro (#111111), iluminacao suave de estudio, efeito glass/metalico premium.
Sombra realista. Estilo: design de app iOS premium. 80x80px area util.
Sem texto na imagem.
```

### Prompt Jornada (Background Card)
```
Fotografia lifestyle de [AVATAR] em [ACAO DA FASE], iluminacao [TIPO].
[CONTEXTO VISUAL da fase]. Enquadramento medio/aberto para funcionar como
background com overlay escuro (texto branco por cima). Cores [PALETA DO NICHO].
Sem texto na imagem.
```

### Prompt Offer Stack Cluster
```
Product flat lay photography — composicao premium com [PRODUTO PRINCIPAL]
no centro, cercado por [BONUS 1], [BONUS 2], [BONUS 3] representados em
[DEVICES/FORMATO]. Fundo limpo [COR], sombras sutis, iluminacao quente.
Estilo mockup de produto digital premium. Sem texto na imagem.
```

### Prompt Bio Expert (Context Shot)
```
Retrato profissional de [DESCRICAO DO EXPERT] em [AMBIENTE DE TRABALHO],
expressao confiante e acessivel. [DETALHES DO AMBIENTE]. Iluminacao natural
ou de estudio. Enquadramento meio-corpo. Estilo: editorial profissional.
Sem texto na imagem.
```

### Prompt Custo da Inacao
```
Ilustracao dividida em 2 colunas — ESQUERDA (verde/positivo): [CENARIO BOM
se agir], com check marks verdes e elementos de sucesso. DIREITA (vermelho/cinza):
[CENARIO RUIM se nao agir], com X marks vermelhos e elementos de frustracao.
Estilo clean, sem texto pesado. Cores contrastantes. Sem texto na imagem.
```

---

## ANTI-PATTERNS VISUAIS (NUNCA FAZER)

1. **PROIBIDO** reutilizar imagens genericas de banco (degradam credibilidade DR)
2. **PROIBIDO** usar a mesma imagem em secoes diferentes
3. **PROIBIDO** gerar HTML sem TODOS os 18+ ativos
4. **PROIBIDO** emojis em qualquer lugar (regra branding MidasHub)
5. **PROIBIDO** imagens de dor em CORES (devem ser P&B)
6. **PROIBIDO** offer stack sem mockup de device
7. **PROIBIDO** mecanismo com icones flat 2D (devem ser 3D)
8. **PROIBIDO** cards de jornada sem background-image (devem ter foto + overlay)
9. **PROIBIDO** bio do expert sem foto contextual
10. **PROIBIDO** secao sem pelo menos 1 elemento visual

---

*Visual Assets Framework v1.0 — Toque de Wisky Squad*
*Baseado nas implementacoes validadas: Yoshinori (gold standard), Kipchoge, Olivetto*
*Gerado em 2026-04-02*
