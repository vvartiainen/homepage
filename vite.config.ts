import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

const base = process.env.BASE_PATH ?? '';
if (base && !base.startsWith('/')) throw new Error('BASE_PATH must start with a slash');

export default defineConfig({
	plugins: [sveltekit({ adapter: adapter(), paths: { base: base as '' | `/${string}` } })],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
