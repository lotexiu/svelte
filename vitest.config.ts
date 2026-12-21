import { compileModule } from 'svelte/compiler';
import { defineConfig } from 'vitest/config';

const RUNES_TEST_FILE = /\.svelte\.test\.ts$/;

export default defineConfig({
	plugins: [
		{
			name: 'svelte-runes-in-tests',
			transform(code, identifier) {
				if (!RUNES_TEST_FILE.test(identifier)) return undefined;
				return compileModule(code, { filename: identifier, generate: 'client' }).js;
			},
		},
	],
	resolve: { conditions: ['browser'] },
	test: {
		environment: 'jsdom',
		include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'src/.*/**/*.test.ts', 'src/.*/**/*.test.tsx'],
		globals: false,
		clearMocks: true,
	},
});
