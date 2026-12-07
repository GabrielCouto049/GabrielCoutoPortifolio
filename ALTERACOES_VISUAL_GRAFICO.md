# Alterações — Visual gráfico (branch `feat/visual-grafico`)

## Resumo

Adiciona um vocabulário de formas, linhas e padrões para dar personalidade à
interface **sem sacrificar a simplicidade**. Direção "Blueprint" (A) com toque de
"Aurora lines" (B), em intensidade sutil. Substitui a tentativa anterior (branch
`feat/charme-marca`, abandonada) que era tipográfica demais.

Tudo em CSS/SVG inline: sem JS novo, sem imagens novas e sem efeitos caros.

## 1. Grid técnico no Hero

- `src/styles/global.css`: utilitário `.grid-backdrop` (linhas de 1px a cada
  48px, `base-600`/`base-400` a 14%, com máscara radial para dissolver nas
  bordas) + variante `.dark`.
- `src/components/Hero.tsx`: camada `<div className="grid-backdrop" aria-hidden />`
  no fundo do Hero.

## 2. Line-art de arcos + marcas de canto no Hero

- `src/components/shared/graphics/HeroLines.tsx`: SVG inline com arcos
  concêntricos finos e nós, em `currentColor` (accent), opacidades baixas.
- Posicionado à direita do Hero, atrás do texto, `hidden md:flex`, `aria-hidden`,
  `pointer-events-none`.
- `src/components/shared/graphics/CornerMarks.tsx`: quatro cantos `⌐ ⌟` com
  borda accent, reutilizável.
- No Hero, emoldura o bloco de texto (`-inset-3`, apenas `md+`).

## 3. Marcas de canto nos cards + divisores técnicos

- `CornerMarks` aplicado nos cards de **Projetos** e **Serviços**, oculto por
  padrão e visível no `group-hover` (transição de opacidade), com `z-10`.
- `src/components/shared/graphics/TechnicalDivider.tsx`: linha tracejada 1px
  (utilitário `.technical-rule`) com ticks `+` nas pontas.
- Inserido no `App.tsx` entre as seções (Sobre, Habilidades, Projetos, Serviços,
  Contato).

## Acessibilidade e restrições

- Elementos decorativos com `aria-hidden` e `pointer-events-none`.
- Sem animações chamativas; apenas transição de opacidade no hover.
- Versões clara e escura; contraste do texto preservado (grid/line-art ficam
  atrás e com baixa opacidade).
- Sem alteração de layout, espaçamentos ou paleta Aurora.

## Arquivos

- `src/styles/global.css` — `.grid-backdrop`, `.technical-rule`.
- `src/components/shared/graphics/HeroLines.tsx` (novo).
- `src/components/shared/graphics/CornerMarks.tsx` (novo).
- `src/components/shared/graphics/TechnicalDivider.tsx` (novo).
- `src/components/Hero.tsx`, `src/components/Projects/Projects.tsx`,
  `src/components/Services.tsx`, `src/App.tsx`.

## Verificação

- `npm run lint`: sem erros.
- `npm run build`: sucesso.
- Utilitários confirmados no CSS gerado (`.grid-backdrop`, `.technical-rule`).
