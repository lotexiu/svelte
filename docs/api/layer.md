# `layer`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`layer`](#layer) | função | Attachment that takes an overlay out of its `LayerStack` when the element showing it is destroyed (and puts it back if it is created again while open), so an overlay that disappears without closing, such as a menu inside a window that was closed, never blocks Escape and outside clicks of the ones opened later. Pass the control and its open state: `value` for `Dialog`, `Popover` and `Menu`, `open` for `Select` and `Combobox`. |

---

## `layer`

função · [src/layer/model.ts:12](../../src/layer/model.ts#L12)

Attachment that takes an overlay out of its `LayerStack` when the element showing it is destroyed (and puts it back if
it is created again while open), so an overlay that disappears without closing, such as a menu inside a window that was
closed, never blocks Escape and outside clicks of the ones opened later. Pass the control and its open state: `value`
for `Dialog`, `Popover` and `Menu`, `open` for `Select` and `Combobox`.

```ts
function layer(control: { readonly id: string; readonly layers: LayerStack }, open: TReactive<boolean>): Attachment<Element>
```

**Exemplo**

```ts
<div {@attach layer(size, size.open)}>…</div>
```
