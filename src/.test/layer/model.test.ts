import { describe, expect, it } from 'vitest';
import { Dialog } from '@lotexiu/typescript';
import { layer } from '../../layer/model';

describe('layer', () => {
	it('takes the control out of the stack when the element is destroyed', () => {
		const dialog = new Dialog({});
		dialog.show();
		const stop = layer(dialog, dialog.value)(document.createElement('div')) as () => void;
		expect(dialog.layers.isTop(dialog.id)).toBe(true);
		stop();
		expect(dialog.layers.isTop(dialog.id)).toBe(false);
	});
});
