# `focus-trap`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`focusTrap`](#focustrap) | função | Attachment that keeps keyboard focus inside the element (see `FocusUtils.trap` in `@lotexiu/dom`): moves focus in, cycles Tab/Shift+Tab and gives the focus back when the element is destroyed. It starts after the other attachments of the same render, so it can sit on a child of an element moved by `portal`. An element with `autofocus` or `data-autofocus` gets the focus first. Pair it with a modal `Dialog`. |

---

## `focusTrap`

função · [src/focus-trap/model.ts:12](../../src/focus-trap/model.ts#L12)

Attachment that keeps keyboard focus inside the element (see `FocusUtils.trap` in `@lotexiu/dom`): moves focus in, cycles
Tab/Shift+Tab and gives the focus back when the element is destroyed. It starts after the other attachments of the same
render, so it can sit on a child of an element moved by `portal`. An element with `autofocus` or `data-autofocus` gets the
focus first. Pair it with a modal `Dialog`.

```ts
function focusTrap(): Attachment<HTMLElement>
```

**Exemplo**

```ts
<div class="card" {@attach focusTrap()}>…</div>
```
