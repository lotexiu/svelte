import { describe, expect, it } from 'vitest';
import { signal } from '@lotexiu/typescript';
import { fromReactive, track } from '../../reactive/model';

describe('fromReactive', () => {
	it('reads the current value of the source', () => {
		const count = signal(1);
		const view = fromReactive(count);
		expect(view.current).toBe(1);
		count.set(2);
		expect(view.current).toBe(2);
	});
});

describe('track', () => {
	it('reads whatever the function computes from signals', () => {
		const count = signal(2);
		const view = track(() => count() * 10);
		expect(view.current).toBe(20);
		count.set(3);
		expect(view.current).toBe(30);
	});
});
