import { addons, types } from 'storybook/manager-api';

import { Tool } from './components/Tool';
import { ADDON_ID, TOOL_ID } from './constants';

/**
 * Note: if you want to use JSX in this file, rename it to `manager.tsx`
 * and update the entry prop in tsup.config.ts to use "src/manager.tsx",
 */

// Register the addon
addons.register(ADDON_ID, () => {
	// Register a tool
	addons.add(TOOL_ID, {
		title: "Preview Scheme Toggler",
		type: types.TOOL,
		// Hide on addon tabs (Storybook 9/10). Storybook 11 removed addon tabs and `tabId`.
		match: (renderData) => !(renderData as { tabId?: string }).tabId,
		render: Tool,
	});
});
