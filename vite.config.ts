import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
        sveltekit({
            dynamicCompileOptions: ({ filename }) => filename.includes('node_modules') ? undefined : { runes: true },
            compilerOptions: { runes: true },
            files: {
                appTemplate: 'src/svelte/app.html',
                errorTemplate: "src/svelte/error.html",
            },
            adapter: adapter({
                // default options are shown. On some platforms
                // these options are set automatically — see below
                pages: 'build',
                assets: 'build',
                fallback: "404.html",
                precompress: false,
                strict: false
            }),
            prerender: {
                handleHttpError: "warn"
            }
		})
	]
});
