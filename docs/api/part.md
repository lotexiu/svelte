# `part`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`part`](#part) | função | Attachment that applies one part of a headless control to the element and keeps it in sync (role, `aria-*`, `data-*`, ids, `tabindex`, `hidden`). Pass the control, the part name and, for parts of list items, the item key. |
| [`TPartsOwner`](#tpartsowner) | tipo | Anything that exposes headless parts: every control of `@lotexiu/typescript`, a `Drag`, a `WindowFrame`… |

---

## `part`

função · [src/part/model.ts:13](../../src/part/model.ts#L13)

Attachment that applies one part of a headless control to the element and keeps it in sync (role, `aria-*`, `data-*`,
ids, `tabindex`, `hidden`). Pass the control, the part name and, for parts of list items, the item key.

```ts
function part(owner: TPartsOwner, name: string, key?: unknown): Attachment<Element>
```

**Exemplo**

```ts
<div {@attach part(volume, 'thumb')} onkeydown={volume.keydown}></div>
<li {@attach part(sizes, 'option', size)} onclick={() => sizes.press(size)}></li>
```

---

## `TPartsOwner`

tipo · [src/part/types.ts:2](../../src/part/types.ts#L2)

Anything that exposes headless parts: every control of `@lotexiu/typescript`, a `Drag`, a `WindowFrame`…

```ts
type TPartsOwner = { … }
```

### Propriedades

#### `readonly parts: object`

The part factories, by name (`root`, `thumb`, `option`…).
