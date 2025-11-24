"use client";

import { useMemo } from "react";
import {
	ThemeProvider as MUIThemeProvider,
	createTheme,
	CssBaseline,
} from "@mui/material";
import { useTheme } from "./theme-context";

export function MUIThemeProviderWrapper({
	children,
}: {
	children: React.ReactNode;
}) {
	const { mode } = useTheme();

	const theme = useMemo(
		() =>
			createTheme({
				palette: {
					mode: mode,
					primary: {
						main: mode === "dark" ? "#a07fc4" : "#6f19d2",
					},
					secondary: {
						main: mode === "dark" ? "#83b15f" : "#5fdc00",
					},
					background: {
						default: mode === "dark" ? "#0a0a0a" : "#ffffff",
						paper: mode === "dark" ? "#1a1a1a" : "#ffffff",
					},
					text: {
						primary: mode === "dark" ? "#ededed" : "#171717",
						secondary: mode === "dark" ? "#b0b0b0" : "#666666",
					},
				},
				typography: {
					fontFamily:
						"var(--font-roboto), 'Roboto', Arial, Helvetica, sans-serif",
				},
				components: {
					MuiCssBaseline: {
						styleOverrides: {
							body: {
								transition: "background-color 0.3s ease, color 0.3s ease",
							},
							"*": {
								// Garante que o Tailwind tenha prioridade
								boxSizing: "border-box",
							},
						},
					},
				},
			}),
		[mode],
	);

	return (
		<MUIThemeProvider theme={theme}>
			<CssBaseline />
			{children}
		</MUIThemeProvider>
	);
}
