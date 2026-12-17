import type { Attachment } from 'svelte/attachments';
import { PointerUtils } from '@lotexiu/dom';

/**
 * Attachment that calls `handler` on a pointer down outside the element and outside `also` (the trigger of a popover,
 * for example) — wire it to a control's `interactOutside` (`Dialog`, `Popover`, `Menu`, `Select`, `Combobox`).
 * @example
 * <div {@attach outsidePointer(() => popover.interactOutside(), () => [trigger])}>…</div>
 */
function outsidePointer(handler: () => void, also: () => readonly (Element | null | undefined)[] = () => []): Attachment<Element> {
	return (element) => PointerUtils.onOutside(() => [element, ...also()], handler);
}

export { outsidePointer };
