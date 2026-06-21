---
task: offer-engineering-lite
responsavel: "@dan-kennedy"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - data/buyer-persona.md
  - data/avatar-language-bank.md
  - data/specialist.md
Saida: |
  - data/products.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos oferta"
---

# Task: Offer Engineering Lite

## Objetivo

Engenheirar a oferta low-ticket do Toque de Wisky sem rodadas de aprovacao intermediarias.

## Entregas

Gerar `data/products.md` com:

- Produto principal
- Preco low-ticket
- Reason Why do preco
- Garantia
- Pelo menos 1 order bump
- Bonus, se aplicavel
- Mecanismo unico
- Value stack realista
- Checkout Ticto

## Regras

- Nao inventar plataforma fora da Ticto
- Nao criar upsell/downsell como obrigatorios
- Pode sugerir upsell/downsell como oportunidade futura, mas fora do workflow Lite
- Preco principal recomendado: ate R$97
- Order bump recomendado: R$17 a R$37

## Success Criteria

- Zero placeholders
- Produto principal definido
- Pelo menos 1 order bump definido
- Garantia clara
- Ticto como checkout
- Pre-QA Lite PASS
