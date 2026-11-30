import { global } from '@storybook/global';

import { STYLES_ID, SCHEME_CODE_DARK, SCHEME_CODE_LIGHT } from './constants';


export const clearStyles = () => {
	const element = global.document.getElementById(STYLES_ID);
	if (element) {
		element.remove();
	}
};


export const addStyles = (css: string) => {
	const existingStyle = global.document.getElementById(STYLES_ID);

	if (existingStyle) {
		if (existingStyle.innerHTML !== css) {
			existingStyle.innerHTML = css;
		}

	} else {
		const style = global.document.createElement('style');
		style.setAttribute('id', STYLES_ID);
		style.innerHTML = css;
		global.document.head.appendChild(style);
	}
};


export const getScheme = (value: string) => {
	if (value === SCHEME_CODE_DARK || value === SCHEME_CODE_LIGHT) {
		return value;
	}

	if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
		return SCHEME_CODE_DARK;
	}

	return SCHEME_CODE_LIGHT;
};


export const setScheme = (element: Element, theme: string, lightClass: string, darkClass: string) => {
	if (theme === SCHEME_CODE_DARK) {
		element.classList.add(darkClass);
		element.classList.remove(lightClass);

	} else {
		element.classList.remove(darkClass);
		element.classList.add(lightClass);
	}
};


/**
 * When a story is rendered inside an iframe on a docs page
 * (`parameters.docs.story.inline: false`), its preview is a separate Storybook instance
 * nested in the docs preview. The manager only talks to the top-level preview, so the nested
 * one never receives global updates and stays on `initialGlobals`. The docs page re-renders
 * (and recreates its iframes) on every globals change, so reading the parent preview's value
 * on render is enough to keep them in sync.
 */
export const getParentPreviewValue = (key: string): string | undefined => {
	try {
		const parentWindow = global.window.parent;
		if (!parentWindow || parentWindow === global.window) {
			return undefined;
		}

		// The manager window has no `__STORYBOOK_PREVIEW__`, so this only matches a nested preview
		const parentPreview = (parentWindow as any).__STORYBOOK_PREVIEW__;
		const parentGlobals = parentPreview?.storyStoreValue?.userGlobals?.get?.();
		const value = parentGlobals?.[key];

		return typeof value === 'string' ? value : undefined;

	} catch {
		// Cross-origin parent (e.g. composition) — nothing to sync with
		return undefined;
	}
};
