---
task: onboarding-create-child-squad-lite
responsavel: "@wisky"
responsavel_type: agent
atomic_layer: task
elicit: true
squad: "Toque de Wisky"
Entrada: |
  - Gatilho do usuario para iniciar Toque de Wisky
  - Nome do projeto/produto
  - Dados do especialista
  - Ideia de produto, publico, transformacao e preco
Saida: |
  - squads/{project_slug}/
  - squads/{project_slug}/squad.yaml
  - squads/{project_slug}/data/specialist.md
  - squads/{project_slug}/data/funnel-specs.md
  - project_root definido como squads/{project_slug}
human_approval:
  required: false
  checkpoint: "Onboarding interativo; nao e gate de aprovacao"
---

# Task: Onboarding e Criacao do Squad Filho Lite

## Objetivo

Ao receber o gatilho do Toque de Wisky, conduzir o onboarding inicial e criar
um squad filho para o projeto usando o Toque de Wisky como base operacional.

## Governanca Obrigatoria da Task

Antes de concluir esta fase, Wisky deve:

1. Ler a fase `phase-01-onboarding` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Ler `squad.yaml` e `rules/toque-de-wisky-rules.md`.
4. Confirmar que o squad filho estende o Toque de Wisky e nao outro squad.
5. Confirmar que `project_root` foi definido como `squads/{project_slug}`.
6. Registrar evidencias em `outputs/qa/phase-01-onboarding-execution-compliance.md`:
   - respostas coletadas;
   - squad filho criado/reutilizado;
   - arquivos criados;
   - project_root definido;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-01-onboarding-release-gate.md`.

## Regra Principal

O squad filho DEVE estender:

```yaml
extends: squads/Toque-de-Wisky/squad.yaml
```

Nao estender squads externos diretamente. O filho deve puxar as regras,
workflow, tasks e guardrails do Toque de Wisky.

Depois de criar ou reutilizar o squad filho, definir:

```yaml
project_root: "squads/{project_slug}"
```

Todas as fases seguintes devem resolver caminhos relativos dentro desse
`project_root`. Exemplo: `outputs/copy/ads-copy.md` significa
`squads/{project_slug}/outputs/copy/ads-copy.md`.

## Perguntas Obrigatorias

Conduzir UMA pergunta por vez:

1. "Qual nome vamos dar ao projeto?"
2. "Qual o nome do produto?"
3. "Qual a ideia de produto, transformacao e publico que voce quer atacar?"
4. "Tera um especialista real por tras do produto ou vamos criar um especialista ficticio?"
5. "Qual faixa de preco voce imagina para o produto principal?"
6. "O checkout sera na Ticto? Ja existe link ou sera criado depois?"

Se a resposta for vaga, aprofundar antes de seguir.

## Estrutura Do Squad Filho

Criar:

```text
squads/{project_slug}/
├── squad.yaml
├── data/
│   ├── specialist.md
│   └── funnel-specs.md
├── outputs/
│   ├── strategy/
│   ├── copy/
│   ├── visual/
│   ├── creatives/
│   ├── pages/
│   ├── audit/
│   ├── deploy/
│   └── checklist/
└── deploy/
```

## `squad.yaml` Do Filho

Gerar `squads/{project_slug}/squad.yaml` com:

```yaml
name: "{project_name}"
version: 1.0.0
description: "Squad filho Toque de Wisky para {product_name}."
extends: squads/Toque-de-Wisky/squad.yaml

metadata:
  parent_squad: "Toque de Wisky"
  workflow: "squads/Toque-de-Wisky/workflows/toque-de-wisky-workflow.yaml"
  rules: "squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md"
  project_name: "{project_name}"
  product_name: "{product_name}"
  platform: "Ticto"
  funnel_type: "low_ticket_lite"
```

## Data Files

Gerar `data/specialist.md` com:

- Nome/tipo do especialista
- Credenciais ou arquétipo
- História de origem resumida
- Tom de voz
- Limites do que pode ou nao pode dizer

Gerar `data/funnel-specs.md` com:

- Nome do produto
- Transformacao prometida
- Publico-alvo inicial
- Faixa de preco
- Status do checkout Ticto
- Observacoes relevantes para as proximas fases

## Proibido

- Criar outputs finais nesta fase.
- Rodar copy, pesquisa, oferta, pagina ou criativos antes do squad filho existir.
- Criar estrutura de funil completo.
- Criar pastas de emails, analytics, traffic, PDFs, VSL, upsell, downsell ou obrigado.

## Success Criteria

- Squad filho criado em `squads/{project_slug}/`
- `squad.yaml` do filho estende `squads/Toque-de-Wisky/squad.yaml`
- `data/specialist.md` preenchido sem placeholders
- `data/funnel-specs.md` preenchido sem placeholders
- `project_root` definido e comunicado aos agentes
- Nenhuma fase operacional executada antes da criacao do filho
