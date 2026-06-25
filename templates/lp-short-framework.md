# LP Short Framework — Template de TSL Compacta (Low-Ticket)

> Template para geracao de LP Short baseada na analise competitiva de 7 paginas TSL.
> Variante A/B do formato LP Long (tsl-page-framework.md).
> **Referencia HTML (gold standard):** `squads/Yoshinori/outputs/pages/lp-short.html`
> **Visual Assets Framework:** `templates/visual-assets-framework.md` (OBRIGATORIO)
> Referencia: `knowledge/tsl-competitive-analysis/`

> **REGRA:** LP Short TAMBÉM deve conter TODOS os 18+ ativos visuais.
> Imagens sao ainda MAIS importantes na LP Short porque ha menos copy.

---

## Caracteristicas da LP Short vs LP Long

| Aspecto | LP Long (existente) | LP Short (nova) |
|---------|--------------------|-----------------| 
| Copy | 2500+ palavras, long-form narrative | 800-1500 palavras, secoes compactas |
| Estrutura | VSL/TSL storytelling extenso | Blueprint de 11 secoes sequenciais |
| Duracao de leitura | 8-15 minutos | 3-6 minutos |
| Mecanismo | Explicacao profunda (ciencia, estudos) | Explicacao direta (root cause + nome) |
| Fascinations | 15+ bullets extensos | 5-8 bullets impactantes |
| P.S. | 3 P.S. detalhados | 1-2 P.S. curtos |
| Ideal para | Mercados Stage 3-5, awareness baixa | Mercados Stage 1-3, awareness media-alta |
| Preco ideal | R$ 67-97 | R$ 37-97 |

---

## Estrutura HTML da LP Short

```
lp-short.html
|
+-- <head>
|   +-- charset, viewport, title (headline principal)
|   +-- UTMify v4.0 snippet
|   +-- Google Fonts (Inter)
|   +-- <style> — CSS inline completo (mobile-first)
|
+-- <body>
    +-- [SECAO 1: HERO]
    |   +-- .eyebrow — Pre-headline de segmentacao ("Para mulheres 30+ que...")
    |   +-- h1.headline — Headline com resultado + mecanismo
    |   +-- h2.sub — Subheadline com anti-objecao
    |   +-- .cta-primary — CTA above the fold ("EU QUERO [PRODUTO]")
    |
    +-- [SECAO 1B: CARROSSEL SOCIAL PROOF #1] (OBRIGATORIA v2.4)
    |   +-- Titulo: "O Que Falam Sobre o Metodo"
    |   +-- Carousel de prints/screenshots de depoimentos (WhatsApp, Instagram, comentarios)
    |   +-- Minimo 3 slides de imagens de prova social
    |   +-- Setas de navegacao SVG + JS moveCarousel(dir)
    |   +-- Disclaimer legal obrigatorio
    |
    +-- [SECAO 2: PROVA SOCIAL]
    |   +-- Grid 3-6 provas visuais/depoimentos sem antes/depois explicito
    |   +-- Badge de numeros ("5.000+ alunos")
    |
    +-- [SECAO 3: DOR + CAUSA]
    |   +-- Pergunta diagnostica ("Sera que voce esta...?")
    |   +-- Lista de 5-8 sintomas
    |   +-- "Isso acontece porque..." + 3 causas
    |   +-- Fundo escuro para contraste
    |
    +-- [SECAO 4: REFRAME]
    |   +-- "O problema NAO e voce. E [causa real]"
    |   +-- Transicao emocional (culpa → alivio)
    |
    +-- [SECAO 5: SOLUCAO]
    |   +-- Nome proprietario do metodo/protocolo
    |   +-- 3-4 passos com nomes proprios
    |   +-- Infografico visual do mecanismo (SVG se possivel)
    |   +-- CTA intermediario
    |
    +-- [SECAO 6: STACK DE OFERTA]
    |   +-- Itens listados com valores riscados
    |   +-- Total ancora riscado
    |   +-- Preco real em destaque
    |   +-- Parcela (sempre < R$ 10)
    |   +-- Trust badges (PIX, Cartao, Seguro, Acesso Imediato)
    |   +-- CTA com trust badges colados
    |
    +-- [SECAO 7: O QUE ACONTECE APOS A COMPRA]
    |   +-- "Em 5 minutos voce recebe tudo no seu email"
    |   +-- "Em 30 minutos ja estara aplicando"
    |
    +-- [SECAO 7B: CARROSSEL SOCIAL PROOF #2] (OBRIGATORIA v2.4)
    |   +-- Titulo: "Este Tipo de Coisa Pode Acontecer Com Voce"
    |   +-- Carousel de resultados visuais/prova social sem comparacao antes/depois
    |   +-- Minimo 3 slides (diferentes do carrossel #1)
    |   +-- Navegacao JS independente: moveCarousel2(dir)
    |   +-- Disclaimer legal obrigatorio
    |
    +-- [SECAO 8: AUTORIDADE]
    |   +-- Foto do especialista
    |   +-- 2+ numeros (alunos + anos)
    |   +-- 1 credencial (titulo ou resultado pessoal)
    |
    +-- [SECAO 9: FAQ]
    |   +-- 4-6 perguntas (acordeao)
    |   +-- Garantia 7 dias destacada
    |
    +-- [SECAO 10: CTA FINAL]
    |   +-- CTA "EU QUERO [PRODUTO]"
    |   +-- Urgencia (countdown timer ou deadline)
    |
    +-- [SECAO 11: P.S.]
    |   +-- P.S. 1 — Resumo da promessa
    |   +-- P.S. 2 — Urgencia ou escassez
    |
    +-- [FOOTER]
    |   +-- (c) + Privacidade + Termos + CNPJ
    |
    +-- <script>
        +-- Countdown timer (configuravel)
        +-- Sticky CTA ausente (proibido)
        +-- Micro-animacao CTA (pulse/glow)
```

---

## Regras de Design LP Short

1. **CTA verde 3D** — gradient `#2ecc71->#27ae60` + `border-bottom: 4px solid #1e8449` + `white-space: nowrap` + `clamp()`
2. **Fundo alternado** escuro > claro > escuro (ritmo visual)
3. **SEM Sticky CTA** (regra v2.2 — removido)
4. **Countdown timer** sticky NO TOPO (obrigatorio)
5. **Imagens WebP only** com lazy loading
6. **Zero menu/navegacao**
7. **Mockups de produto** em device para tangibilizar
8. **Trust badges COLADOS no CTA principal** (SVG inline)
9. **Offer cards com thumbnail 80x80px** por produto (NAO tabela de texto)
10. **Jornada com cards imagem-fundo** (background-image + overlay gradient)
11. **Mecanismo com icones 3D individuais** (80x80px por passo)
12. **Secao Custo da Inacao** obrigatoria (split verde/vermelho)
13. **Secao 3 Opcoes** obrigatoria (Ignorar/Sozinho/Protocolo)
14. **Bio com foto circular** + stats dedicados
15. **8+ perguntas FAQ** com accordion SVG
16. **Post-compra timeline** visual com SVG icons
17. **5+ CTAs** distribuidos pela pagina
18. **Garantia 7 dias** com Art. 49 CDC + shield SVG
19. **Carrossel Social Proof #1 (pos-hero)** — "O Que Falam Sobre o Metodo" com prints WhatsApp/Instagram. OBRIGATORIO. Minimo 3 slides.
20. **Carrossel Social Proof #2 (pos-oferta)** — "Este Tipo de Coisa Pode Acontecer Com Voce" com prova social/resultado visual sem antes/depois explicito. OBRIGATORIO. Minimo 3 slides.
21. **PROIBIDO gerar LP Short ou LP Long sem os 2 carrosseis de social proof**

---

## Diferenca Chave vs LP Long

A LP Short e uma pagina de CONVERSAO DIRETA. O prospect chega pelo anuncio ja com algum nivel de interesse. A pagina nao precisa contar uma historia longa — precisa:
1. CONFIRMAR que e para ele (hero + segmentacao)
2. PROVAR que funciona (depoimentos, prints e resultado visual sem antes/depois explicito)
3. EXPLICAR o mecanismo em 3-4 passos
4. APRESENTAR a oferta irresistivel
5. FECHAR com urgencia

A LP Long e uma pagina de EDUCACAO + CONVERSAO. O prospect pode estar menos consciente do problema. A pagina precisa educar, narrar, e construir desejo antes de vender.

**AMBAS sao validas.** O teste A/B (LP Short vs LP Long) revela qual funciona melhor para cada nicho/avatar.
