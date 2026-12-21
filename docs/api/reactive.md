# `reactive`

_Gerado por `src/.scripts/doc/generate.ts` a partir do código-fonte — não editar à mão._

[← Índice da API](README.md)

| Símbolo | Tipo | Resumo |
|---|---|---|
| [`fromReactive`](#fromreactive) | função | A Svelte-readable view of a `signal`/`computed` of `@lotexiu/typescript`. Read `.current` in a template, `$derived` or `$effect`: the reader is re-run whenever the source changes, and the subscription ends when nothing reads it anymore. |
| [`track`](#track) | função | Whatever `read` takes from `@lotexiu/typescript` signals — a headless control's `ratio()`, `parts.root()`, a theme token — as a value Svelte follows. `read` runs again on every access; the dependencies it touches are tracked on their own. When `read` also reads Svelte state (a prop, `$state`, another `$derived`), create the track inside `$derived`: `read` runs once on creation, so the `$derived` depends on that state and makes a new track, subscribed to the new signals, when it changes. |
| [`TReactiveValue`](#treactivevalue) | tipo | A value that Svelte follows: read `current` inside `$derived`, `$effect` or a template and it updates when the source changes. |

---

## `fromReactive`

função · [src/reactive/model.ts:14](../../src/reactive/model.ts#L14)

A Svelte-readable view of a `signal`/`computed` of `@lotexiu/typescript`. Read `.current` in a template, `$derived` or
`$effect`: the reader is re-run whenever the source changes, and the subscription ends when nothing reads it anymore.

```ts
function fromReactive<Value>(source: TReactive<Value>): TReactiveValue<Value>
```

**Exemplo**

```ts
const volume = new Slider({ value: 30 })
const value = fromReactive(volume.value)
// <span>{value.current}</span>
```

---

## `track`

função · [src/reactive/model.ts:41](../../src/reactive/model.ts#L41)

Whatever `read` takes from `@lotexiu/typescript` signals — a headless control's `ratio()`, `parts.root()`, a theme token —
as a value Svelte follows. `read` runs again on every access; the dependencies it touches are tracked on their own.
When `read` also reads Svelte state (a prop, `$state`, another `$derived`), create the track inside `$derived`: `read`
runs once on creation, so the `$derived` depends on that state and makes a new track, subscribed to the new signals,
when it changes.

```ts
function track<Value>(read: () => Value): TReactiveValue<Value>
```

**Exemplo**

```ts
const ratio = track(() => slider.ratio())
// <div style:width="{ratio.current * 100}%" />
```

**Exemplo**

```ts
let { control } = $props()
const value = $derived(track(() => control.value()))
```

---

## `TReactiveValue`

tipo · [src/reactive/types.ts:2](../../src/reactive/types.ts#L2)

A value that Svelte follows: read `current` inside `$derived`, `$effect` or a template and it updates when the source changes.

```ts
type TReactiveValue<Value> = { … }
```

### Propriedades

#### `readonly current: Value`

The latest value.
