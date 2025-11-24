"use client";
import { useI18n, useCurrentLocale } from "@/i18n/config-client";
import { ThemeToggle } from "../theme/theme-toggle";
import Link from "next/link";

export default function Nav() {
	const t = useI18n();
	const locale = useCurrentLocale();

	const navItems = [
		{
			label: t("pages.home.title"),
			href: `/${locale}`,
		},
		{
			label: t("pages.preview.title"),
			href: `/${locale}/preview`,
		},
		{
			label: t("pages.components.title"),
			href: `/${locale}/components`,
		},
	];

	const renderNavItems = navItems.map((item) => (
		<Link
			key={item.href}
			href={item.href}
			className="text-mui-text-primary uppercase hover:text-mui-primary dark:hover:text-mui-primary-dark sm:text-sm lg:text-base font-semibold xl:text-lg decoration-none hover:brightness-110 transition-all duration-300"
		>
			{item.label}
		</Link>
	));

	return (
		<nav className="flex justify-center px-4 py-2 relative">
			<div className="py-4 px-10 w-fit flex flex-row items-center gap-6 rounded-full bg-stone-200 dark:bg-stone-900">
				{renderNavItems}
			</div>
			<div className="absolute right-4">
				<ThemeToggle />
			</div>
		</nav>
	);
}
