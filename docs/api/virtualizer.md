# `virtualizer`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`virtualizer`](#virtualizer) | função | Attachment that keeps `virtualizer` in step with the scroll container it is placed on (`ScrollUtils.virtualize` in `@lotexiu/dom`). Render the rows from `track(() => virtualizer.items())`, each positioned absolutely at `item.start` inside an element `virtualizer.totalSize()` tall. |

---

## `virtualizer`

função · [src/virtualizer/model.ts:12](../../src/virtualizer/model.ts#L12)

Attachment that keeps `virtualizer` in step with the scroll container it is placed on (`ScrollUtils.virtualize` in
`@lotexiu/dom`). Render the rows from `track(() => virtualizer.items())`, each positioned absolutely at `item.start`
inside an element `virtualizer.totalSize()` tall.

```ts
function virtualizer(rows: Virtualizer): Attachment<HTMLElement>
```

**Exemplo**

```ts
<div style="overflow: auto; height: 400px" {@attach virtualizer(rows)}>…</div>
```
