# `window-frame`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`windowFrame`](#windowframe) | função | Attachment that lets the pointer move and resize `frame` through the window's own elements (`GestureUtils.windowFrame` in `@lotexiu/dom`). It starts after the other attachments of the same render, so the `part` attributes of the title bar and the handles are already there. Render the title bar and the eight handles with `part(frame, 'titlebar')`, `part(frame, 'handle', direction)`; read the geometry with `fromReactive(frame.frame)`. |

---

## `windowFrame`

função · [src/window-frame/model.ts:15](../../src/window-frame/model.ts#L15)

Attachment that lets the pointer move and resize `frame` through the window's own elements (`GestureUtils.windowFrame` in
`@lotexiu/dom`). It starts after the other attachments of the same render, so the `part` attributes of the title bar and
the handles are already there. Render the title bar and the eight handles with `part(frame, 'titlebar')`,
`part(frame, 'handle', direction)`; read the geometry with `fromReactive(frame.frame)`.

```ts
function windowFrame(frame: WindowFrame): Attachment<HTMLElement>
```

**Exemplo**

```ts
<section {@attach windowFrame(frame)} {@attach part(frame, 'root')}>
  <header {@attach part(frame, 'titlebar')}>…</header>
</section>
```
