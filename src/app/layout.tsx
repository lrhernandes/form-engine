import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme/theme-context";
import { ThemeScript } from "./components/theme/theme-script";

const roboto = Roboto({
	weight: ["300", "400", "500", "700"],
	subsets: ["latin"],
	variable: "--font-roboto",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Form Engine",
	description: "Form Engine - A form builder for the modern web",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html suppressHydrationWarning lang="en">
			<body className={`${roboto.variable} antialiased`}>
				<ThemeScript />
				<ThemeProvider>{children}</ThemeProvider>
			</body>
		</html>
	);
}
