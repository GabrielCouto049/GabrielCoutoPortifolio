# Alterações — Destaque do card principal dos serviços

## Arquivo alterado
- `src/components/Services.tsx`

## Mudanças
- Card principal ("Lojas virtuais") agora se destaca de forma minimalista:
  - Fundo levemente tingido: `bg-accent-50/50 dark:bg-accent-950/30`.
  - Borda de acento: `border-accent-300 dark:border-accent-600`.
  - Sombra leve: `shadow-sm`.
- Selo "Mais popular" ao lado do eyebrow do card principal:
  - Pill discreta com `bg-accent-100 dark:bg-accent-900/50` e texto em acento.
- Eyebrow e selo agrupados em linha `flex flex-wrap items-center justify-between gap-2` para evitar quebra de layout em telas estreitas.
- Demais cards permanecem neutros, mantendo a consistência e o minimalismo.
- Preservado o espaçamento interno `gap-title-content` e o botão `primary` no card principal.

## Verificação
- `npm run lint` — sem erros.
- `npm run build` — build concluído com sucesso.
