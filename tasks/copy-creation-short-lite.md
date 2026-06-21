---
task: copy-creation-short-lite
responsavel: "@copy-chief"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/strategy/big-idea.md
  - outputs/strategy/strategy-brief.md
  - outputs/copy/tsl-sales-page.md
  - data/buyer-persona.md
  - data/products.md
Saida: |
  - outputs/copy/lp-short-copy.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos LP Short"
---

# Task: Copy Creation Short Lite

## Objetivo

Criar a copy da LP Short do Toque de Wisky, mantendo a mesma promessa da TSL
em uma estrutura mais direta para trafego frio.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`

## Estrutura Obrigatoria

Gerar `outputs/copy/lp-short-copy.md` com:

- Sobrancelha curta
- Headline com menos de 15 palavras
- Subheadline com mecanismo unico
- Hero brief com antes/depois permitido
- Dor e reframe
- Mecanismo resumido
- Prova
- Oferta
- Order bump mencionado de forma sutil, se aplicavel
- Garantia
- FAQ curto
- CTAs para Ticto

## Proibido

- Transformar LP Short em VSL.
- Criar upsell, downsell, obrigado ou emails.
- Inserir claims absolutos ou promessas fora do compliance.

## Success Criteria

- LP Short completa
- Primeira pessoa mantida
- Portugues revisado
- CTAs Ticto
- Pre-QA Lite PASS
