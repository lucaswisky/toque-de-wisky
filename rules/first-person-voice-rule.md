# Regra de Voz: Primeira Pessoa Obrigatoria

> **REGRA ABSOLUTA — VALE PARA TODOS OS SQUADS FILHOS DO TOQUE DE WISKY**

## Principio

Todo texto client-facing do escopo Lite (anuncios, paginas de venda, TSL, LP
Short, headlines, order bump, HTML e checklist final) DEVE ser escrito em
**PRIMEIRA PESSOA** — na voz do especialista.

O lead (potencial cliente) esta lendo/ouvindo o **especialista falando diretamente com ele**. Terceira pessoa cria distancia e impessoalidade. Primeira pessoa cria conexao, autoridade e confianca.

---

## O que e PROIBIDO

Qualquer texto client-facing que se refira ao especialista em terceira pessoa:

| ERRADO (Terceira Pessoa) | CERTO (Primeira Pessoa) |
|--------------------------|------------------------|
| "O Ewertton e pesquisador com 90 artigos..." | "Sou pesquisador com 90 artigos..." |
| "Ele desenvolveu o metodo..." | "Desenvolvi o metodo..." |
| "O livro do Ewertton tem..." | "Meu livro tem..." |
| "Um pesquisador com 90 artigos transformou..." | "Sou pesquisador com 90 artigos e transformei..." |
| "Ewertton Bezerra criou a Matriz PIVOT-3D" | "Criei a Matriz PIVOT-3D" |
| "Quando Ewertton diz 'funciona', tem documento pra provar" | "Quando digo 'funciona', tenho documento pra provar" |
| "Seu livro 'Envelhecimento Humano' tem 15 capitulos" | "Meu livro 'Envelhecimento Humano' tem 15 capitulos" |
| "Escrito por [nome], pesquisador com..." | "Sou [nome], pesquisador com..." |
| "Quem e [nome]?" | "Quem sou eu?" |

---

## O que e PERMITIDO em terceira pessoa

Ha situacoes legitimas onde terceira pessoa e aceitavel:

1. **Documentos internos** (strategy-brief, big-idea, products, niche-kb e auditorias internas) — sao documentos de planejamento, nao client-facing
2. **Depoimentos de clientes/alunos** — "O livro do prof. Ewertton mudou minha pratica" (o CLIENTE fala sobre o especialista)
3. **Bio/assinatura no rodape** — "Prof. Ewertton Bezerra — Pesquisador em Fisiologia"
4. **Checklist interno de handoff** — quando estiver falando de responsabilidades da equipe, nao de promessa de venda

---

## Arquivos que DEVEM seguir esta regra

- `outputs/copy/tsl-sales-page.md` (pagina de vendas long)
- `outputs/copy/lp-short-copy.md` (pagina de vendas short)
- `outputs/copy/ads-copy.md` (10 anuncios)
- `outputs/copy/headline-pack.md` (headlines)
- `outputs/copy/order-bump-copy.md` (order bump)
- `outputs/pages/tsl.html` (HTML da pagina long)
- `outputs/pages/lp-short.html` (HTML da pagina short)
- `outputs/checklist/project-checklist-final.md`

---

## Verificacao

Na Fase 9 (Entrega Final), alem do safety net de sanitizacao, executar verificacao de voz:

```bash
# Verificar terceira pessoa nos outputs client-facing
grep -rn "O [Nome]\|do [Nome]\|Ele desenvolveu\|Ele criou\|[Nome] e pesquisador\|[Nome] tem\|[Nome] criou\|Quem e [Nome]" outputs/copy/ outputs/pages/ outputs/checklist/ --include="*.md" --include="*.html" -i
```

Resultado esperado: **ZERO matches** (exceto depoimentos de terceiros).

---

## Por que esta regra existe

Em Direct Response, o especialista fala diretamente com o lead. E uma conversa 1-para-1. Quando um anuncio diz "O Dr. Fulano desenvolveu um metodo...", parece propaganda institucional. Quando diz "Desenvolvi um metodo...", parece que o especialista esta ali, falando com voce.

A diferenca e sutil mas impacta diretamente:
- **Taxa de clique** (CTR mais alto com primeira pessoa)
- **Confianca** (sensacao de conversa real)
- **Conversao** (conexao emocional direta)
