---
task: avatar-deep-research-lite
responsavel: "@sherlock-holmes"
responsavel_type: agent
atomic_layer: task
elicit: true
squad: "Toque de Wisky"
Entrada: |
  - data/specialist.md
  - briefing inicial do Wisky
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

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Sherlock deve:

1. Ler a fase `phase-02-avatar` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler as regras, agentes, templates e knowledge listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-02-avatar-execution-compliance.md`:
   - arquivos consultados;
   - perguntas feitas;
   - blocos psicologicos preenchidos;
   - outputs criados;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-02-avatar-release-gate.md`.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/clean-output-rules.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/agents/sherlock-holmes.md`
- `squads/Toque-de-Wisky/templates/tsl-page-framework.md`
- `squads/Toque-de-Wisky/templates/lp-short-framework.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/pipeline-10-passos.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-copy.md`

O agente deve executar integralmente o framework de 100+ dimensoes descrito em
`agents/sherlock-holmes.md`. Esta task nao pode entregar apenas um perfil
demografico ou resumido.

## Perguntas Obrigatorias

Fazer uma por vez:

1. Quem e o comprador ideal deste produto?
2. Qual dor mais urgente ele sente agora?
3. O que ele ja tentou e por que nao funcionou?
4. Quais palavras ele usa para descrever o problema?
5. O que faria ele comprar hoje por impulso?

## Pesquisa Autonoma

Preencher os 15 blocos obrigatorios, usando linguagem real do publico:

1. Core: produto, nicho, avatar, objetivo primario e reclamacoes.
2. Persuasao: promessas, beneficios, objecoes, confusoes e falsas solucoes.
3. Emocional: frustracoes, inimigo comum, desejo oculto e dissonancia.
4. Pecados capitais: orgulho, inveja, raiva, preguica, ganancia, gula e luxuria.
5. Identidade: ancoras de identidade, historia de vida, valores e feridas.
6. Mecanismos de defesa: compensacao, defesa, projecao e racionalizacao.
7. Social: jogos de status, prova social, tribos, modelos e anti-modelos.
8. Decisao: gatilhos de compra, paralisia de analise e tolerancia a risco.
9. Emocoes profundas: vergonha, culpa, ansiedade, esperanca e alegria.
10. Comportamento: rituais diarios, ambiente, tempo e recursos.
11. Modelo mental: premissas, vieses cognitivos e valores sagrados.
12. Aspiracoes: identidade desejada, status, estilo de vida, legado e impacto.
13. Dores: agudas, cronicas, antecipadas, ocultas, sociais, economicas e existenciais.
14. Resistencia a mudanca: zona de conforto, barreiras, aversao a perda e sunk cost.
15. Linguagem: triggers verbais, jargoes, metaforas e frases literais.

Cada bloco deve seguir as subdimensoes completas de `agents/sherlock-holmes.md`,
incluindo, no minimo: goals, complaints, promises, benefits, objections,
confusions, ultimate fear, false solutions, frustrations, common enemy, tribe,
deep occult desire, pecados capitais, identity anchors, core wounds, status
games, social proof dependencies, decision triggers, analysis paralysis,
authority biases, shame, guilt, anxiety, daily rituals, mental models, cognitive
biases, sacred values, taboo thoughts, aspirations, pain hierarchy, resistance
to change e metaphor mapping.

## Contrato Para Paginas

O avatar precisa alimentar diretamente TSL, LP Short, ativos visuais e anuncios.
Por isso, `data/avatar-language-bank.md` deve conter:

- 20+ frases literais do publico.
- 10 headlines potenciais na voz do avatar.
- 10 frases de dor para secoes PAIN/CAUSE.
- 10 frases de desejo para HERO/SOLUTION/OFFER.
- 10 objecoes com rebote persuasivo.
- 5 metaforas culturais seguras para compliance Meta.
- Nivel de awareness e nivel de sofisticacao com justificativa.

## Outputs

- `data/buyer-persona.md`
- `data/avatar-language-bank.md`

## Success Criteria

- Zero placeholders
- 15 blocos psicologicos preenchidos
- Minimo 5 dores agudas
- Minimo 5 objecoes
- Minimo 20 frases do publico
- Awareness e sofisticacao definidos
- Linguagem pronta para TSL, LP Short, visual e anuncios
- Pre-QA Lite PASS
