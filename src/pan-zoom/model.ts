import type { Attachment } from 'svelte/attachments';
import { GestureUtils } from '@lotexiu/dom';
import type { PanZoom } from '@lotexiu/typescript';

/**
 * Attachment that lets the pointer pan `view` and the wheel zoom it, on the viewport element (`GestureUtils.panZoom` in
 * `@lotexiu/dom`). Apply the root part with `part(view, 'root')` and `transform` the content from `fromReactive(view.value)`.
 * @example
 * <div {@attach panZoom(view)} {@attach part(view, 'root')} onkeydown={view.keydown}>…</div>
 */
function panZoom(view: PanZoom): Attachment<HTMLElement> {
	return (element) => GestureUtils.panZoom(element, view);
}

export { panZoom };
