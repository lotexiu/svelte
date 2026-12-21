import { flushSync } from 'svelte';
import { describe, expect, it } from 'vitest';
import { signal, ValueHistory } from '@lotexiu/typescript';
import { fromReactive, track } from '../../reactive/model';

const settle = async () => {
	await new Promise((resolve) => setTimeout(resolve, 0));
	flushSync();
};

describe('track inside $derived', () => {
	it('follows the new source when the Svelte state it reads changes', async () => {
		const first = signal('first-1');
		const second = signal('second-1');
		let source = $state(first);
		let seen = '';
		const stop = $effect.root(() => {
			const view = $derived(track(() => source()));
			$effect(() => {
				seen = view.current;
			});
		});
		await settle();
		first.set('first-2');
		await settle();
		expect(seen).toBe('first-2');
		source = second;
		await settle();
		expect(seen).toBe('second-1');
		second.set('second-2');
		await settle();
		expect(seen).toBe('second-2');
		first.set('first-3');
		await settle();
		expect(seen).toBe('second-2');
		stop();
	});

	it('keeps following a tab opened after the first one', async () => {
		const createTab = (name: string) => {
			const history = new ValueHistory<string>();
			history.add('home');
			return { name, history };
		};
		const tabs = signal([createTab('one')]);
		const activeName = signal('one');
		let page = '';
		let navigate = (_address: string) => {};
		const stop = $effect.root(() => {
			const open = fromReactive(tabs);
			const active = fromReactive(activeName);
			const tab = $derived(open.current.find((candidate) => candidate.name === active.current) ?? open.current[0]);
			const address = $derived(track(() => tab.history.current()?.value));
			$effect(() => {
				page = address.current ?? '';
			});
			navigate = (target) => tab.history.add(target);
		});
		await settle();
		navigate('travel');
		await settle();
		tabs.set([...tabs(), createTab('two')]);
		activeName.set('two');
		await settle();
		expect(page).toBe('home');
		navigate('shop');
		await settle();
		expect(page).toBe('shop');
		activeName.set('one');
		await settle();
		expect(page).toBe('travel');
		stop();
	});
});
