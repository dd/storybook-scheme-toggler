/** @type {import('auto').AutoRc} */
module.exports = {
	baseBranch: 'main',
	plugins: [
		// Publishing uses npm trusted publishing (OIDC): don't write `${NPM_TOKEN}` into .npmrc
		['npm', { setRcToken: false }],
	],
	labels: [
		{
			name: 'documentation',
			releaseType: 'none',
		},
		{
			name: 'bug',
			releaseType: 'patch',
		},
		{
			name: 'feature',
			releaseType: 'minor',
		},
		{
			name: 'breaking',
			releaseType: 'major',
		},
	],
	prereleaseBranches: ['next'],
};
