import { build, context } from 'esbuild';
import { copyFile, mkdir } from 'node:fs/promises';

const flags = new Set(process.argv.slice(2));
const isWatch = flags.has('--watch');
const isProduction = flags.has('--production');
const isPreview = flags.has('--preview');

const sharedOptions = {
	bundle: true,
	legalComments: 'none',
	logLevel: 'info',
	minify: isProduction,
	sourcemap: isProduction ? false : 'linked',
};

const extensionOptions = {
	...sharedOptions,
	entryPoints: ['src/extension.ts'],
	external: ['vscode'],
	format: 'cjs',
	outfile: 'out/extension.js',
	platform: 'node',
	target: 'node18',
};

const webviewOptions = {
	...sharedOptions,
	define: {
		'process.env.NODE_ENV': JSON.stringify(isProduction ? 'production' : 'development'),
	},
	entryPoints: ['src/webview/index.tsx'],
	format: 'iife',
	jsx: 'automatic',
	loader: { '.css': 'css' },
	outfile: 'out/webview.js',
	platform: 'browser',
	target: 'chrome120',
};

const previewOptions = {
	...webviewOptions,
	entryPoints: ['scripts/preview/preview.tsx'],
	minify: false,
	outfile: 'out/preview/preview.js',
};

async function copyPreviewPage() {
	await mkdir('out/preview', { recursive: true });
	await copyFile('scripts/preview/index.html', 'out/preview/index.html');
}

async function run() {
	if (isPreview) {
		await build(previewOptions);
		await copyPreviewPage();
		return;
	}

	if (isWatch) {
		const contexts = await Promise.all([context(extensionOptions), context(webviewOptions)]);
		await Promise.all(contexts.map((buildContext) => buildContext.watch()));
		return;
	}

	await Promise.all([build(extensionOptions), build(webviewOptions)]);
}

run().catch((error) => {
	process.stderr.write(`${String(error)}\n`);
	process.exit(1);
});
