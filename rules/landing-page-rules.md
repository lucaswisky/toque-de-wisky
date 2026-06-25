# Regras de Landing Page (Pacto da Página de Alta Conversão)

> **REGRA ABSOLUTA:** Toda Landing Page gerada pelo squad Toque de Wisky (ou squads filhos) deve obedecer ESTRITAMENTE às regras abaixo. Isso não é uma sugestão de design, é uma **lei sistêmica** validada por Hard Gates. O descumprimento resultará na falha da esteira (Loop de Reflexão).

## 1. Responsividade (Mobile First)
Toda página deve ser construída e pensada no mobile primeiro. Como são utilizadas para Direct Response (Meta ADS e TikTok ADS), a experiência majoritária (> 90%) é mobile. O design desktop é apenas uma consequência adaptada.

## 2. Ordem Exata dos Elementos (Primeira Dobra)
A estrutura HTML e visual da Primeira Dobra DEVE seguir OBRIGATORIAMENTE esta ordem:
1. **Sobrancelha**
2. **Headline**
3. **Subheadline**
4. **Hero Image**
5. **Frase Segmentadora (Abaixo do Hero)**
6. **Botão Principal (CTA 1)**

## 3. Regras de Copy Textual

### 3.1 Headline
- Deve ser direta e relacionada EXCLUSIVAMENTE com a transformação prometida.
- **Limite estrito:** Menos de 15 palavras.
- **Destaque Visual:** As palavras que remetem à Dor ou Desejo devem ter destaque (cor primária, negrito, marca-texto) para fixar o olhar.
- **Tamanho Mobile:** Não deve passar de 3 linhas na visualização de tela de celular.

### 3.2 Subheadline
- Deve trazer **plausibilidade** à promessa da headline.
- Deve inserir o Mecanismo Único ou o nome do método capaz de entregar tal promessa.

### 3.3 Sobrancelha (Eyebrow Text)
- Deve gerar **urgência imediata** para o avatar não querer abandonar a página.
- **Limite estrito:** Não pode passar de uma (1) linha no mobile. Precisa ser curta e letal.

### 3.4 Frase Segmentadora (Abaixo do Hero)
- Deve incluir **Prova Social Embutida** sem usar números inteiros exatos.
- *Exemplo de uso correto:* "Mais de 350 médicos plantonistas já testaram."

## 4. Regras Visuais e de Imagens
> TODAS as seções abaixo exigem o uso de imagens na construção da página. É proibido construir blocos apenas de texto nessas seções-chave.

- **Hero Image (Antes e Depois):** Imagem split/composta. O *ANTES* remete à realidade ruim e incômoda do avatar de forma extremamente exagerada (coloração fúnebre ou preto e branco). O *DEPOIS* representa o maior objetivo/transformação do avatar, com cenário super colorido (quadro dos sonhos).
- **Prova Social:** Mínimo de 4 imagens de prints (WhatsApp/Direct Instagram). Estas imagens **NÃO** devem ser feitas em CSS/HTML. Precisam ser renders gerados por ferramentas de imagem (ex: Gemini) que simulem a interface do app.
- **Seção de Dor (Escolher UMA das abordagens abaixo):**
  - *Abordagem 1:* Uma foto gigante demonstrando a dor profunda do avatar, rodeada por vários balões de fala/pensamento com frases de dor.
  - *Abordagem 2:* 4 a 6 fotos independentes, onde cada uma remeta a uma dor profunda.
  - *Em ambas:* O cenário das imagens precisa transmitir tristeza/dor absoluta que case com o texto.
- **Mecanismo:** 3 a 4 imagens ilustrando cada etapa do processo/método. A imagem precisa ser tão autoexplicativa que apenas olhando o avatar entenda a etapa sem ler.
- **Bônus:** Imagens estilo "Mockup" (livro, tablet, caixa) para cada bônus ofertado. A renderização deve ser hiper-realista, não podendo "parecer IA". Deve remeter perfeitamente ao entregável.
- **Stack Resumo:** Imagem única monstruosa agrupando TODOS os mockups de bônus e o entregável principal, criando a sensação de alto volume de entrega.
- **Autoridade (Expert):** Ângulo mais fechado (da barriga para cima), com rosto muito nítido. Se for fictício (gerado por IA), a imagem DEVE parecer fotográfica/real, sem os clássicos "brilhos e texturas plásticas" de IA genérica.

## 5. Peso da Página, Performance e Tracking (O Pacto WebP)
- **Tolerância Zero para Arquivos Pesados:** A página inteira DEVE ter suas imagens convertidas para formato `.webp`.
- **PROIBIDO `.PNG` E `.JPG`** nas tags de `img`, `background-image` CSS, e favicons da build final.
- **Otimização Extrema:** Fontes do Google e scripts devem ser atrasados ou pré-conectados. O objetivo é carregamento total inferior a `1.8 segundos` em 3G.
- **UTMify / Tracking:** O código de rastreamento deve seguir a instalação síncrona atualizada (Pacto do Pixel).

## 6. Revisão e Ortografia (Pré-Deploy)
- Antes do deploy final, uma revisão ortográfica deve remover travessões excessivos e garantir o uso 100% correto do UTF-8 latino (acentuação, ç, ~, ^).
- A página inteira deve ser lida para evitar caracteres quebrados em fontes customizadas.
