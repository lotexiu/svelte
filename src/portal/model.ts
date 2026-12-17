import type { Attachment } from 'svelte/attachments';

/**
 * Attachment that moves the element to the end of `target` (the `<body>` by default) so it escapes the stacking and
 * clipping of its parents, and removes it when the element is destroyed. Use it on the root of a dialog or a floating panel.
 * @example
 * {#if open}<div class="popup" {@attach portal()}>…</div>{/if}
 */
function portal(target: HTMLElement = document.body): Attachment<HTMLElement> {
	return (element) => {
		target.appendChild(element);
		return () => element.remove();
	};
}

export { portal };
