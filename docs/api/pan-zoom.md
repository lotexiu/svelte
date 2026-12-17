# `pan-zoom`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`panZoom`](#panzoom) | função | Attachment that lets the pointer pan `view` and the wheel zoom it, on the viewport element (`GestureUtils.panZoom` in `@lotexiu/dom`). Apply the root part with `part(view, 'root')` and `transform` the content from `fromReactive(view.value)`. |

---

## `panZoom`

função · [src/pan-zoom/model.ts:11](../../src/pan-zoom/model.ts#L11)

Attachment that lets the pointer pan `view` and the wheel zoom it, on the viewport element (`GestureUtils.panZoom` in
`@lotexiu/dom`). Apply the root part with `part(view, 'root')` and `transform` the content from `fromReactive(view.value)`.

```ts
function panZoom(view: PanZoom): Attachment<HTMLElement>
```

**Exemplo**

```ts
<div {@attach panZoom(view)} {@attach part(view, 'root')} onkeydown={view.keydown}>…</div>
```
