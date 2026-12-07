# Alterações — Tema centralizado, contraste, tipografia e SVG do Hero

Branch de trabalho: `backup` (`main` permanece intacta em `ab3e686`).

## 1. Dark mode centralizado em tokens semânticos

Antes o tema claro/escuro era feito com `dark:` espalhado pelo markup. Agora as
cores vivem em **tokens semânticos** definidos em `src/styles/global.css`:

- Cada token é uma variável (`--canvas`, `--ink`, `--brand`, ...) mapeada para
  `--color-*` em `@theme`.
- `:root` define os valores do tema claro e `.dark` sobrescreve os do escuro.
- `@custom-variant dark (&:where(.dark, .dark *))` continua controlando o toggle
  via `document.body.classList.toggle("dark")`.

Grupos de tokens:

- Superfícies: `canvas, surface, surface-muted, surface-deep, card, card-raised, panel, field, header, footer`
- Texto: `ink, body, muted, subtle, placeholder`
- Bordas: `line, line-strong, line-hover, hover`
- Destaque: `brand, brand-hover, brand-icon, brand-surface, brand-line, brand-focus, brand-ring`
- Sombra: `shade`

Componentes migrados para tokens (sem `dark:`):

- `Header.tsx`, `MobileMenu.tsx`
- `About.tsx`, `Skills.tsx`, `Contact.tsx`, `Services.tsx`
- `Projects/Projects.tsx`, `Projects/Stepper.tsx`
- `shared/cardStyles.ts`, `shared/buttonStyles.ts`, `shared/SectionHeader.tsx`
- `Hero.tsx`
- utilitário `.link` em `global.css`

`Footer.tsx` foi mantido com a paleta crua (`base-950`, `base-300`, ...) de
propósito: ele é sempre escuro nos dois temas, então tokens que invertem
quebrariam o contraste.

## 2. Ajustes pontuais de contraste

- Placeholder de formulário mais escuro no claro (`placeholder` = base-600).
- Rótulo de preço/serviço usando `text-subtle` (base-600 no claro).
- Botão secundário com hover em tint sólido (`brand-surface` + `brand-hover`).
- Aba ativa de Skills com cor sólida (`text-brand`).
- Caixa de ícone do Contact com `bg-brand-surface` + `text-brand`.
- Hover de itens de menu/badges com tint sólido em vez de gradiente.
- Stepper ativo com gradiente `accent-600 → accent-700` e `text-accent-50`.
- Botão primário com gradiente `accent-600 → accent-700` + `brightness-105`.
- Subtítulo do Hero corrigido ao ajustar o gradiente `soft` para 500→600 no claro.

## 3. Tipografia

- `.heading-1`: `leading-[1.05]`.
- `.heading-4`: `tracking-normal`.
- `.subheading`: `clamp(0.7rem, 1.2vw, 0.75rem)` + `leading-tight`.
- `.paragraph-3`: `leading-normal`.
- `.value`: `tabular-nums` (e correção de `;` faltante).
- Botões com `font-medium`.

## 4. SVG "Aurora Code Orb" no Hero

- Hero em grid de 2 colunas no `lg`; SVG aparece à direita (`hidden lg:block`,
  `aria-hidden`, `max-w-[460px]`).
- SVG usa `var(--color-accent-*)`, então se adapta claro/escuro.
- Headline e subtítulo mantêm os gradientes `text-gradient-accent-strong` / `soft`.

## 5. Verificação

- `npm run lint`: sem erros.
- `npm run build`: build concluído com sucesso.
- Observação: o aviso de `heroBackgroundLight.webp` vem de um trecho de código
  no arquivo `.md` de resumo anterior sendo lido pelo scanner do Tailwind; não
  há referência nas fontes.
