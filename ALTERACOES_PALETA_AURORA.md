# Alterações — Nova paleta "Aurora"

## Resumo
Substituição completa da paleta de cores do portfólio, saindo do esquema
"verde esmeralda + neutro quente" para **"Aurora"**: base grafite frio
(azul-violeta) com destaque violeta→magenta elétrico. O fundo do Hero deixou de
usar imagens `.webp` e passou a usar um gradiente CSS sutil derivado da paleta.

## Arquivos alterados

### `src/styles/global.css`
Bloco `@theme` (única fonte de verdade das cores):

- **Cores neutras (`--color-base-*`)**: hue trocado de `330` (quente) para
  `265` (grafite frio), mantendo a mesma rampa de luminosidade.
- **Cor de destaque (`--color-accent-*`)**: hue trocado de `155` (verde) para
  `300` (violeta-magenta), com nova rampa de crominância/luminosidade.
- Corrigido valor inválido que existia em `--color-accent-50`
  (`oklch(97-.5% ...)` → `oklch(97.5% 0.018 300)`).
- Novo utilitário de componente `.hero-surface` (e variante `.dark
  .hero-surface`) com gradientes radiais sutis via `color-mix`, usando os
  tokens `accent-*` e `base-*`.

### `src/components/Hero.tsx`
- Removidas as classes de imagem de fundo
  (`bg-[url(...heroBackgroundLight.webp)]` e a variante `dark:`), `bg-cover`,
  `bg-center` e `bg-no-repeat`.
- Adicionada a classe `hero-surface`, que agora provê o fundo em gradiente e
  acompanha automaticamente o tema claro/escuro.

## Observações
- Nenhum componente precisou ser alterado além do Hero, pois todos usam apenas
  classes semânticas `base-*` / `accent-*` derivadas do `@theme`.
- As imagens `src/assets/images/heroBackgroundLight.webp` e
  `heroBackgroundDark.webp` foram mantidas no repositório, porém não são mais
  referenciadas.
- Verificações executadas com sucesso: `npm run lint` e `npm run build`.

## Paleta final

### Base (hue 265)
| Token | OKLCH |
|---|---|
| 50 | `oklch(98.5% 0.004 265)` |
| 100 | `oklch(96% 0.006 265)` |
| 200 | `oklch(92% 0.009 265)` |
| 300 | `oklch(86% 0.011 265)` |
| 400 | `oklch(76% 0.013 265)` |
| 500 | `oklch(65% 0.015 265)` |
| 600 | `oklch(54% 0.016 265)` |
| 700 | `oklch(44% 0.015 265)` |
| 800 | `oklch(34% 0.013 265)` |
| 900 | `oklch(25% 0.011 265)` |
| 950 | `oklch(16% 0.010 265)` |

### Accent (hue 300)
| Token | OKLCH |
|---|---|
| 50 | `oklch(97.5% 0.018 300)` |
| 100 | `oklch(94.5% 0.038 300)` |
| 200 | `oklch(89% 0.075 300)` |
| 300 | `oklch(82% 0.12 300)` |
| 400 | `oklch(72% 0.17 300)` |
| 500 | `oklch(62% 0.20 300)` |
| 600 | `oklch(54% 0.215 300)` |
| 700 | `oklch(46% 0.19 300)` |
| 800 | `oklch(38% 0.155 300)` |
| 900 | `oklch(30% 0.115 300)` |
| 950 | `oklch(23% 0.08 300)` |
