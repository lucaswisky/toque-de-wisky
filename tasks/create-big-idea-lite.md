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

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Copy Chief deve:

1. Ler a fase `phase-05-strategy` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, agentes, SOPs, templates e knowledge listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-05-strategy-execution-compliance.md`:
   - arquivos consultados;
   - subagentes acionados;
   - decisoes estrategicas;
   - outputs criados;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-05-strategy-release-gate.md`.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/clean-output-rules.md`
- `squads/Toque-de-Wisky/rules/first-person-voice-rule.md`
- `squads/Toque-de-Wisky/agents/copy-chief.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/eugene-schwartz.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/todd-brown.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/stefan-georgi.md`
- `squads/Toque-de-Wisky/sops/ai/SOP-AI-002-copy-pipeline.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/templates/tsl-page-framework.md`
- `squads/Toque-de-Wisky/templates/lp-short-framework.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/pipeline-10-passos.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-copy.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-oferta.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-design.md`

Esses arquivos devem ser carregados integralmente. A estrategia deve nascer
compatível com a TSL completa, com a LP Short e com a experiencia visual da
pagina, nao apenas com uma Big Idea curta.

## Entregas

## Workflow Completo Obrigatorio

Copy Chief deve orquestrar:

1. Eugene Schwartz diagnostica awareness, sofisticacao, mass desire e tipo de lead.
2. Todd Brown cria Big Marketing Idea, primary promise, primary proof, unique mechanism e S.I.N. offer.
3. Stefan Georgi valida com RMBC, refina Two-Part Mechanism e cria 3 provas do mecanismo.
4. Copy Chief consolida Big Idea e Strategy Brief.

Nenhuma Big Idea pode ser entregue sem esses quatro passos.

Gerar `outputs/strategy/big-idea.md` com:

- Big Idea
- Mecanismo unico
- Two-Part Mechanism: causa raiz e solucao unica
- Promessa principal
- Inimigo comum
- Reframe da dor
- Angulo de desejo
- Prova necessaria
- Nivel de awareness
- Nivel de sofisticacao
- Tipo de lead recomendado para a TSL
- One-liner da campanha

Gerar `outputs/strategy/strategy-brief.md` com:

- Avatar resumido
- Oferta resumida
- Posicionamento
- Voz do especialista
- Limites de compliance
- Direcao para copy e visual
- Direcao de HERO, PROVA, PAIN, MECHANISM, OFFER, FAQ e CLOSE
- Mapa das secoes principais da TSL e da LP Short contra os frameworks
- Instrucoes de ativo visual por bloco de pagina

## Proibido

- Planejar VSL, TSL+VSL, upsell, downsell, emails, analytics ou traffic plan.
- Especificar pacote de 50 anuncios.
- Usar termos internos no output client-facing.
- Entregar Big Idea generica sem mecanismo nomeado e provas de credibilidade.

## Success Criteria

- Big Idea clara
- Mecanismo unico crivel
- Two-Part Mechanism definido
- Awareness e sofisticacao definidos
- Strategy brief orienta TSL, LP Short, visual e anuncios
- Promessa compativel com compliance
- Estrategia suficiente para as fases 06, 07, 08 e 09
- Pre-QA Lite PASS
