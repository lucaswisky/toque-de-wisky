---
task: create-big-idea-lite
responsavel: "@copy-chief"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - data/specialist.md
  - data/buyer-persona.md
  - data/avatar-language-bank.md
  - data/products.md
  - data/niche-kb.md
Saida: |
  - outputs/strategy/big-idea.md
  - outputs/strategy/strategy-brief.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos estrategia"
---

# Task: Create Big Idea Lite

## Objetivo

Criar a estrategia central do Toque de Wisky para orientar TSL, LP Short,
anuncios, criativos e paginas.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`

## Entregas

Gerar `outputs/strategy/big-idea.md` com:

- Big Idea
- Mecanismo unico
- Promessa principal
- Inimigo comum
- Reframe da dor
- Angulo de desejo
- Prova necessaria

Gerar `outputs/strategy/strategy-brief.md` com:

- Avatar resumido
- Oferta resumida
- Posicionamento
- Voz do especialista
- Limites de compliance
- Direcao para copy e visual

## Proibido

- Planejar VSL, TSL+VSL, upsell, downsell, emails, analytics ou traffic plan.
- Especificar pacote de 50 anuncios.
- Usar termos internos no output client-facing.

## Success Criteria

- Big Idea clara
- Mecanismo unico crivel
- Promessa compativel com compliance
- Estrategia suficiente para as fases 06, 07, 08 e 09
- Pre-QA Lite PASS
