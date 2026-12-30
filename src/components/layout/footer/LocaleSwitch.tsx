"use client";
import { useLocale, useTranslations } from "next-intl";
import { locales } from "@/i18n/config";
import { setUserLocale } from "@/i18n/locale";
import Tooltip from "@/components/ui/Tooltip";

export default function LocaleSwitch() {
	const currentLocale = useLocale();
	const otherLocale = locales?.find((cur) => cur !== currentLocale);

	return (
		<Tooltip text={currentLocale === "en" ? "Sprache wechseln" : "Switch language"}>
			<button
				onClick={() => setUserLocale(otherLocale!)}
				className="group relative flex gap-px active:opacity-75"
			>
				{locales.map((locale) => (
					<div
						key={locale}
						className={`relative inline-flex justify-center text-sm w-9 h-6.75 leading-6.75 ${
							currentLocale === locale
								? "text-white dark:text-neutral-950 bg-neutral-950 dark:bg-white font-semibold"
								: "bg-neutral-50 dark:bg-neutral-900 group-hover:bg-neutral-100 dark:group-hover:bg-neutral-800 group-hover:text-neutral-950 dark:group-hover:text-white"
						} uppercase first:rounded-l-sm last:rounded-r-sm`}
					>
						{locale}
					</div>
				))}
			</button>
		</Tooltip>
	);
}
