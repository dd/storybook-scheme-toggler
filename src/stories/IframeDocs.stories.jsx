import { Button } from "./Button";

export default {
	title: "Iframe Docs",
	component: Button,
	tags: ["autodocs"],
	parameters: {
		docs: { story: { inline: false, height: "160px" } },
	},
};

export const Primary = {
	parameters: { layout: 'centered' },
};

export const Secondary = {
	parameters: { layout: 'centered' },
	args: { label: 'Secondary' },
};
