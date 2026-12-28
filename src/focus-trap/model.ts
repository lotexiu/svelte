import type { Attachment } from 'svelte/attachments';
import { FocusUtils } from '@lotexiu/dom';

/**
 * Attachment that keeps keyboard focus inside the element (see `FocusUtils.trap` in `@lotexiu/dom`): moves focus in, cycles
 * Tab/Shift+Tab and gives the focus back when the element is destroyed. It starts after the other attachments of the same
 * render, so it can sit on a child of an element moved by `portal`. An element with `autofocus` or `data-autofocus` gets the
 * focus first. Pair it with a modal `Dialog`.
 * @example
 * <div class="card" {@attach focusTrap()}>…</div>
 */
function focusTrap(): Attachment<HTMLElement> {
	return (element) => {
		let stop: (() => void) | undefined;
		let destroyed = false;
		const previous = element.ownerDocument.activeElement;
		queueMicrotask(() => {
			if (!destroyed) stop = FocusUtils.trap(element, previous);
		});
		return () => {
			destroyed = true;
			stop?.();
		};
	};
}

export { focusTrap };
