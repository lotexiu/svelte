# `drag`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`drag`](#drag) | função | Attachment that lets the pointer move `drag` by grabbing the element (`PointerUtils.drag` in `@lotexiu/dom`). `target` is the element that moves when it is not the handle itself (a title bar dragging its window); it is measured when a drag starts. Apply the root part with `part(drag, 'root')` and read the position with `fromReactive(drag.value)`. |

---

## `drag`

função · [src/drag/model.ts:12](../../src/drag/model.ts#L12)

Attachment that lets the pointer move `drag` by grabbing the element (`PointerUtils.drag` in `@lotexiu/dom`). `target` is
the element that moves when it is not the handle itself (a title bar dragging its window); it is measured when a drag
starts. Apply the root part with `part(drag, 'root')` and read the position with `fromReactive(drag.value)`.

```ts
function drag(control: Drag, options: { target?: Element; ignore?: string } = {}): Attachment<HTMLElement>
```

**Exemplo**

```ts
<div {@attach drag(position)} {@attach part(position, 'root')} onkeydown={position.keydown}></div>
```
