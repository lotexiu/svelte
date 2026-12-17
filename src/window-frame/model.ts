import type { Attachment } from 'svelte/attachments';
import { GestureUtils } from '@lotexiu/dom';
import type { WindowFrame } from '@lotexiu/typescript';

/**
 * Attachment that lets the pointer move and resize `frame` through the window's own elements (`GestureUtils.windowFrame` in
 * `@lotexiu/dom`). It starts after the other attachments of the same render, so the `part` attributes of the title bar and
 * the handles are already there. Render the title bar and the eight handles with `part(frame, 'titlebar')`,
 * `part(frame, 'handle', direction)`; read the geometry with `fromReactive(frame.frame)`.
 * @example
 * <section {@attach windowFrame(frame)} {@attach part(frame, 'root')}>
 *   <header {@attach part(frame, 'titlebar')}>…</header>
 * </section>
 */
function windowFrame(frame: WindowFrame): Attachment<HTMLElement> {
	return (element) => {
		let stop: (() => void) | undefined;
		let destroyed = false;
		queueMicrotask(() => {
			if (!destroyed) stop = GestureUtils.windowFrame(element, frame);
		});
		return () => {
			destroyed = true;
			stop?.();
		};
	};
}

export { windowFrame };
