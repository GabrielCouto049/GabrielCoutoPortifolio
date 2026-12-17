# Design System — Gabriel Couto (versão consolidada e corrigida)

> Documento canônico extraído do portfólio. Esta versão **já contém as correções**
> das inconsistências encontradas no código original. Copie os arquivos das
> seções 4 e 5 para iniciar um novo projeto.

## Índice

1. [Visão geral](#1-visão-geral)
2. [Stack e dependências](#2-stack-e-dependências)
3. [Estrutura sugerida](#3-estrutura-sugerida)
4. [Tokens e CSS completo](#4-tokens-e-css-completo)
   - [Cores](#41-cores)
   - [Tipografia](#42-tipografia)
   - [Espaçamento](#43-espaçamento)
   - [Gradientes e superfícies](#44-gradientes-e-superfícies)
   - [Focus ring](#45-focus-ring)
   - [Motion / Reveal](#46-motion--reveal)
5. [Componentes](#5-componentes)
   - [Button (polimórfico)](#51-button-polimórfico)
   - [Card (com variantes)](#52-card-com-variantes)
   - [SectionHeader](#53-sectionheader)
   - [BrandIcon](#54-brandicon)
   - [useReveal](#55-usereveal)
   - [useTheme](#56-usetheme)
6. [Exemplos de uso](#6-exemplos-de-uso)
7. [Correções aplicadas (antes → depois)](#7-correções-aplicadas-antes--depois)
8. [Regras de consistência](#8-regras-de-consistência)
9. [Checklist](#9-checklist)
10. [Guia de migração](#10-guia-de-migração)

---

## 1. Visão geral

| Item | Definição |
|---|---|
| Nome | Gabriel Couto Design System |
| Tema | Claro/escuro via classe `.dark` no `<body>` |
| Cor de destaque | Roxo (matiz OKLCH 300) |
| Radios | `rounded-full` para ações, `rounded-2xl` para superfícies, `rounded-xl` para campos |
| Fonte de verdade | `tokens.css` + `utilities.css` (seção 4) |
| Filosofia | Tokens semânticos primeiro; classes utilitárias apenas para exceções |

**Princípio central:** nenhuma cor, espaçamento ou estado de foco deve ser escrito
diretamente no componente. Use um token ou um utilitário do sistema.

---

## 2. Stack e dependências

```bash
npm i react react-dom lucide-react tailwind-merge clsx
npm i -D tailwindcss @tailwindcss/vite typescript prettier prettier-plugin-tailwindcss
```

```ts
// vite.config.ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

> `clsx` é usado junto com `twMerge` para condicionais. Se preferir não usá-lo,
> remova a dependência e mantenha apenas `twMerge`, mas não deixe(os) instalado(s)
> sem uso.

---

## 3. Estrutura sugerida

```
design-system/
├── src/
│   ├── styles/
│   │   ├── tokens.css       # @theme, @font-face, @layer base
│   │   └── utilities.css    # @utility, @layer components, @layer utilities
│   ├── components/
│   │   ├── buttonStyles.ts
│   │   ├── cardStyles.ts
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── BrandIcon.tsx
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useReveal.ts
│   │   └── useTheme.ts
│   └── index.ts
└── README.md
```

No projeto atual, todo o CSS está em `src/styles/global.css`. Ao extrair,
separe em `tokens.css` e `utilities.css` e importe ambos em `main.tsx`.

---

## 4. Tokens e CSS completo

### 4.1 Cores

Escalas em **OKLCH**, 11 passos (50 → 950).

| Token | Valor | Uso |
|---|---|---|
| `--color-base-50` | `oklch(98.5% 0.004 265)` | Fundo claro padrão |
| `--color-base-100` | `oklch(96% 0.006 265)` | Fundo alternado / campos |
| `--color-base-200` | `oklch(92% 0.009 265)` | Bordas suaves |
| `--color-base-300` | `oklch(86% 0.011 265)` | Bordas / indicadores inativos |
| `--color-base-400` | `oklch(76% 0.013 265)` | Bordas de botão secundário |
| `--color-base-500` | `oklch(65% 0.015 265)` | Texto secundário fraco |
| `--color-base-600` | `oklch(54% 0.016 265)` | Texto secundário |
| `--color-base-700` | `oklch(44% 0.015 265)` | Texto padrão em claro |
| `--color-base-800` | `oklch(34% 0.013 265)` | Texto forte em claro |
| `--color-base-900` | `oklch(25% 0.011 265)` | Superfícies escuras |
| `--color-base-950` | `oklch(16% 0.010 265)` | Fundo escuro padrão |

| Token | Valor | Uso |
|---|---|---|
| `--color-accent-50` | `oklch(97.5% 0.018 300)` | Hover very subtle |
| `--color-accent-100` | `oklch(94.5% 0.038 300)` | Hover de botão secundário |
| `--color-accent-200` | `oklch(89% 0.075 300)` | `::selection` |
| `--color-accent-300` | `oklch(82% 0.12 300)` | Borda de card em hover |
| `--color-accent-400` | `oklch(72% 0.17 300)` | Acento no tema escuro |
| `--color-accent-500` | `oklch(62% 0.20 300)` | Acento base |
| `--color-accent-600` | `oklch(54% 0.215 300)` | Ação primária (claro) |
| `--color-accent-700` | `oklch(46% 0.19 300)` | Texto de link/hover |
| `--color-accent-800` | `oklch(38% 0.155 300)` | Hover escuro |
| `--color-accent-900` | `oklch(30% 0.115 300)` | Hover escuro |
| `--color-accent-950` | `oklch(23% 0.08 300)` | Sombra de acento |

**Novo token semântico (correção):**

| Token | Valor | Por quê |
|---|---|---|
| `--color-on-accent` | `var(--color-base-50)` | Substitui o `text-white` hardcoded do botão primário |

### 4.2 Tipografia

| Classe | Definição |
|---|---|
| `.heading-1` | Rubik · `clamp(3.2rem, 12vw, 6rem)` · 600 · `leading-[1.05]` · `-0.02em` |
| `.heading-2` | Rubik · `clamp(1.5rem, 4vw, 2.5rem)` · 600 · `leading-[1.1]` · `-0.01em` |
| `.heading-3` | Rubik · `clamp(1.05rem, 2vw, 1.25rem)` · 500 · `leading-tight` |
| `.heading-4` | Rubik · `clamp(0.95rem, 1.6vw, 1.125rem)` · 500 |
| `.heading-5` | Rubik · `clamp(0.75rem, 1.6vw, 0.9rem)` · 500 |
| `.subheading` | Rubik · `clamp(0.7rem, 1.2vw, 0.75rem)` · 500 · uppercase · `0.08em` |
| `.paragraph-1` | DM Sans · `clamp(1rem, 1.5vw, 1.125rem)` · `leading-normal` |
| `.paragraph-2` | DM Sans · `clamp(0.875rem, 1.2vw, 1rem)` · `leading-relaxed` |
| `.paragraph-3` | DM Sans · `clamp(0.75rem, 1vw, 0.875rem)` · `leading-normal` |
| `.link` | DM Sans · `text-sm` · 500 · underline-offset-4 · transição |
| `.value` | DM Sans · `text-3xl` · 600 · `tabular-nums` |

Fontes: **Rubik** (títulos) e **DM Sans** (corpo), ambas variáveis, carregadas
localmente com `font-display: swap`.

### 4.3 Espaçamento

Tokens semânticos derivados de `--spacing` (0.25rem):

| Token | Valor | Uso |
|---|---|---|
| `--spacing-icon-text` | `calc(var(--spacing) * 2)` | Gap entre ícone e texto |
| `--spacing-list-item` | `calc(var(--spacing) * 3)` | Gap entre itens de lista |
| `--spacing-actions` | `calc(var(--spacing) * 3)` | Gap entre botões |
| `--spacing-field` | `calc(var(--spacing) * 4)` | Gap entre campos |
| `--spacing-field-label` | `calc(var(--spacing) * 2)` | Gap entre label e input |
| `--spacing-grid-compact` | `calc(var(--spacing) * 4)` | Grid apertado |
| `--spacing-grid-default` | `calc(var(--spacing) * 6)` | Grid padrão |
| `--spacing-grid-spacious` | `calc(var(--spacing) * 8)` | Grid espaçoso |
| `--spacing-title-content` | `calc(var(--spacing) * 8)` | Gap entre título e conteúdo |
| `--spacing-heading-content` | `calc(var(--spacing) * 3)` | Gap entre heading e texto |
| `--spacing-card` | `calc(var(--spacing) * 6)` | Padding de card |
| `--spacing-button-x` | `calc(var(--spacing) * 6)` | Padding horizontal de botão |

Tokens adicionados pela correção:

| Token | Valor | Uso |
|---|---|---|
| `--spacing-chip-x` | `calc(var(--spacing) * 2.5)` | Padding X dos chips de stack |
| `--spacing-chip-y` | `calc(var(--spacing) * 1)` | Padding Y dos chips de stack |

### 4.4 Gradientes e superfícies

| Utilitário | Comportamento |
|---|---|
| `gradient-accent-strong` | `linear-gradient(180deg, strong-from, strong-to)` |
| `gradient-accent-soft` | `linear-gradient(180deg, soft-from, soft-to)` |
| `text-gradient-accent-strong` | Mesmo gradiente com `background-clip: text` |
| `text-gradient-accent-soft` | Idem, versão suave |

| Tokens de gradiente | Claro | Escuro |
|---|---|---|
| strong-from / strong-to | `accent-600` → `accent-700` | `accent-400` → `accent-500` |
| soft-from / soft-to | `accent-500` → `accent-600` | `accent-500` → `accent-600` |

**Correção — grid unificado:** `grid-backdrop` e `hero-grid` tinham implementação
duplicada. Agora existe uma única regra de fundo/máscara; `hero-grid` apenas
sobrescreve `--grid-mask`:

| Classe | `--grid-mask` |
|---|---|
| `.grid-backdrop` | `radial-gradient(110% 110% at 16% 8%, black 0%, transparent 58%)` |
| `.hero-grid` | `radial-gradient(100% 100% at 0% 0%, black 0%, transparent 65%)` |

### 4.5 Focus ring

**Correção:** o mesmo conjunto de 4 classes estava repetido em ~10 arquivos.
Agora existe um único utilitário:

```css
@utility focus-ring {
  @apply focus-visible:outline-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 dark:focus-visible:outline-accent-400;
}
```

Uso: `className="focus-ring ..."`. Nunca mais escreva as classes de outline à mão.

### 4.6 Motion / Reveal

`[data-reveal]` começa com `opacity: 0` e `translateY(1rem)`, transição de
`600ms ease`. `.is-visible` resolve. `prefers-reduced-motion` desliga tudo.
O hook `useReveal` (seção 5.5) aplica `.is-visible` via `IntersectionObserver`.

---

### CSS completo — `tokens.css`

```css
@import "tailwindcss";

@font-face {
  font-family: "Rubik";
  src: url("../assets/fonts/Rubik-VariableFont_wght.ttf") format("truetype");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "DM Sans";
  src: url("../assets/fonts/DMSans-VariableFont_opsz,wght.ttf") format("truetype");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}

html {
  scroll-behavior: smooth;
}

::selection {
  background: var(--color-accent-200);
  color: var(--color-base-950);
}

@custom-variant dark (&:where(.dark, .dark *));

@layer base {
  :root {
    --gradient-accent-strong-from: var(--color-accent-600);
    --gradient-accent-strong-to: var(--color-accent-700);
    --gradient-accent-soft-from: var(--color-accent-500);
    --gradient-accent-soft-to: var(--color-accent-600);
  }

  .dark {
    color-scheme: dark;
    --gradient-accent-strong-from: var(--color-accent-400);
    --gradient-accent-strong-to: var(--color-accent-500);
    --gradient-accent-soft-from: var(--color-accent-500);
    --gradient-accent-soft-to: var(--color-accent-600);
  }

  body {
    @apply bg-base-50 text-base-950 dark:bg-base-950 dark:text-base-100 antialiased;
  }
}

@theme {
  /* Tipografia */
  --font-base: "DM Sans", sans-serif;
  --font-heading: "Rubik", sans-serif;

  /* Cores neutras */
  --color-base-50: oklch(98.5% 0.004 265);
  --color-base-100: oklch(96% 0.006 265);
  --color-base-200: oklch(92% 0.009 265);
  --color-base-300: oklch(86% 0.011 265);
  --color-base-400: oklch(76% 0.013 265);
  --color-base-500: oklch(65% 0.015 265);
  --color-base-600: oklch(54% 0.016 265);
  --color-base-700: oklch(44% 0.015 265);
  --color-base-800: oklch(34% 0.013 265);
  --color-base-900: oklch(25% 0.011 265);
  --color-base-950: oklch(16% 0.010 265);

  /* Cor de destaque */
  --color-accent-50: oklch(97.5% 0.018 300);
  --color-accent-100: oklch(94.5% 0.038 300);
  --color-accent-200: oklch(89% 0.075 300);
  --color-accent-300: oklch(82% 0.12 300);
  --color-accent-400: oklch(72% 0.17 300);
  --color-accent-500: oklch(62% 0.20 300);
  --color-accent-600: oklch(54% 0.215 300);
  --color-accent-700: oklch(46% 0.19 300);
  --color-accent-800: oklch(38% 0.155 300);
  --color-accent-900: oklch(30% 0.115 300);
  --color-accent-950: oklch(23% 0.08 300);

  /* Cor semântica de texto sobre acento (substitui text-white) */
  --color-on-accent: var(--color-base-50);

  /* Espaçamentos semânticos */
  --spacing-icon-text: calc(var(--spacing) * 2);
  --spacing-list-item: calc(var(--spacing) * 3);
  --spacing-actions: calc(var(--spacing) * 3);
  --spacing-field: calc(var(--spacing) * 4);
  --spacing-field-label: calc(var(--spacing) * 2);
  --spacing-grid-compact: calc(var(--spacing) * 4);
  --spacing-grid-default: calc(var(--spacing) * 6);
  --spacing-grid-spacious: calc(var(--spacing) * 8);
  --spacing-title-content: calc(var(--spacing) * 8);
  --spacing-heading-content: calc(var(--spacing) * 3);
  --spacing-card: calc(var(--spacing) * 6);
  --spacing-button-x: calc(var(--spacing) * 6);
  --spacing-chip-x: calc(var(--spacing) * 2.5);
  --spacing-chip-y: calc(var(--spacing) * 1);
}
```

### CSS completo — `utilities.css`

```css
@utility gradient-accent-strong {
  background-image: linear-gradient(
    180deg,
    var(--gradient-accent-strong-from),
    var(--gradient-accent-strong-to)
  );
}

@utility gradient-accent-soft {
  background-image: linear-gradient(
    180deg,
    var(--gradient-accent-soft-from),
    var(--gradient-accent-soft-to)
  );
}

@utility text-gradient-accent-strong {
  background-image: linear-gradient(
    180deg,
    var(--gradient-accent-strong-from),
    var(--gradient-accent-strong-to)
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

@utility text-gradient-accent-soft {
  background-image: linear-gradient(
    180deg,
    var(--gradient-accent-soft-from),
    var(--gradient-accent-soft-to)
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

/* Focus unificado — usar sempre esta classe */
@utility focus-ring {
  @apply focus-visible:outline-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 dark:focus-visible:outline-accent-400;
}

@layer components {
  .container-page {
    @apply mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12;
  }

  .section {
    @apply scroll-mt-14 py-16 sm:scroll-mt-16 sm:py-20 lg:py-24;
  }

  .hero-surface {
    background-color: var(--color-base-50);
    background-image:
      radial-gradient(
        120% 120% at 12% 0%,
        color-mix(in oklab, var(--color-accent-300) 22%, transparent) 0%,
        transparent 55%
      ),
      radial-gradient(
        90% 90% at 100% 100%,
        color-mix(in oklab, var(--color-accent-400) 16%, transparent) 0%,
        transparent 60%
      );
  }

  .dark .hero-surface {
    background-color: var(--color-base-950);
    background-image:
      radial-gradient(
        120% 120% at 12% 0%,
        color-mix(in oklab, var(--color-accent-500) 26%, transparent) 0%,
        transparent 55%
      ),
      radial-gradient(
        90% 90% at 100% 100%,
        color-mix(in oklab, var(--color-accent-700) 30%, transparent) 0%,
        transparent 60%
      );
  }

  /* Grid unificado: uma única implementação, duas variações de máscara */
  .grid-backdrop {
    --grid-mask: radial-gradient(
      110% 110% at 16% 8%,
      black 0%,
      transparent 58%
    );
    --grid-line: var(--color-base-600);

    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image:
      linear-gradient(
        to right,
        color-mix(in oklab, var(--grid-line) 14%, transparent) 1px,
        transparent 1px
      ),
      linear-gradient(
        to bottom,
        color-mix(in oklab, var(--grid-line) 14%, transparent) 1px,
        transparent 1px
      );
    background-size: 48px 48px;
    -webkit-mask-image: var(--grid-mask);
    mask-image: var(--grid-mask);
  }

  .dark .grid-backdrop {
    --grid-line: var(--color-base-400);
  }

  .hero-grid {
    --grid-mask: radial-gradient(
      100% 100% at 0% 0%,
      black 0%,
      transparent 65%
    );
  }

  .heading-1 {
    @apply font-heading text-[clamp(3.2rem,12vw,6rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-balance;
  }
  .heading-2 {
    @apply font-heading text-[clamp(1.5rem,4vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.01em] text-balance;
  }
  .heading-3 {
    @apply font-heading text-[clamp(1.05rem,2vw,1.25rem)] leading-tight font-medium;
  }
  .heading-4 {
    @apply font-heading text-[clamp(0.95rem,1.6vw,1.125rem)] leading-tight font-medium tracking-normal;
  }
  .heading-5 {
    @apply font-heading text-[clamp(0.75rem,1.6vw,0.9rem)] leading-tight font-medium tracking-normal;
  }
  .subheading {
    @apply font-heading text-[clamp(0.7rem,1.2vw,0.75rem)] leading-tight font-medium tracking-[0.08em] uppercase;
  }
  .paragraph-1 {
    @apply font-base text-[clamp(1rem,1.5vw,1.125rem)] leading-normal tracking-[0.01em] text-pretty;
  }
  .paragraph-2 {
    @apply font-base text-[clamp(0.875rem,1.2vw,1rem)] leading-relaxed tracking-[0.01em] text-pretty;
  }
  .paragraph-3 {
    @apply font-base text-[clamp(0.75rem,1vw,0.875rem)] leading-normal tracking-[0.01em] text-pretty;
  }
  .link {
    @apply font-base text-base-700 hover:text-accent-700 focus-visible:outline-accent-500 dark:text-base-300 dark:hover:text-accent-400 dark:focus-visible:outline-accent-400 text-sm leading-relaxed font-medium tracking-[0.01em] underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2;
  }
  .value {
    @apply font-base text-3xl font-semibold tabular-nums;
  }
}

@layer utilities {
  [data-reveal] {
    opacity: 0;
    transform: translateY(1rem);
    transition:
      opacity 600ms ease,
      transform 600ms ease;
  }

  [data-reveal].is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (prefers-reduced-motion: reduce) {
    [data-reveal] {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
}
```

> Nota: `.link` recebeu `text-base-700 dark:text-base-300` para ser autossuficiente.
> Antes, cada uso precisava repetir essas classes.

---

## 5. Componentes

### 5.1 Button (polimórfico)

**Correção:** `Button.tsx` e `LinkButton.tsx` tinham lógica idêntica. Agora um só
componente com `as`, no mesmo padrão do `Card`.

`buttonStyles.ts`:

```ts
import { twMerge } from "tailwind-merge";

export type ButtonVariant = "primary" | "secondary";

const variants: Record<ButtonVariant, string> = {
  primary:
    "gradient-accent-strong text-on-accent shadow-sm shadow-accent-950/10 hover:brightness-105 hover:shadow-md dark:shadow-black/30",
  secondary:
    "border border-base-400 bg-base-50/80 text-base-700 hover:border-accent-500 hover:bg-accent-100 hover:text-accent-800 dark:border-base-800 dark:bg-base-900 dark:text-base-300 dark:hover:border-accent-500 dark:hover:bg-accent-900 dark:hover:text-accent-200",
};

interface ButtonClassNameOptions {
  variant?: ButtonVariant;
  hasText?: boolean;
  className?: string;
}

export function buttonClassName({
  variant = "primary",
  hasText = true,
  className = "",
}: ButtonClassNameOptions) {
  return twMerge(
    `paragraph-3 focus-ring font-medium cursor-pointer inline-flex h-10 shrink-0 items-center justify-center gap-icon-text whitespace-nowrap rounded-full transition-all duration-200 active:scale-[0.98] sm:h-11 ${
      variants[variant]
    } ${hasText ? "px-button-x" : "aspect-square"}`,
    className,
  );
}
```

`Button.tsx`:

```tsx
import type { LucideIcon } from "lucide-react";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { buttonClassName, type ButtonVariant } from "./buttonStyles";

type ButtonOwnProps = {
  text?: string;
  Icon?: LucideIcon;
  variant?: ButtonVariant;
};

type ButtonProps<T extends ElementType> = ButtonOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof ButtonOwnProps | "as">;

export default function Button<T extends ElementType = "button">({
  as,
  text,
  Icon,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps<T>) {
  const Component = (as ?? "button") as ElementType;

  return (
    <Component
      {...props}
      className={buttonClassName({
        variant,
        hasText: Boolean(text),
        className,
      })}
    >
      {text && <span>{text}</span>}
      {Icon && <Icon size={16} aria-hidden="true" />}
    </Component>
  );
}
```

Migração: onde era `<LinkButton href=... />`, use `<Button as="a" href=... />`.
O arquivo `LinkButton.tsx` pode ser removido.

**Correção extra:** o ícone agora tem `aria-hidden="true"`. Para botões só com
ícone, forneça `aria-label` na prop (ex.: `aria-label="Alternar tema"`).

### 5.2 Card (com variantes)

**Correção:** existiam 4 "tipos de card" informais espalhados (`Services`, `Projects`,
`Skills`, `About`, `Contact`). Agora são variantes oficiais.

`cardStyles.ts`:

```ts
import { twMerge } from "tailwind-merge";

export type CardVariant = "default" | "interactive" | "featured" | "subtle";

const variants: Record<CardVariant, string> = {
  default:
    "border-base-200 bg-base-50 shadow-sm dark:border-base-800 dark:bg-base-900 dark:shadow-black/30",
  interactive:
    "border-base-200 bg-base-50 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-accent-300 hover:shadow-md dark:border-base-800 dark:bg-base-900 dark:shadow-black/30 dark:hover:border-accent-500",
  featured:
    "border-accent-300 bg-base-50 shadow-lg shadow-accent-500/10 dark:border-accent-800 dark:bg-base-950 dark:shadow-accent-400/5",
  subtle:
    "border-base-200 bg-base-100 dark:border-base-800 dark:bg-base-950/60",
};

const cardBase = "rounded-2xl border transition-colors duration-200";

interface CardClassNameOptions {
  variant?: CardVariant;
  className?: string;
}

export function cardClassName(
  options: CardVariant | CardClassNameOptions = "default",
) {
  const { variant, className } =
    typeof options === "string"
      ? { variant: options, className: "" }
      : {
          variant: options.variant ?? "default",
          className: options.className ?? "",
        };

  return twMerge(cardBase, variants[variant], className);
}
```

`Card.tsx`:

```tsx
import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from "react";
import { cardClassName, type CardVariant } from "./cardStyles";

type CardProps<T extends ElementType> = {
  as?: T;
  variant?: CardVariant;
  className?: string;
  children?: ReactNode;
} & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "variant" | "className" | "children"
>;

export default function Card<T extends ElementType = "div">({
  as,
  variant = "default",
  className = "",
  children,
  ...props
}: CardProps<T>) {
  const Component = (as ?? "div") as ElementType;

  return (
    <Component className={cardClassName({ variant, className })} {...props}>
      {children}
    </Component>
  );
}
```

Uso:

```tsx
<Card as="li" variant="featured" className="p-card gap-title-content flex flex-col">
  ...
</Card>
```

### 5.3 SectionHeader

```tsx
import { twMerge } from "tailwind-merge";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  id?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  id,
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={twMerge("max-w-2xl", className)}>
      <p className="subheading mb-1 flex items-center gap-icon-text">
        <span className="gradient-accent-strong size-1.5 rounded-full" />
        <span className="text-gradient-accent-strong">{eyebrow}</span>
      </p>
      <h2 className="heading-2 text-base-950 dark:text-base-200" id={id}>
        {title}
      </h2>
    </header>
  );
}
```

### 5.4 BrandIcon

Ícones sociais via CSS `mask` (herdam `currentColor`, funcionam em ambos os temas).

```tsx
import githubIcon from "../../assets/images/github-brands-solid-full.svg";
import instagramIcon from "../../assets/images/instagram-brands-solid-full.svg";
import linkedinIcon from "../../assets/images/linkedin-brands-solid-full.svg";
import { twMerge } from "tailwind-merge";

const icons = {
  github: githubIcon,
  instagram: instagramIcon,
  linkedin: linkedinIcon,
};

export type Brand = keyof typeof icons;

interface BrandIconProps {
  brand: Brand;
  className?: string;
}

export default function BrandIcon({ brand, className = "" }: BrandIconProps) {
  const icon = icons[brand];

  return (
    <span
      aria-hidden="true"
      className={twMerge("bg-current inline-block size-4 shrink-0", className)}
      style={{
        maskImage: `url("${icon}")`,
        maskPosition: "center",
        maskRepeat: "no-repeat",
        maskSize: "contain",
        WebkitMaskImage: `url("${icon}")`,
        WebkitMaskPosition: "center",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
      }}
    />
  );
}
```

### 5.5 useReveal

```ts
import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}
```

> **Atenção:** o hook roda uma vez no mount. Para conteúdo inserido depois
> (listas assíncronas), chame `observer.observe()` nesses elementos ou adicione
> um `MutationObserver`. Elementos que nunca entram em viewport ficam invisíveis
> se o JS falhar — por isso a regra de acessibilidade: sempre com
> `prefers-reduced-motion` e fallback sem JS via `noscript` CSS.

### 5.6 useTheme

**Correção:** o toggle antigo trocava a classe no `<body>` mas sempre exibia o
ícone `Sun`, não persistia a escolha e ignorava a preferência do sistema.

```ts
import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "portfolio-theme";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return { theme, toggleTheme };
}
```

Uso no header:

```tsx
import { Moon, Sun } from "lucide-react";
import Button from "./shared/Button";
import { useTheme } from "../hooks/useTheme";

const { theme, toggleTheme } = useTheme();

<Button
  Icon={theme === "dark" ? Sun : Moon}
  variant="secondary"
  aria-label={
    theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
  }
  onClick={toggleTheme}
/>;
```

---

## 6. Exemplos de uso

### Botões

```tsx
<Button text="Baixar Currículo" Icon={Download} />
<Button text="Entrar em Contato" Icon={Phone} variant="secondary" />
<Button as="a" href={demoURL} text="Ver Projeto" Icon={ExternalLink} />
<Button Icon={Sun} variant="secondary" aria-label="Ativar tema claro" />
```

### Cards

```tsx
<Card variant="default" className="p-card">Conteúdo</Card>
<Card as="li" variant="interactive" className="p-card">Projeto</Card>
<Card as="li" variant="featured" className="p-card">Plano destaque</Card>
<Card as="li" variant="subtle" className="p-4">Contato</Card>
```

### Chips de stack (substitui `px-2.5 py-1`)

```tsx
<li className="border-base-200 bg-base-100 text-base-800 hover:border-accent-300 hover:bg-accent-100 hover:text-accent-700 dark:border-base-800 dark:bg-base-900 dark:text-base-300 dark:hover:border-accent-500 dark:hover:bg-accent-900 dark:hover:text-accent-300 rounded-full border px-chip-x py-chip-y text-xs font-medium transition-colors duration-200">
  {item}
</li>
```

### Formulário com submit

```tsx
import type { FormEvent } from "react";

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const payload = {
    name: String(data.get("name") ?? ""),
    email: String(data.get("email") ?? ""),
    message: String(data.get("message") ?? ""),
  };
  // enviar payload para a API
}
```

### Quebra de palavra longa (e-mail/URL)

```tsx
<a className="link wrap-anywhere" href={href}>{value}</a>
```

> `wrap-break-word` não existe no Tailwind v4. Use `wrap-anywhere`.

### Fundo gradeado

```tsx
<div className="hero-surface relative ...">
  <div className="hero-grid" aria-hidden="true" />
  ...
</div>
```

---

## 7. Correções aplicadas (antes → depois)

| # | Antes | Depois | Motivo |
|---|---|---|---|
| 1 | `text-white` no botão primário | `text-on-accent` | Cor semântica, sem hardcoded |
| 2 | `bg-white` no card featured | `bg-base-50` | Mantém a escala `base-*` |
| 3 | `dark:bg-black` em Serviços | `dark:bg-base-950` | Mantém a escala `base-*` |
| 4 | 4 classes de `focus-visible` repetidas em ~10 arquivos | `.focus-ring` | Single source of truth |
| 5 | `wrap-break-word` | `wrap-anywhere` | Utility válida no Tailwind v4 |
| 6 | `Button` + `LinkButton` duplicados | `Button` com `as` | Um componente, duas renderizações |
| 7 | Cards com estilos ad-hoc em 5 arquivos | `variant` em `cardStyles` | 4 variantes oficiais |
| 8 | `grid-backdrop` e `hero-grid` duplicados | Uma regra + `--grid-mask` | Elimina cópia |
| 9 | `px-2.5 py-1` nos chips | `px-chip-x py-chip-y` | Tokenização |
| 10 | `Tab = "frontEnd" \| ... \| "uiUx"` sem categoria | Remover `uiUx` do union | Tipo sem estado possível |
| 11 | `serviceInfo.tsx` vazio (0 bytes) | Remover arquivo | Limpeza |
| 12 | Toggle sempre com ícone `Sun`, sem persistência | `useTheme` + ícone dinâmico | Correção funcional |
| 13 | `<form>` sem `onSubmit` | `handleSubmit` com `preventDefault` | Evita reload da página |
| 14 | `aria-current="true"` nos dots | `aria-current="location"` | Semântica correta e consistente com `"page"` do Stepper |
| 15 | Ícone do botão sem `aria-hidden` | `aria-hidden="true"` | Evita leitura dupla por leitores de tela |
| 16 | `.link` dependia de classes externas | Inclui `text-base-700 dark:text-base-300` | Autossuficiência |
| 17 | Aspas/estilo misturados, Prettier sem config | Configurar Prettier + script `format` | Consistência de código |
| 18 | `clsx` instalado sem uso | Usar com `twMerge` em condicionais | Aproveitar dependência |

---

## 8. Regras de consistência

1. **Cor:** apenas `base-*`, `accent-*`, `on-accent` e `currentColor`. Nunca `white`, `black` ou hex.
2. **Espaçamento:** prefira tokens `--spacing-*`. Números literais só em protótipo.
3. **Tipografia:** use `.heading-*` / `.paragraph-*` / `.subheading`. Nunca `text-sm font-medium` solto.
4. **Foco:** sempre `.focus-ring`.
5. **Ações:** sempre `<Button>` (com `as` quando âncora). Nunca `<button>`/`<a>` cru com classes de botão.
6. **Superfícies:** sempre `<Card>` com `variant` explícito.
7. **Título de seção:** sempre `<SectionHeader>`.
8. **Animação de entrada:** `data-reveal` + `useReveal()` no topo da árvore.
9. **Tema:** nunca manipule `.dark` diretamente; use `useTheme`.
10. **Ícones:** `lucide-react` para UI, `BrandIcon` para marcas sociais, SVG importado para stacks.
11. **Acessibilidade:** todo ícone decorativo com `aria-hidden`; todo botão-ícone com `aria-label`.
12. **Formatação:** Prettier + `prettier-plugin-tailwindcss` em todo commit.

---

## 9. Checklist

Antes de considerar um componente "pronto para o design system":

- [ ] Usa apenas tokens de cor da escala `base`/`accent`
- [ ] Usa `.focus-ring` para estado de foco
- [ ] Usa `.heading-*` / `.paragraph-*` para texto
- [ ] Usa `gap-icon-text`, `p-card`, etc. em vez de valores literais
- [ ] Funciona nos temas claro e escuro (testar os dois)
- [ ]Ícones decorativos têm `aria-hidden="true"`
- [ ] Controles não textuais têm `aria-label`
- [ ] Respeita `prefers-reduced-motion`
- [ ] Sem `white`, `black`, hex ou `text-sm font-medium` soltos
- [ ] Passou no Prettier com o plugin Tailwind

---

## 10. Guia de migração

Para aplicar em um projeto que usa a versão antiga:

1. Substitua `src/styles/global.css` por `tokens.css` + `utilities.css` (seção 4).
2. Apague `LinkButton.tsx` e troque `<LinkButton />` por `<Button as="a" />`.
3. Troque `cardClassName("...")` por `cardClassName({ variant, className })`.
4. Adicione `variant` aos `<Card>` conforme a tabela:
   - `About`/`Contact` → `default`
   - `Skills`/`Projects` → `interactive`
   - `Services` (card `main`) → `featured`
   - demais cards de `Services` → `default`
5. Substitua as classes de foco repetidas por `focus-ring`.
6. Substitua `wrap-break-word` por `wrap-anywhere`.
7. Substitua `px-2.5 py-1` por `px-chip-x py-chip-y`.
8. Remova `uiUx` do tipo `Tab` e apague `serviceInfo.tsx`.
9. Troque o toggle de tema por `useTheme`.
10. Adicione `onSubmit` ao formulário.
11. Rode `prettier --write .` e `npm run build`.

**Validação final:** `npm run build` e `npm run lint` sem erros; conferir visualmente
as seções Hero, Sobre, Habilidades, Projetos, Serviços, Contato e Footer nos
dois temas.
