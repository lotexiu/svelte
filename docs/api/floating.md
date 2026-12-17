# `floating`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`floating`](#floating) | função | Attachment that keeps `popover` placed against `anchor` while the element exists (see `FloatingUtils.follow` in `@lotexiu/dom`). Read the position to apply with `fromReactive(popover.position)` and set `left`/`top` from it. |

---

## `floating`

função · [src/floating/model.ts:11](../../src/floating/model.ts#L11)

Attachment that keeps `popover` placed against `anchor` while the element exists (see `FloatingUtils.follow` in
`@lotexiu/dom`). Read the position to apply with `fromReactive(popover.position)` and set `left`/`top` from it.

```ts
function floating(popover: Popover, anchor: Element | null): Attachment<Element>
```

**Exemplo**

```ts
{#if open.current}<div {@attach floating(popover, trigger)} style:left="{position.current?.x ?? 0}px">…</div>{/if}
```
