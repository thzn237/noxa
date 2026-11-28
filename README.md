# NOXA — site v2

Single-page store com navegação por abas, transições de tela, catálogo, carrinho persistente e checkout demonstrativo.

## Abrir

Abra `index.html` diretamente ou sirva a pasta com um servidor local:

```bash
python3 -m http.server 8080
```

## Desenvolvimento SCSS

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run check
```

## Navegação

- As abas usam hash routing (`#inicio`, `#drop`, `#shop`, `#manifesto`, `#contato`).
- Voltar/avançar do navegador é suportado.
- O menu possui navegação por teclado com setas, Home e End.
- As transições respeitam `prefers-reduced-motion`.

## Checkout

O checkout é demonstrativo e não envia dados nem processa pagamento. A integração real deve ser feita em backend.
