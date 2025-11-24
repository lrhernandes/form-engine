"use client";

import { IconButton, Tooltip } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { useTheme } from "./theme-context";
import { useI18n } from "@/i18n/config-client";

export function ThemeToggle() {
	const t = useI18n();
	const { mode, toggleTheme } = useTheme();

	return (
		<Tooltip
			title={mode === "light" ? t("theme.darkMode") : t("theme.lightMode")}
		>
			<IconButton
				onClick={toggleTheme}
				color="inherit"
				aria-label="toggle theme"
			>
				{mode === "dark" ? (
					<Brightness7 height={12} width={12} />
				) : (
					<Brightness4 height={12} width={12} />
				)}
			</IconButton>
		</Tooltip>
	);
}
