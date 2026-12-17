# CLAUDE.md — @lotexiu/svelte

Este pacote segue **as mesmas regras do `@lotexiu/typescript`** (`../typescript/CLAUDE.md`): uma pasta por módulo com `model.ts`/`utils.ts`/`types.ts`/`declarations.ts`, utilitários como classe `XUtils` com `static` (sem função solta exportada; anexos/fábricas são a exceção, como os composables), constantes em `declarations.ts`, nomes sem abreviação, sem comentário em código interno e **JSDoc em tudo que é público**, testes espelhados em `src/.test/`.

`src/index.ts` é **gerado** pelo mesmo gerador da lib (`pnpm docs:ast`, que também escreve `docs/api/`, `docs/COVERAGE.md` e `docs/DIAGNOSTICS.md`). `pnpm build` roda `docs:check`; `pnpm docs:strict` falha se algo público ficar sem JSDoc.

Publicação: `pnpm release` (build + `npm publish ./dist`); o build termina com `pnpm dist:prepare`, que monta o `dist/` com `package.json` enxuto, `LICENSE`, `README.md` e `API.md` (ver "Publicação" no CLAUDE.md da lib).

Específico: o pacote é TypeScript puro, **sem runas** (`$state`, `$effect`) e sem arquivos `.svelte`, para compilar com `vite build` comum; a reatividade vem de `createSubscriber` (`svelte/reactivity`) e a ligação com elementos vem de **anexos** (`{@attach ...}`, Svelte >= 5.29). Um anexo que precisa de atributos de outro anexo do mesmo elemento (`windowFrame`, `focusTrap`) começa em `queueMicrotask`. Lógica de DOM não mora aqui: vem de `@lotexiu/dom`.
