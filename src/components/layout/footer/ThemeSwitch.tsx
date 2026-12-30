"use client";
import { Fragment, useState } from "react";
import Moon from "@/icons/Moon";
import Computer from "@/icons/Computer";
import SmartphoneHomeButton from "@/icons/SmartphoneHomeButton";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import Sun from "@/icons/Sun";
import Tooltip from "@/components/ui/Tooltip";
import { useTranslations } from "next-intl";
import MediaQuery from "react-responsive";

function ThemeSwitch() {
	const { theme, setTheme } = useTheme();
	const t = useTranslations("FOOTER.Theme");

	return (
		<div className="group relative flex gap-px w-max">
			{[
				{ name: "dark", icon: <Moon /> },
				{
					name: "system",
					icon: (
						<>
							<MediaQuery maxWidth={639}>
								<SmartphoneHomeButton />
							</MediaQuery>
							<MediaQuery minWidth={640}>
								<Computer />
							</MediaQuery>
						</>
					),
				},
				{ name: "light", icon: <Sun /> },
			].map((item, i) => (
				<Tooltip key={item.name} text={t(item.name)}>
					<button
						onClick={() => setTheme(item.name)}
						className={`relative p-1.5 ${i === 0 ? "rounded-l-sm" : i === 2 && "rounded-r-sm"}
							${
								theme === item.name
									? "text-white dark:text-neutral-950 bg-neutral-950 dark:bg-white"
									: "bg-neutral-50 dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-950 dark:hover:text-white"
							} active:opacity-75`}
					>
						{item.icon}
					</button>
				</Tooltip>
			))}
		</div>
	);
}

export default dynamic(() => Promise.resolve(ThemeSwitch), {
	ssr: false,
});
