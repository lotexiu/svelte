import type { Attachment } from 'svelte/attachments';
import type { LayerStack, TReactive } from '@lotexiu/typescript';

/**
 * Attachment that takes an overlay out of its `LayerStack` when the element showing it is destroyed (and puts it back if
 * it is created again while open), so an overlay that disappears without closing, such as a menu inside a window that was
 * closed, never blocks Escape and outside clicks of the ones opened later. Pass the control and its open state: `value`
 * for `Dialog`, `Popover` and `Menu`, `open` for `Select` and `Combobox`.
 * @example
 * <div {@attach layer(size, size.open)}>…</div>
 */
function layer(control: { readonly id: string; readonly layers: LayerStack }, open: TReactive<boolean>): Attachment<Element> {
	return () => {
		if (open()) control.layers.push(control.id);
		return () => control.layers.remove(control.id);
	};
}

export { layer };
