import { useEffect, useGlobals } from "storybook/preview-api";
import type {
	Renderer,
	StoryContext,
	PartialStoryFn as StoryFunction,
} from "storybook/internal/types";

import { PARAM_KEY } from './constants';
import { addStyles, clearStyles, getParentPreviewValue, getScheme, setScheme } from './helpers';
import outlineCSS from './outlineCSS';


export const withGlobals = (
	StoryFn: StoryFunction<Renderer>,
	context: StoryContext<Renderer>,
) => {
	const [ globals ] = useGlobals();
	// Stories rendered via iframe on a docs page take the value from the docs preview
	const currentValue = (context.viewMode === "story" && getParentPreviewValue(PARAM_KEY)) || globals[PARAM_KEY];
	const params = context.parameters[PARAM_KEY];

	// Set classes
	useEffect(
		() => {
			if (context.viewMode === "docs") {
				// Docs / Autodocs
				const stories = globalThis.document.querySelectorAll('.docs-story');
				const scheme = getScheme(currentValue);
				stories.forEach((story: Element) => {
					setScheme(story, scheme, params.lightModeClass, params.darkModeClass);
				});

			} else {
				// Story page
				setScheme(globalThis.document.documentElement, getScheme(currentValue), params.lightModeClass, params.darkModeClass);
			}

			return () => {
				if (context.viewMode === "story") {
					globalThis.document.documentElement.classList.remove(params.lightModeClass, params.darkModeClass);
				}
			};
		},
		[ currentValue, params ],
	);

	// Set styles
	useEffect(
		() => {
			addStyles(outlineCSS(params));
			return clearStyles;
		},
		[ context.id ],
	);

	return StoryFn();
};
