# Correção — tema escuro só mudava o fundo do hero

## Causa

Os tokens semânticos `--color-*` estavam no bloco `@theme` normal. O Tailwind
emite esses tokens em `:root` com o `var()` já resolvido (tema claro):

```css
:root { --color-canvas: var(--canvas); } /* resolve com --canvas claro */
.dark { --canvas: var(--color-base-950); } /* aplicado no <body> */
```

Como `--color-canvas` era resolvido no `:root` e herdado como uma cor concreta,
o `.dark` no `<body>` sobrescrevia apenas `--canvas` localmente e não afetava os
utilitários (`bg-canvas`, `text-ink`, `bg-card`, ...). Só o `.hero-surface`
mudava porque tem um seletor explícito `.dark .hero-surface`.

## Correção

1. `src/styles/global.css`
   - Tokens semânticos (`--color-canvas ... --color-shade`) movidos para um
     bloco **`@theme inline`**.
   - Com `inline`, os utilitários passam a usar `var(--canvas)`, `var(--ink)`
     etc. diretamente (`background-color: var(--canvas)`), reagindo às
     sobrescritas do `.dark`.
   - A paleta (`--color-base-*`, `--color-accent-*`), tipografia e espaçamentos
     continuam no `@theme` normal, permanecendo emitidos como custom properties
     (usados por `.hero-surface`, `::selection` e no SVG do Hero).

2. `src/components/Header.tsx`
   - Toggle alterado de `document.body` para `document.documentElement`, para
     que `color-scheme`, scrollbar e a superfície raiz também fiquem escuros.

## Verificação

- `npm run lint`: sem erros.
- `npm run build`: sucesso.
- CSS gerado confirma: `.bg-canvas{background-color:var(--canvas)}`,
  `.text-ink{color:var(--ink)}`, `.bg-card{background-color:var(--card)}`.
