import { defineConfig } from 'vite';

const external = [/^svelte($|\/)/, /^@lotexiu\/(typescript|dom)($|\/)/];

export default defineConfig({
	build: {
		minify: false,
		lib: {
			entry: './src/index.ts',
			formats: ['es'],
			fileName: () => 'index.js',
		},
		rollupOptions: { external },
	},
});
