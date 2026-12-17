# `portal`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`portal`](#portal) | função | Attachment that moves the element to the end of `target` (the `<body>` by default) so it escapes the stacking and clipping of its parents, and removes it when the element is destroyed. Use it on the root of a dialog or a floating panel. |

---

## `portal`

função · [src/portal/model.ts:9](../../src/portal/model.ts#L9)

Attachment that moves the element to the end of `target` (the `<body>` by default) so it escapes the stacking and
clipping of its parents, and removes it when the element is destroyed. Use it on the root of a dialog or a floating panel.

```ts
function portal(target: HTMLElement = document.body): Attachment<HTMLElement>
```

**Exemplo**

```ts
{#if open}<div class="popup" {@attach portal()}>…</div>{/if}
```
