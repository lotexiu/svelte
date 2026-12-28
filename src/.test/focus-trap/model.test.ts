import { describe, expect, it } from 'vitest';
import { focusTrap } from '../../focus-trap/model';

describe('focusTrap', () => {
	it('moves the focus inside after the render and gives it back on cleanup', async () => {
		const opener = document.createElement('button');
		const panel = document.createElement('div');
		const inner = document.createElement('button');
		panel.appendChild(inner);
		document.body.append(opener, panel);
		opener.focus();
		const stop = focusTrap()(panel) as () => void;
		await Promise.resolve();
		expect(panel.contains(document.activeElement)).toBe(true);
		stop();
		expect(document.activeElement).toBe(opener);
		opener.remove();
		panel.remove();
	});

	it('starts at the marked element and gives the focus back to the opener', async () => {
		const opener = document.createElement('button');
		const panel = document.createElement('div');
		panel.innerHTML = '<button></button><input data-autofocus>';
		document.body.append(opener, panel);
		opener.focus();
		queueMicrotask(() => panel.querySelector('input')!.focus());
		const stop = focusTrap()(panel) as () => void;
		await Promise.resolve();
		expect(document.activeElement).toBe(panel.querySelector('input'));
		stop();
		expect(document.activeElement).toBe(opener);
		opener.remove();
		panel.remove();
	});

	it('does not trap when destroyed before the render ends', async () => {
		const panel = document.createElement('div');
		const inner = document.createElement('button');
		panel.appendChild(inner);
		document.body.appendChild(panel);
		const stop = focusTrap()(panel) as () => void;
		stop();
		await Promise.resolve();
		expect(panel.contains(document.activeElement)).toBe(false);
		panel.remove();
	});
});
