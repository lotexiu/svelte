import { createSubscriber } from 'svelte/reactivity';
import { computed } from '@lotexiu/typescript';
import type { TReactive } from '@lotexiu/typescript';
import type { TReactiveValue } from './types';

/**
 * A Svelte-readable view of a `signal`/`computed` of `@lotexiu/typescript`. Read `.current` in a template, `$derived` or
 * `$effect`: the reader is re-run whenever the source changes, and the subscription ends when nothing reads it anymore.
 * @example
 * const volume = new Slider({ value: 30 })
 * const value = fromReactive(volume.value)
 * // <span>{value.current}</span>
 */
function fromReactive<Value>(source: TReactive<Value>): TReactiveValue<Value> {
	const subscribe = createSubscriber((update) => source.subscribe(update));
	return {
		get current() {
			subscribe();
			return source();
		},
	};
}

/**
 * Whatever `read` takes from `@lotexiu/typescript` signals — a headless control's `ratio()`, `parts.root()`, a theme token —
 * as a value Svelte follows. `read` runs again on every access; the dependencies it touches are tracked on their own.
 * @example
 * const ratio = track(() => slider.ratio())
 * // <div style:width="{ratio.current * 100}%" />
 */
function track<Value>(read: () => Value): TReactiveValue<Value> {
	const subscribe = createSubscriber((update) => {
		const view = computed(read);
		const unsubscribe = view.subscribe(update);
		return () => {
			unsubscribe();
			view.dispose();
		};
	});
	return {
		get current() {
			subscribe();
			return read();
		},
	};
}

export { fromReactive, track };
