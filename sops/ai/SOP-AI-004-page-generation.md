# SOP-AI-004: Pipeline De Geracao De Paginas HTML

```yaml
sop:
  id: "SOP-AI-004"
  version: "1.1.0"
  title: "Pipeline De Geracao De Paginas - HTML Production-Ready"
  squad: "Toque de Wisky"
  responsible_agent: "page-generator"
  trigger:
    type: "workflow"
    description: "Ativado na Fase 10 do workflow Toque de Wisky"
    prerequisite: "TSL, LP Short copy e ativos visuais aprovados pelo Pre-QA Lite"

  scope:
    generate_only:
      - "outputs/pages/tsl.html"
      - "outputs/pages/lp-short.html"
    forbidden:
      - "outputs/pages/tsl-vsl.html"
      - "outputs/pages/upsell-oto.html"
      - "outputs/pages/downsell.html"
      - "outputs/pages/obrigado.html"
      - "outputs/pages/thank-you.html"
      - "outputs/pages/apresentacao.html"

  mandatory_references:
    rules:
      - "squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md"
      - "squads/Toque-de-Wisky/rules/landing-page-rules.md"
    templates:
      - "squads/Toque-de-Wisky/templates/tsl-page-framework.md"
      - "squads/Toque-de-Wisky/templates/lp-short-framework.md"
      - "squads/Toque-de-Wisky/templates/visual-assets-framework.md"
    knowledge:
      - "squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-design.md"
      - "squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-visual.md"
      - "squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/relatorio-definitivo-copy-visual.md"

  required_data:
    - "outputs/copy/tsl-sales-page.md"
    - "outputs/copy/lp-short-copy.md"
    - "outputs/copy/headline-pack.md"
    - "outputs/copy/order-bump-copy.md"
    - "outputs/visual/visual-assets-spec.md"
    - "outputs/visual/"
    - "data/products.md"
    - "data/specialist.md"
    - "data/funnel-specs.md"

  tech_constraints:
    - "HTML5 semantico"
    - "CSS inline e mobile-first com base 375px"
    - "JavaScript vanilla minimo"
    - "ZERO Tailwind, Bootstrap, React, jQuery ou page builder"
    - "UTMify v4.0 no head"
    - "ZERO fbq ou Meta Pixel direto"
    - "Google Fonts permitido somente com preconnect e display swap"
    - "Imagens finais em WebP"
    - "Lazy load em imagens below the fold"
```

## Regra-Mae

Esta SOP nao autoriza resumir, cortar ou simplificar os frameworks. Ela apenas
define o processo tecnico para transformar os outputs aprovados em duas paginas
HTML production-ready:

- TSL completa.
- LP Short completa.

Se uma regra desta SOP parecer menor que `landing-page-rules.md` ou os
templates de pagina, prevalece o documento mais completo.

## Passo 1 - Carregar Contexto

O `page-generator` deve ler, dentro do `project_root` ativo:

1. `outputs/copy/tsl-sales-page.md`
2. `outputs/copy/lp-short-copy.md`
3. `outputs/copy/headline-pack.md`
4. `outputs/copy/order-bump-copy.md`
5. `outputs/visual/visual-assets-spec.md`
6. `data/products.md`
7. `data/specialist.md`
8. `data/funnel-specs.md`

Tambem deve ler integralmente os arquivos obrigatorios do pacote Toque de Wisky:

1. `rules/landing-page-rules.md`
2. `templates/tsl-page-framework.md`
3. `templates/lp-short-framework.md`
4. `templates/visual-assets-framework.md`
5. `knowledge/tsl-competitive-analysis/frameworks-design.md`
6. `knowledge/tsl-competitive-analysis/frameworks-visual.md`

Se qualquer dependencia obrigatoria faltar, retornar `FAIL` para Wisky antes de
gerar HTML.

## Passo 2 - Montar Mapa De Conteudo

Antes de escrever HTML, criar mentalmente ou no proprio output de trabalho um
mapa entre copy, ativo visual e secao:

- TSL: mapear todas as secoes exigidas por `templates/tsl-page-framework.md`.
- LP Short: mapear todas as secoes exigidas por `templates/lp-short-framework.md`.
- Visual: associar cada secao a um asset de `outputs/visual/visual-assets-spec.md`.
- Oferta: conferir preco, garantia, order bump, value stack e checkout em `data/products.md`.
- UTMify: confirmar script no `<head>`.

Nao iniciar HTML enquanto esse mapa estiver incompleto.

## Passo 3 - Gerar TSL

Gerar `outputs/pages/tsl.html` seguindo:

- Estrutura completa do `templates/tsl-page-framework.md`.
- Primeira dobra canonica: sobrancelha, headline, subheadline, Hero Image,
  frase segmentadora e CTA.
- Hero antes/depois permitido quando fizer parte da estrategia.
- CTA principal above the fold no mobile.
- Offer stack visual com ancoragem.
- Garantia e trust badges proximos ao CTA.
- FAQ funcional com JS vanilla, se usar accordion.
- Footer com disclaimers e links essenciais.

Proibido:

- Transformar TSL em pagina curta.
- Remover secoes para performance.
- Inserir VSL ou placeholder de video.
- Inserir qualquer pagina fora do escopo Lite.

## Passo 4 - Gerar LP Short

Gerar `outputs/pages/lp-short.html` seguindo:

- Estrutura completa do `templates/lp-short-framework.md`.
- 11 secoes obrigatorias do blueprint.
- Copy direta, mas nao rasa.
- Hero alinhado com a TSL, sem contradizer promessa, preco ou mecanismo.
- Oferta, garantia, FAQ e CTA para Ticto.
- Visual assets reaproveitados com criterio, sem repetir imagem em secoes
  diferentes quando o framework exigir elemento proprio.

Proibido:

- Transformar LP Short em VSL.
- Cortar proof, mechanism, offer stack ou FAQ.
- Criar upsell, downsell ou obrigado.

## Passo 5 - Hard Checks Antes De Salvar

Antes de salvar cada pagina:

- HTML abre sem erro.
- CSS e JS estao no proprio arquivo.
- Layout mobile-first em 375px.
- CTA principal visivel above the fold.
- CTAs apontam para checkout Ticto.
- Precos batem com `data/products.md`.
- UTMify v4.0 esta no `<head>`.
- Nao existe `fbq(`.
- Nao existe emoji.
- Nao existe placeholder.
- Nao existe `.png`, `.jpg` ou `.jpeg` em `src` ou `background-image`.
- Imagens below-the-fold usam `loading="lazy"`.
- Google Fonts, se usado, possui preconnect e display swap.
- Texto esta em UTF-8 correto e portugues revisado.

## Passo 6 - Entrega Para Pre-QA

Salvar somente:

- `outputs/pages/tsl.html`
- `outputs/pages/lp-short.html`

Depois, devolver para Wisky acionar `pre-qa-lite`.

## Completion

```yaml
completion:
  message: |
    Paginas HTML Toque de Wisky geradas e prontas para auditoria:
    - outputs/pages/tsl.html
    - outputs/pages/lp-short.html

    Proximo passo: Fase 11 - Auditoria Pente Fino.
```

---

*SOP-AI-004 v1.1.0 - Toque de Wisky Squad - 2026-06-22*
