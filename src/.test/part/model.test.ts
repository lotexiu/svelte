import { describe, expect, it } from 'vitest';
import { Switch } from '@lotexiu/typescript';
import { part } from '../../part/model';

describe('part', () => {
	it('applies the attributes of the part and follows the control', () => {
		const control = new Switch({ value: false });
		const element = document.createElement('button');
		const stop = part(control, 'root')(element) as () => void;
		expect(element.getAttribute('role')).toBe('switch');
		expect(element.getAttribute('aria-checked')).toBe('false');
		control.set(true);
		expect(element.getAttribute('aria-checked')).toBe('true');
		stop();
	});
});
