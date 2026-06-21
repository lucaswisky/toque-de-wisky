---
task: visual-asset-design-lite
responsavel: "@visual-designer"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/strategy/big-idea.md
  - outputs/copy/tsl-sales-page.md
  - outputs/copy/lp-short-copy.md
  - data/products.md
  - data/specialist.md
Saida: |
  - outputs/visual/
  - outputs/visual/visual-assets-spec.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos ativos visuais"
---

# Task: Visual Asset Design Lite

## Objetivo

Criar a direcao e os ativos visuais obrigatorios das paginas do Toque de Wisky.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`

## Ativos Obrigatorios

Gerar ou especificar:

- `outputs/visual/hero-image.webp`
- `outputs/visual/proof-grid.webp`
- `outputs/visual/pain-image-bw.webp`
- `outputs/visual/offer-stack-cluster.webp`
- `outputs/visual/visual-assets-spec.md`

## Regras Visuais

- Hero da pagina pode usar antes/depois.
- Criativos de anuncio nao podem usar antes/depois.
- Todas as imagens finais devem ser WebP.
- Visual deve ser mobile-first.
- Evitar aparencia generica de IA.
- Prova visual deve parecer realista e coerente com o nicho.

## Proibido

- Criar pacote de criativos de anuncio nesta task.
- Criar imagens para VSL, upsell, downsell, obrigado ou apresentacao.
- Usar PNG/JPG como formato final de pagina.

## Success Criteria

- Ativos obrigatorios gerados ou especificados
- Hero antes/depois pronto para pagina
- `visual-assets-spec.md` orienta page-generator com clareza
- Pre-QA Lite PASS
