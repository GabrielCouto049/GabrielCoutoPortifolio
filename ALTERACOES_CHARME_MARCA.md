# Alterações — Charme de marca (branch `feat/charme-marca`)

## Resumo

Três detalhes minimalistas para reforçar a identidade visual, sem alterar layout,
espaçamentos ou a paleta Aurora. Todos derivam do vocabulário já existente
(ponto violeta, gradiente accent e tipografia).

## 1. Numeração editorial das seções

- `src/components/shared/SectionHeader.tsx`: nova prop opcional `index`.
- O eyebrow agora renderiza `[número] [hairline] [dot] [texto]` em flex.
- Números em `tabular-nums`, baixo contraste (`base-400` / `dark:base-600`).
- Aplicado nas seções: Sobre `01`, Habilidades `02`, Projetos `03`,
  Serviços `04`, Contato `05`.

## 2. Ponto de marca como assinatura

- Novo utilitário `.brand-dot` (`gradient-accent-strong`, `size-1.5`).
- Usado após o wordmark "GabrielCouto" no `Header.tsx` e no `Footer.tsx`.
- Também aparece no copyright do rodapé.
- Ponto e numeração marcados com `aria-hidden` (decorativos).

## 3. Hairline accent sob o eyebrow

- Novo utilitário `.eyebrow-rule` (1px, ~16px, gradiente accent, `opacity-60`).
- Posicionado antes do ponto de marca no `SectionHeader`, adicionando ritmo
  sutil entre as seções.

## Arquivos alterados

- `src/styles/global.css` — `.brand-dot`, `.eyebrow-rule`, `.section-index`.
- `src/components/shared/SectionHeader.tsx` — prop `index` + novo layout.
- `src/components/About.tsx`, `Skills.tsx`, `Projects/Projects.tsx`,
  `Services.tsx`, `Contact.tsx` — passam o `index`.
- `src/components/Header.tsx`, `src/components/Footer.tsx` — ponto de marca.

## Verificação

- `npm run lint`: sem erros.
- `npm run build`: sucesso.
- Utilitários confirmados no CSS gerado (`brand-dot`, `eyebrow-rule`,
  `section-index`).
