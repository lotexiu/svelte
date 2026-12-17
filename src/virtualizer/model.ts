import type { Attachment } from 'svelte/attachments';
import { ScrollUtils } from '@lotexiu/dom';
import type { Virtualizer } from '@lotexiu/typescript';

/**
 * Attachment that keeps `virtualizer` in step with the scroll container it is placed on (`ScrollUtils.virtualize` in
 * `@lotexiu/dom`). Render the rows from `track(() => virtualizer.items())`, each positioned absolutely at `item.start`
 * inside an element `virtualizer.totalSize()` tall.
 * @example
 * <div style="overflow: auto; height: 400px" {@attach virtualizer(rows)}>…</div>
 */
function virtualizer(rows: Virtualizer): Attachment<HTMLElement> {
	return (element) => ScrollUtils.virtualize(element, rows);
}

export { virtualizer };
