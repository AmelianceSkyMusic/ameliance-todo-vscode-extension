import amelianceConfigs from 'eslint-config-ameliance';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
	{
		files: ['**/*.{ts,tsx}'],
		languageOptions: {
			parser: tseslint.parser,
		},
		plugins: {
			'@typescript-eslint': tseslint.plugin,
		},
	},
	...amelianceConfigs,

	globalIgnores([
		'**/node_modules/**',
		'**/.next/**',
		'**/out/**',
		'**/build/**',
		'**/coverage/**',
		'**/next-env.d.ts',
	]),
]);
