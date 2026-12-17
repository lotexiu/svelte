# `outside-pointer`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`outsidePointer`](#outsidepointer) | função | Attachment that calls `handler` on a pointer down outside the element and outside `also` (the trigger of a popover, for example) — wire it to a control's `interactOutside` (`Dialog`, `Popover`, `Menu`, `Select`, `Combobox`). |

---

## `outsidePointer`

função · [src/outside-pointer/model.ts:10](../../src/outside-pointer/model.ts#L10)

Attachment that calls `handler` on a pointer down outside the element and outside `also` (the trigger of a popover,
for example) — wire it to a control's `interactOutside` (`Dialog`, `Popover`, `Menu`, `Select`, `Combobox`).

```ts
function outsidePointer(handler: () => void, also: () => readonly (Element | null | undefined)[] = () => []): Attachment<Element>
```

**Exemplo**

```ts
<div {@attach outsidePointer(() => popover.interactOutside(), () => [trigger])}>…</div>
```
