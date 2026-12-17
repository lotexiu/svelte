import type { Attachment } from 'svelte/attachments';
import { AttributeUtils } from '@lotexiu/dom';
import type { TAttributes } from '@lotexiu/typescript';
import type { TPartsOwner } from './types';

/**
 * Attachment that applies one part of a headless control to the element and keeps it in sync (role, `aria-*`, `data-*`,
 * ids, `tabindex`, `hidden`). Pass the control, the part name and, for parts of list items, the item key.
 * @example
 * <div {@attach part(volume, 'thumb')} onkeydown={volume.keydown}></div>
 * <li {@attach part(sizes, 'option', size)} onclick={() => sizes.press(size)}></li>
 */
function part(owner: TPartsOwner, name: string, key?: unknown): Attachment<Element> {
	return (element) => {
		const read = (owner.parts as Record<string, (key?: unknown) => TAttributes>)[name];
		return AttributeUtils.bind(element, () => read(key));
	};
}

export { part };
