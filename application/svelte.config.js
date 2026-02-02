import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter(),
		alias: {
			// So you can import with `from 'components/...'`
			components: 'src/components/'
		},
		csrf: {
			trustedOrigins: [
				'https://darkroom.notkaramel.dev',
				'http://localhost:4173',
				'http://localhost:5173',
				'http://127.0.0.1:4173',
				'http://127.0.0.1:5173'
			]
		}
	},
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),
	compilerOptions: {
		runes: true
	}
};

export default config;
