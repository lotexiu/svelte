/** Anything that exposes headless parts: every control of `@lotexiu/typescript`, a `Drag`, a `WindowFrame`… */
type TPartsOwner = {
	/** The part factories, by name (`root`, `thumb`, `option`…). */
	readonly parts: object;
};

export type { TPartsOwner };
