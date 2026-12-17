# Tarefa temporária — Extração do Design System

**Status:** Em andamento

## O que estou fazendo
Extraindo o design system completo do projeto para um arquivo Markdown separado (`DESIGN_SYSTEM.md`), já com as correções das inconsistências identificadas na análise:

- Substituir cores fora do sistema (`bg-black`, `bg-white`, `text-white`) por tokens `base-*` / semânticos.
- Padronizar foco com `.focus-ring`.
- Corrigir `wrap-break-word` → `wrap-anywhere`.
- Unificar `Button`/`LinkButton` em componente polimórfico.
- Consolidar variantes de card em `cardStyles`.
- Unificar `grid-backdrop` / `hero-grid`.
- Corrigir tipo `Tab` com `uiUx` sem categoria.
- Remover arquivo vazio `serviceInfo.tsx`.
- Documentar toggle de tema com ícone dinâmico e persistência.
- Documentar `onSubmit` no formulário de contato.
- Incluir tabela de tokens, catálogo de componentes, exemplos e checklist de consistência.

## Passos
1. [x] Commit/push do estado anterior (conforme regra 1)
2. [x] Criar este arquivo temporário (conforme regra 4)
3. [ ] Commit/push deste arquivo temporário
4. [ ] Criar `DESIGN_SYSTEM.md` com o design system corrigido
5. [ ] Commit/push do `DESIGN_SYSTEM.md`
6. [ ] Apagar este arquivo temporário e commitar/push
7. [ ] Criar `RESUMO_ALTERACOES_*.md` final e commitar/push
