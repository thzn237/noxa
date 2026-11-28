# NOXA — Guia de identidade v1.0

## 1. Plataforma de marca

**Ideia central:** presença sem excesso.  
**Assinatura principal:** `DARK BY DESIGN.`  
**Frase de campanha do Drop 01:** `NASCIDO NO ESCURO.`  
**Posicionamento:** streetwear essencial com linguagem premium, urbana e silenciosa.

### Personalidade

- Precisa, não rígida.
- Sombria, não agressiva.
- Premium, não ostensiva.
- Experimental, não confusa.
- Direta, sem jargão de moda vazio.

### Pilares

1. **Forma:** proporção e silhueta antes de ornamento.
2. **Matéria:** textura, peso e acabamento visível.
3. **Ritmo:** poucos drops, escolhas intencionais.

## 2. Identidade verbal

A NOXA escreve frases curtas, concretas e seguras. Pontos finais reforçam presença. Evite emojis, exclamações em excesso, diminutivos e linguagem promocional genérica.

**Usar:**
- “Menos ruído. Mais presença.”
- “Essenciais monocromáticos.”
- “Drop 01. Quantidades limitadas.”
- “Criado no escuro.”

**Evitar:**
- “A melhor camiseta do mercado!”
- “Corre que está acabando!!!”
- “Lookinho perfeito.”

## 3. Logotipo

O wordmark `assets/logo-noxa.svg` é a assinatura principal. O símbolo `assets/mark-n.svg` é usado em avatar, favicon, etiqueta e espaços reduzidos.

### Regras

- Manter área de proteção equivalente à altura da letra **O**.
- Largura mínima digital do wordmark: **96 px**.
- Tamanho mínimo do símbolo: **24 px**.
- Usar em preto ou branco; sem gradiente, sombra, contorno adicional ou distorção.
- Não alterar o espaçamento entre letras.

## 4. Paleta

| Token | HEX | Uso |
|---|---:|---|
| Ink | `#050505` | Fundo principal, texto sobre claro |
| Coal | `#101010` | Rodapé, blocos secundários |
| Graphite | `#1B1B1B` | Cards, superfícies elevadas |
| Steel | `#777A7D` | Metadados, texto auxiliar |
| Fog | `#B8B8B3` | Texto secundário em fundo escuro |
| Mineral | `#F1F1ED` | Fundo claro e texto principal |
| White | `#FFFFFF` | Alto contraste e ações |

A proporção recomendada é **70% preto/carvão, 20% mineral/branco e 10% cinzas**.

## 5. Tipografia

### Display

Família recomendada: **Arial Narrow / Helvetica Neue Condensed / sans-serif condensada equivalente**.  
Uso: títulos, campanhas, números de drop.  
Estilo: caixa alta, peso 800, tracking negativo.

### Texto e interface

Família recomendada: **Inter / Helvetica Neue / sans-serif**.  
Uso: corpo, preço, navegação e formulário.  
Metadados: caixa alta, 10–11 px, tracking amplo.

## 6. Grid e composição

- Base de espaçamento em múltiplos de **4 px**.
- Conteúdo máximo: **1440 px**.
- Margens mobile: **16 px**; desktop: **32 px**.
- Imagens de produto: preferencialmente **4:5**.
- Títulos podem quebrar o grid; controles e textos funcionais não.
- Use bordas finas de 1 px e evite sombras de interface tradicionais.

## 7. Movimento

O movimento da NOXA é rápido, físico e controlado.

- Entrada padrão: 800–900 ms, `cubic-bezier(.16, 1, .3, 1)`.
- Drawers: 650 ms.
- Hover: 300–450 ms.
- Parallax e flutuação devem ser discretos.
- Sempre respeitar `prefers-reduced-motion`.
- Não usar bounce, confete ou animações cartunescas.

## 8. Fotografia e direção de arte

- Luz dura lateral ou difusa com sombra profunda.
- Fundo preto, concreto, aço escovado ou branco mineral.
- Enquadramentos fechados em textura, costura e silhueta.
- Saturação baixa; temperatura neutra ou fria.
- Evitar cenários coloridos, excesso de props e filtros vintage genéricos.

## 9. Aplicações digitais

- CTA principal: fundo mineral sobre preto ou preto sobre mineral.
- Estados de foco devem ser visíveis com contorno de 2 px.
- Checkout claro para reduzir atrito e aumentar legibilidade.
- Carrinho e catálogo preservam a linguagem monocromática.
- Mensagens comerciais devem informar sem pressionar.
