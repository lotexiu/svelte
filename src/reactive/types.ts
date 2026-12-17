/** A value that Svelte follows: read `current` inside `$derived`, `$effect` or a template and it updates when the source changes. */
type TReactiveValue<Value> = {
	/** The latest value. */
	readonly current: Value;
};

export type { TReactiveValue };
