# Alterações — cores e tipografia (branch `cores-tipografia`)

Branch criada a partir da `main`. Aplica **somente** ajustes de cor e tipografia,
mantendo a arquitetura existente de `dark:` cru (sem tokens semânticos), sem SVG
e sem consolidações equivalentes.

## Gradientes (`src/styles/global.css`, tema claro)

- `--gradient-accent-strong-from`: `accent-500` → `accent-600`
- `--gradient-accent-strong-to`: `accent-600` → `accent-700`
- `--gradient-accent-soft-from`: `accent-400` → `accent-500`
- `--gradient-accent-soft-to`: `accent-500` → `accent-600`

Tema escuro permanece inalterado.

## Tipografia (`src/styles/global.css`)

- `.heading-1`: `leading-none` → `leading-[1.05]`
- `.heading-4`: `tracking-wider` → `tracking-normal`
- `.subheading`: `clamp(0.65rem,...)` → `clamp(0.7rem,...)` e `leading-none` → `leading-tight`
- `.paragraph-3`: `leading-relaxed` → `leading-normal`
- `.value`: `tabular-nums` + correção do `;` faltante
- Botões: `font-medium` em `shared/buttonStyles.ts`

## Correções de contraste (mantendo `dark:`)

- `Contact.tsx`: placeholders `base-400` → `base-600` (claro); caixa de ícone com
  `bg-accent-100 text-accent-700` / `dark:bg-accent-900 dark:text-accent-300`.
- `Services.tsx`: rótulo "A partir de:" `base-500` → `base-600` (claro).
- `Skills.tsx`: aba ativa `text-gradient-accent-strong` → `text-accent-700`
  (`dark:text-accent-300`) e `dark:bg-base-700` → `dark:bg-base-800`.
- `MobileMenu.tsx`: hover do link trocado de gradiente para tint sólido
  (`bg-accent-100`/`dark:bg-accent-900`).
- `Projects/Projects.tsx`: hover dos badges trocado de gradiente para tint sólido.
- `Projects/Stepper.tsx`: etapa ativa com `bg-linear-to-b from-accent-600 to-accent-700`
  nos dois temas (removido `dark:text-accent-950`).
- `shared/buttonStyles.ts`: primário `hover:brightness-115` → `105`; secundário
  com hover em tint sólido (`bg-accent-100`/`dark:bg-accent-900`).

## Fora do escopo (não aplicado)

- Tokens semânticos / `@theme inline` / `color-scheme`.
- Troca do toggle de `document.body` para `documentElement`.
- SVG e grid do Hero.
- Consolidações equivalentes de tons e remoções de overrides `dark:` equivalentes.

## Verificação

- `npm run lint`: sem erros.
- `npm run build`: sucesso.
- CSS gerado confirmado: gradientes `strong` 600→700 / `soft` 500→600, `.subheading`
  com `0.7rem`/`leading-tight`, `.value` com `tabular-nums` e `hover:bg-accent-100`.
