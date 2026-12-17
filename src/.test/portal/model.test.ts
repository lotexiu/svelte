import { describe, expect, it } from 'vitest';
import { portal } from '../../portal/model';

describe('portal', () => {
	it('moves the element to the body and removes it on cleanup', () => {
		const container = document.createElement('div');
		const element = document.createElement('span');
		container.appendChild(element);
		document.body.appendChild(container);
		const stop = portal()(element) as () => void;
		expect(element.parentElement).toBe(document.body);
		stop();
		expect(element.isConnected).toBe(false);
		container.remove();
	});

	it('accepts another target', () => {
		const target = document.createElement('section');
		const element = document.createElement('span');
		portal(target)(element);
		expect(element.parentElement).toBe(target);
	});
});
