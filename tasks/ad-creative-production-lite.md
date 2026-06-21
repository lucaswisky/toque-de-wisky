---
task: ad-creative-production-lite
responsavel: "@visual-designer"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/copy/ads-copy.md
  - outputs/visual/visual-assets-spec.md
  - data/buyer-persona.md
  - data/products.md
  - data/specialist.md
Saida: |
  - outputs/creatives/creative-text-briefs.md
  - outputs/creatives/tipo-a-desejo/
  - outputs/creatives/tipo-b-dor/
  - outputs/creatives/creative-specs.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos criativos"
---

# Task: Ad Creative Production Lite

## Objetivo

Produzir 10 criativos visuais para os 10 anuncios do Toque de Wisky.

## Volume

- 5 criativos Tipo A: desejo + stack
- 5 criativos Tipo B: dor + preco
- Total: 10 imagens

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`

Override Lite:

- Exatamente 10 criativos visuais, nao 16+.
- Criativos de anuncio continuam com zero antes/depois.
- Hero antes/depois pertence a pagina, nao aos anuncios.
- Nao criar video, remarketing, abandono ou pacote visual fora dos 10 criativos.

## Passos

1. Ler os 10 anuncios em `outputs/copy/ads-copy.md`.
2. Criar `outputs/creatives/creative-text-briefs.md` com 10 briefs.
3. Produzir as 10 imagens.
4. Gerar `outputs/creatives/creative-specs.md`.

## Regras De Compliance

- Zero antes/depois
- Texto <= 20% da area
- Sem claims absolutos
- Sem atributos pessoais diretos
- CTA legivel
- Preco com adjetivo diminutivo quando aplicavel
- Naming: `TDW-IMG-{NUM}-{CATEGORIA}-{HOOK}-V1`

## Outputs

```yaml
outputs:
  - outputs/creatives/creative-text-briefs.md
  - outputs/creatives/tipo-a-desejo/
  - outputs/creatives/tipo-b-dor/
  - outputs/creatives/creative-specs.md
```

## Success Criteria

- 10 imagens criadas
- 5 Tipo A
- 5 Tipo B
- Specs com mapeamento ad -> criativo
- Pre-QA Lite PASS
