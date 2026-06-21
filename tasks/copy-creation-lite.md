---
task: copy-creation-lite
responsavel: "@copy-chief"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/strategy/big-idea.md
  - outputs/strategy/strategy-brief.md
  - data/buyer-persona.md
  - data/products.md
  - data/specialist.md
Saida: |
  - outputs/copy/tsl-sales-page.md
  - outputs/copy/headline-pack.md
  - outputs/copy/ads-copy.md
  - outputs/copy/order-bump-copy.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos copy"
---

# Task: Copy Creation Lite

## Objetivo

Criar a copy central do Toque de Wisky:

- TSL
- Headline Pack
- 10 anuncios Meta Ads
- Copy de order bump

## Regras

1. Todos os textos client-facing devem estar em primeira pessoa, na voz do especialista.
2. Portugues deve estar revisado antes de entregar.
3. Nada de termos internos, agentes, squads ou metodologia interna.
4. Anuncios devem seguir compliance Meta.
5. Nao gerar VSL, TSL+VSL, upsell, downsell ou emails nesta task.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`

Override Lite:

- Exatamente 10 anuncios, nao 50.
- Nenhum ad-batch, pacote de 50, remarketing ou abandono.
- Nenhum output de VSL, TSL+VSL, upsell, downsell, emails, analytics ou traffic plan.

## Passos

### Passo 1 - TSL

Gerar `outputs/copy/tsl-sales-page.md` com:

- Headline
- Subheadline
- Mecanismo unico
- Dor e reframe
- Prova
- Oferta
- Garantia
- CTA
- FAQ

### Passo 2 - Headline Pack

Gerar `outputs/copy/headline-pack.md` com:

- 10 headlines principais
- 10 subheadlines
- 10 CTAs

### Passo 3 - 10 Anuncios Meta Ads

Gerar `outputs/copy/ads-copy.md` com exatamente 10 anuncios:

- 4 Direto
- 3 Dor
- 2 Autoridade
- 1 Contraste

Cada anuncio deve conter:

```markdown
### AD-001 - {CATEGORIA} - {HOOK}
[DIRECAO CRIATIVA]
[HOOK]
[BODY]
[CTA]
```

### Passo 4 - Order Bump

Gerar `outputs/copy/order-bump-copy.md` com:

- 3 opcoes de bump
- Recomendacao de 1 bump principal
- Nome
- Promessa
- Preco sugerido
- Copy curta para checkbox Ticto

## Success Criteria

- TSL completa gerada
- Headline pack gerado
- Exatamente 10 ads
- Order bump pronto para Ticto
- Pre-QA Lite PASS
