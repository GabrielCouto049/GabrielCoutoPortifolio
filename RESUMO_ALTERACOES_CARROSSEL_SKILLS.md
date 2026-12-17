# Resumo das alterações - Carrossel de Skills

## Objetivo
Corrigir o carrossel da seção de habilidades, que estava com comportamento quebrado.

## Alterações realizadas

### 1. Correção do estado e da navegação do carrossel
- Removida a lógica quebrada baseada em `currentIndex` + `visibleCardsQtt` fixo.
- Implementado controle por referência do trilho (`trackRef`) com rolagem horizontal real (`scrollBy`).
- Adicionados estados `canPrev` e `canNext` para refletir corretamente quando há navegação disponível.

### 2. Comportamento responsivo
- Substituído o layout com `translateX` calculado manualmente por um trilho `overflow-x-auto` com `scroll-smooth` e `snap-x`.
- Ajustada a largura dos cards para ser responsiva:
  - mobile: 2 cards por visão
  - `sm`: 4 cards por visão
  - `lg`: 6 cards por visão
- Mantida a rolagem por "página" (largura visível do trilho).

### 3. Correções de UX/estado
- O carrossel agora reseta para o início ao trocar de aba.
- Botões de anterior/próximo são desabilitados quando não há mais conteúdo para rolar.
- Melhorado o estilo/feedback dos botões (disabled/focus/hover).
- Removido import não utilizado (`ChevronsRightLeft`).
- Mantida a acessibilidade da estrutura de tabs/tabpanel.

## Arquivo alterado
- `src/components/Skills.tsx`

## Validação
- `npm run lint` executado com sucesso.
- `npm run build` executado com sucesso.

## Commits/push realizados
- `fd61abf` - `WIP: inicia ajustes no carrossel de skills`
- `724651f` - `Corrige carrossel de skills com scroll responsivo`

---

## Atualização: layout mobile com 6 cards em 3 linhas

- Ajustado o carrossel no mobile para exibir 6 cards por "página", organizados em **2 colunas x 3 linhas**.
- Mantido o comportamento de rolagem horizontal entre páginas.
- Em `sm` e acima, o carrossel continua com uma única linha (4 cards em `sm`, 6 em `lg`).

### Validação adicional
- `npm run lint` executado com sucesso.
- `npm run build` executado com sucesso.

### Commit adicional
- `600bba8` - `Ajusta carrossel para 6 cards em 3 linhas no mobile`

---

## Atualização: scroll com o dedo nos cards de projeto (mobile)

- Transformada a lista de projetos em um carrossel horizontal com scroll nativo por toque no mobile (`overflow-x-auto`, `snap-x`, `scroll-smooth`).
- Cada card ocupa 100% da largura visível, permitindo deslizar entre projetos com o dedo.
- Os indicadores (dots) agora acompanham o card visível durante o scroll e também navegam para o projeto correspondente ao toque.
- `matchMedia` passou a ser reativo a redimensionamento, com reset de página ao alternar entre mobile/desktop.
- No desktop, a paginação com `Stepper` e o grid (2/3 colunas) foram mantidos.

### Arquivo alterado
- `src/components/Projects/Projects.tsx`

### Validação
- `npm run lint` executado com sucesso.
- `npm run build` executado com sucesso.

### Commit adicional
- `a7d93d1` - `Adiciona scroll por toque nos projetos no mobile`
