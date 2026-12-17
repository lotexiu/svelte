import type { Attachment } from 'svelte/attachments';
import { PointerUtils } from '@lotexiu/dom';
import type { Drag } from '@lotexiu/typescript';

/**
 * Attachment that lets the pointer move `drag` by grabbing the element (`PointerUtils.drag` in `@lotexiu/dom`). `target` is
 * the element that moves when it is not the handle itself (a title bar dragging its window); it is measured when a drag
 * starts. Apply the root part with `part(drag, 'root')` and read the position with `fromReactive(drag.value)`.
 * @example
 * <div {@attach drag(position)} {@attach part(position, 'root')} onkeydown={position.keydown}></div>
 */
function drag(control: Drag, options: { target?: Element; ignore?: string } = {}): Attachment<HTMLElement> {
	return (element) => PointerUtils.drag(element, control, options);
}

export { drag };
