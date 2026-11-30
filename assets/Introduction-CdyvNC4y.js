import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as s,b as r,c as a}from"./blocks-DMsGPidA.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-BoHTcYg5.js";import"./index-BB4ocTAF.js";const i=`<div style="margin: 0 auto; text-align: left; padding-bottom: 20px;">
  <img src="https://raw.githubusercontent.com/dd/storybook-scheme-toggler/main/.github/media/storiybook_icon.svg" alt="Storybook Preview Scheme Toggler Logo" width="64" height="64" align="center">
</div>

# Storybook Preview Scheme Toggler

<p class="readme-shields" >
	<a href="https://www.npmjs.com/package/storybook-preview-scheme-toggler" target="_blank" title="Version" class="shield" >
		<img src="https://img.shields.io/npm/v/storybook-preview-scheme-toggler.svg" alt="Version">
	</a>
	<a href="https://raw.githubusercontent.com/dd/storybook-scheme-toggler/main/LICENSE" target="_blank" title="License - LGPL-3.0" class="shield" >
		<img src="https://img.shields.io/npm/l/storybook-preview-scheme-toggler" alt="License - LGPL-3.0" />
	</a>
</p>

**Storybook Preview Scheme Toggler** allows you to easily switch between light, dark, and auto (browser-synced) themes directly from the Storybook toolbar.

<p>
	<img src="https://raw.githubusercontent.com/dd/storybook-scheme-toggler/main/.github/media/preview.gif" width="560" alt="Demonstration of Storybook Preview Scheme Toggler in action" />
</p>

[Live Demo](https://dd.github.io/storybook-scheme-toggler/?path=/docs/preview--docs)


## Requirements

Storybook **9**, **10** or **11** (\`>=9.0.0 <12.0.0\`).


## Installation

First, install the package:

\`\`\`sh
pnpm add -D storybook-preview-scheme-toggler
\`\`\`

Then, register it as an addon in \`.storybook/main.js\`:

\`\`\`js
export default {
	addons: [
		'storybook-preview-scheme-toggler',
	],
};
\`\`\`


## Usage

After adding the addon to your Storybook configuration, a button will appear in the **Toolbar** panel to toggle themes.


### Viewing Two Schemes Simultaneously

If you need to display both light and dark schemes within a single story, create a container with the class \`sbpst-scheme_preview\`:

\`\`\`jsx
export const TwoSchemes = {
	parameters: { layout: 'fullscreen' },
	render: (args) => (
		<div className="sbpst-scheme_preview">
			<div className="sbpst-light">
				...
			</div>
			<div className="sbpst-dark">
				...
			</div>
		</div>
	),
};
\`\`\`

These schemes will not be affected by the toolbar toggle state.

By default, the schemes are displayed in a column layout. If you need them side by side, add the \`sbpst-row\` class to the \`sbpst-scheme_preview\` container, and both themes will be arranged horizontally.


### Docs with Iframe Stories

Stories rendered in iframes on docs pages (\`parameters.docs.story.inline: false\`) follow the toolbar toggle as well, no extra configuration needed:

\`\`\`js
export default {
	parameters: {
		docs: { story: { inline: false, height: '160px' } },
	},
};
\`\`\`


## Configuration

This addon adds the following parameters to Storybook under the \`previewSchemeToggler\` namespace:

\`\`\`js
export default {
	parameters: {
		previewSchemeToggler: {
			darkBackground: '#121212',
			lightBackground: '#f1f1f1',
			darkColor: '#c9cdcf',
			lightColor: '#2e3438',
			darkModeClass: 'sbpst-dark',
			lightModeClass: 'sbpst-light',
			enableAutoMode: false,
		},
	},
};
\`\`\`


### darkBackground

Background color for the dark scheme. Default: \`#121212\`.


### lightBackground

Background color for the light scheme. Default: \`#f1f1f1\`.


### darkColor

Text color for the dark scheme. Default: \`#c9cdcf\`.


### lightColor

Text color for the light scheme. Default: \`#2e3438\`.


### darkModeClass

Class for the dark scheme. Default: \`sbpst-dark\`.


### lightModeClass

Class for the light scheme. Default: \`sbpst-light\`.


### enableAutoMode

A parameter that enables auto mode, linking the preview scheme state to the browser's color scheme. Default: \`false\`.
`;function o(t){return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Introduction"}),`
`,e.jsx(a,{children:i})]})}function m(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(o,{...t})}):o()}export{m as default};
