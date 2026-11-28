# NOXA — Dark by design

Primeiro protótipo funcional da identidade digital e da loja NOXA.

## Conceito de marca

- **Essência:** presença sem excesso.
- **Assinatura:** `DARK BY DESIGN.`
- **Paleta:** preto profundo, carvão, grafite, cinza aço, branco mineral e branco puro.
- **Direção:** streetwear premium + minimalismo editorial.
- **Movimento:** rápido, preciso e discreto — nunca decorativo demais.

## Experiência incluída

- Home responsiva e mobile-first.
- Navegação fixa, menu mobile e cursor contextual em dispositivos compatíveis.
- Hero animado, ticker, efeitos de entrada e parallax leve.
- Catálogo filtrável.
- Modal de detalhes e seleção de tamanho.
- Carrinho persistente com `localStorage`.
- Alteração de quantidade e subtotal em tempo real.
- Checkout demonstrativo em 3 etapas com validação.
- Respeito a `prefers-reduced-motion`.
- SCSS modular com tokens, mixins, funções, placeholders e breakpoints.

## Rodar o projeto

```bash
npm install
npm run build
npm run serve
```

Para desenvolver o SCSS com compilação contínua:

```bash
npm run dev
```

## Estrutura

```text
noxa-store/
├── assets/
├── css/
├── js/app.js
├── scss/
│   ├── abstracts/
│   ├── base/
│   ├── components/
│   ├── layout/
│   ├── pages/
│   └── main.scss
├── index.html
└── package.json
```

## Checkout real

O fluxo atual é uma demonstração front-end: nenhum pagamento é processado e nenhum dado é enviado. Para produção, conecte um backend seguro e um gateway como Mercado Pago, Stripe ou Shopify. Nunca coloque token secreto no JavaScript do navegador. O ponto de integração está identificado em `js/app.js`, na função `submitOrder()`.

## Próximos passos de produção

1. Substituir os mockups por fotos finais do Drop 01.
2. Definir SKUs, estoque, tabela de medidas e política de frete.
3. Integrar backend, cálculo de frete e gateway de pagamento.
4. Adicionar páginas legais, analytics consentido e SEO completo.
5. Testar em dispositivos reais e publicar em domínio com HTTPS.
