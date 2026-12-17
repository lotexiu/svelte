import type { Attachment } from 'svelte/attachments';
import { FloatingUtils } from '@lotexiu/dom';
import type { Popover } from '@lotexiu/typescript';

/**
 * Attachment that keeps `popover` placed against `anchor` while the element exists (see `FloatingUtils.follow` in
 * `@lotexiu/dom`). Read the position to apply with `fromReactive(popover.position)` and set `left`/`top` from it.
 * @example
 * {#if open.current}<div {@attach floating(popover, trigger)} style:left="{position.current?.x ?? 0}px">…</div>{/if}
 */
function floating(popover: Popover, anchor: Element | null): Attachment<Element> {
	return (element) => {
		if (anchor === null) return;
		return FloatingUtils.follow(popover, anchor, element);
	};
}

export { floating };
