module.exports = {
	'*.{js,jsx,ts,tsx,md,html,css,scss,json,yml,yaml}': 'prettier --write',
	'src/**/*.{js,jsx,ts,tsx}': ['eslint --fix'],
};
