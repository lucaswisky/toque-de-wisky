---
task: generate-pages-lite
responsavel: "@page-generator"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/copy/tsl-sales-page.md
  - outputs/copy/lp-short-copy.md
  - outputs/copy/order-bump-copy.md
  - outputs/visual/
  - data/products.md
  - data/specialist.md
Saida: |
  - outputs/pages/tsl.html
  - outputs/pages/lp-short.html
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos HTML"
---

# Task: Generate Pages Lite

## Objetivo

Gerar apenas as duas paginas HTML do Toque de Wisky:

- `outputs/pages/tsl.html`
- `outputs/pages/lp-short.html`

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Page Generator deve:

1. Ler a fase `phase-10-pages` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, templates, SOPs e knowledge listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-10-pages-execution-compliance.md`:
   - arquivos consultados;
   - templates aplicados;
   - ativos visuais integrados;
   - paginas criadas;
   - hard gates verificados;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-10-pages-release-gate.md`.

## Fora De Escopo

Nao gerar:

- `tsl-vsl.html`
- `upsell-oto.html`
- `downsell.html`
- `obrigado.html`
- `thank-you.html`
- `apresentacao.html`

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/templates/tsl-page-framework.md`
- `squads/Toque-de-Wisky/templates/lp-short-framework.md`
- `squads/Toque-de-Wisky/templates/visual-assets-framework.md`
- `squads/Toque-de-Wisky/sops/ai/SOP-AI-004-page-generation.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-design.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-visual.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/relatorio-definitivo-copy-visual.md`

Override Lite:

- Gerar somente `outputs/pages/tsl.html` e `outputs/pages/lp-short.html`.
- Hero da pagina deve manter a regra visual de antes/depois do Toque de Wisky.
- Nao gerar TSL+VSL, upsell, downsell, obrigado, apresentacao, PDF ou hub de entrega.

## Hierarquia De Construcao

1. `rules/landing-page-rules.md` e a lei suprema de landing pages.
2. `templates/tsl-page-framework.md` define a TSL completa.
3. `templates/lp-short-framework.md` define a LP Short completa.
4. `templates/visual-assets-framework.md` define os ativos visuais obrigatorios.
5. Esta task apenas limita o escopo para duas paginas; ela NAO autoriza resumir,
   remover secoes ou simplificar o padrao visual.

## Regras

- HTML standalone
- Mobile-first
- UTMify v4.0 no `<head>`
- Proibido `fbq(`
- Google Fonts permitido
- Zero emojis
- Zero placeholders
- CTAs apontam para checkout Ticto
- Imagens em WebP
- Zero Tailwind, Bootstrap, React, jQuery ou frameworks externos
- CSS inline e mobile-first com base 375px
- JavaScript vanilla minimo
- CTA principal above the fold no mobile
- Primeira dobra na ordem canonica: sobrancelha, headline, subheadline, Hero Image, frase segmentadora, CTA
- TSL deve seguir todas as secoes obrigatorias do framework TSL
- LP Short deve seguir todas as secoes obrigatorias do framework LP Short
- Cada secao deve usar ativo visual coerente de `outputs/visual/visual-assets-spec.md`
- Imagens below-the-fold devem usar `loading="lazy"`
- Proibido `.png`, `.jpg` ou `.jpeg` nas paginas finais
- Proibido links de teste ou placeholders
- Precos e checkout devem bater com `data/products.md`

## Success Criteria

- TSL abre no navegador
- LP Short abre no navegador
- CTAs corretos
- UTMify instalado
- TSL completa contra `templates/tsl-page-framework.md`
- LP Short completa contra `templates/lp-short-framework.md`
- Ativos visuais aplicados contra `templates/visual-assets-framework.md`
- Nenhuma pagina fora do escopo Lite criada
- Pre-QA Lite PASS
