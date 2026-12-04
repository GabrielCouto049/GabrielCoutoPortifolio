# Alterações — Cards de serviço

## Arquivo alterado
- `src/components/Services.tsx`

## Mudanças
- Grid responsivo: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` com `gap-grid-default`.
- Estrutura padronizada com as demais seções: `section` + `container-page` + `data-reveal`, com `id="services"`.
- Cards usando `<ul>`/`<li>` semânticos e `key` estável (`title`).
- Cards com altura igual (`h-full`) e botão alinhado ao rodapé (`mt-auto`).
- Card principal ("Lojas virtuais") destacado apenas por borda de acento sutil, sem gradiente nem deslocamento.
- Lista de features com marcador discreto (`Check` em acento) e `key` por feature.
- Cores e tipografia ajustadas para consistência no tema claro e escuro.
  - Eyebrow em acento.
  - Título e preço em `heading-3`.
  - Textos secundários com contraste adequado.

## Verificação
- `npm run lint` — sem erros.
- `npm run build` — build concluído com sucesso.
