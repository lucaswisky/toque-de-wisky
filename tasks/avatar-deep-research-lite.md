---
task: avatar-deep-research-lite
responsavel: "@sherlock-holmes"
responsavel_type: agent
atomic_layer: task
elicit: true
squad: "Toque de Wisky"
Entrada: |
  - data/specialist.md
  - briefing inicial do dr-master
Saida: |
  - data/buyer-persona.md
  - data/avatar-language-bank.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos avatar"
---

# Task: Avatar Deep Research Lite

## Objetivo

Criar avatar profundo o suficiente para copy low-ticket rapida, sem travar o workflow em aprovacao manual.

## Perguntas Obrigatorias

Fazer uma por vez:

1. Quem e o comprador ideal deste produto?
2. Qual dor mais urgente ele sente agora?
3. O que ele ja tentou e por que nao funcionou?
4. Quais palavras ele usa para descrever o problema?
5. O que faria ele comprar hoje por impulso?

## Pesquisa Autonoma

Preencher:

- Dores agudas
- Desejos
- Objecoes
- Inimigo comum
- Falsas solucoes
- Nivel de consciencia
- Nivel de sofisticacao
- Gatilhos de compra
- Linguagem real do publico

## Outputs

- `data/buyer-persona.md`
- `data/avatar-language-bank.md`

## Success Criteria

- Zero placeholders
- Minimo 5 dores agudas
- Minimo 5 objecoes
- Minimo 20 frases do publico
- Pre-QA Lite PASS
