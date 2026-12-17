import { describe, expect, it, vi } from 'vitest';
import { outsidePointer } from '../../outside-pointer/model';

describe('outsidePointer', () => {
	it('calls the handler for a pointer down outside, not inside or in the extra elements', () => {
		const inside = document.createElement('div');
		const extra = document.createElement('button');
		const outside = document.createElement('p');
		document.body.append(inside, extra, outside);
		const handler = vi.fn();
		const stop = outsidePointer(handler, () => [extra])(inside) as () => void;
		inside.dispatchEvent(new Event('pointerdown', { bubbles: true }));
		extra.dispatchEvent(new Event('pointerdown', { bubbles: true }));
		expect(handler).not.toHaveBeenCalled();
		outside.dispatchEvent(new Event('pointerdown', { bubbles: true }));
		expect(handler).toHaveBeenCalledTimes(1);
		stop();
		outside.dispatchEvent(new Event('pointerdown', { bubbles: true }));
		expect(handler).toHaveBeenCalledTimes(1);
		inside.remove();
		extra.remove();
		outside.remove();
	});
});
