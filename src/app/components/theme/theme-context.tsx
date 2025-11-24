"use client";

import {
	createContext,
	useContext,
	useEffect,
	useState,
	ReactNode,
} from "react";

type ThemeMode = "light" | "dark";

interface ThemeContextType {
	mode: ThemeMode;
	toggleTheme: () => void;
	setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [mode, setMode] = useState<ThemeMode>("light");
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
		// Verifica se há preferência salva no localStorage
		const savedTheme = localStorage.getItem("theme") as ThemeMode | null;
		if (savedTheme) {
			setMode(savedTheme);
		} else {
			// Se não houver preferência salva, usa a preferência do sistema
			const prefersDark = window.matchMedia(
				"(prefers-color-scheme: dark)",
			).matches;
			setMode(prefersDark ? "dark" : "light");
		}
	}, []);

	useEffect(() => {
		if (mounted) {
			const html = document.documentElement;
			// Atualiza o atributo data-theme no html
			html.setAttribute("data-theme", mode);
			// Adiciona/remove a classe 'dark' para o Tailwind funcionar
			if (mode === "dark") {
				html.classList.add("dark");
			} else {
				html.classList.remove("dark");
			}
			// Salva a preferência no localStorage
			localStorage.setItem("theme", mode);
		}
	}, [mode, mounted]);

	const toggleTheme = () => {
		setMode((prev) => (prev === "light" ? "dark" : "light"));
	};

	const setTheme = (newMode: ThemeMode) => {
		setMode(newMode);
	};

	// Evita flash de conteúdo incorreto (FOUC)
	if (!mounted) {
		return <>{children}</>;
	}

	return (
		<ThemeContext.Provider value={{ mode, toggleTheme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (context === undefined) {
		throw new Error("useTheme must be used within a ThemeProvider");
	}
	return context;
}
