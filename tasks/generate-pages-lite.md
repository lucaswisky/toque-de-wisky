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

Override Lite:

- Gerar somente `outputs/pages/tsl.html` e `outputs/pages/lp-short.html`.
- Hero da pagina deve manter a regra visual de antes/depois do Toque de Wisky.
- Nao gerar TSL+VSL, upsell, downsell, obrigado, apresentacao, PDF ou hub de entrega.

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

## Success Criteria

- TSL abre no navegador
- LP Short abre no navegador
- CTAs corretos
- UTMify instalado
- Pre-QA Lite PASS
