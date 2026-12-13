export type ColorScheme = "light" | "dark";

export type ThemeColors = {
	mainBg: string;
	surface: string;
	border: string;
	primaryColor: string;
	textPrimary: string;
	textSecondary: string;
	button: {
		primaryBg: string;
		primaryText: string;
		secondaryBg: string;
		secondaryText: string;
		secondaryBorder: string;
	};
	avatar: {
		bg: string;
		text: string;
	};
};

const Colors: Record<ColorScheme, ThemeColors> = {
	light: {
		mainBg: "#f8f6f2",
		surface: "#f2EFE9",
		border: "#E5E7EB",
		primaryColor: "#F16813",
		textPrimary: "#1A1A1A",
		textSecondary: "#6B7280",
		button: {
			primaryBg: "#F16813",
			primaryText: "#FFFFFF",
			secondaryBg: "#FFFFFF",
			secondaryText: "#1A1A1A",
			secondaryBorder: "#E5E7EB",
		},
		avatar: {
			bg: "#B8A898",
			text: "#FFFFFF",
		},
	},
	dark: {
		mainBg: "#242321",
		surface: "#373430",
		border: "#3A3835",
		primaryColor: "#F16813",
		textPrimary: "#F9FAFB",
		textSecondary: "#9CA3AF",
		button: {
			primaryBg: "#F16813",
			primaryText: "#FFFFFF",
			secondaryBg: "#1E1E1E",
			secondaryText: "#F9FAFB",
			secondaryBorder: "#3D3D3D",
		},
		avatar: {
			bg: "#4D453C",
			text: "#F5F0EB",
		},
	},
};

export default Colors;
