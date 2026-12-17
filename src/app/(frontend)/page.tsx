import config from "@payload-config";
import { getPayload } from "payload";
import * as m from "motion/react-m";
import { getLocale, getTranslations } from "next-intl/server";

import Logo from "@/components/Logo";
import { MotionProps } from "motion/react";

export async function generateMetadata() {
	const t = await getTranslations("HOME");
	return {
		title: t("Head.title"),
		description: t("Head.description"),
	};
}

export default async function Page() {
	const t = await getTranslations("HOME");
	const payload = await getPayload({ config });
	const locale = (await getLocale()) as "en" | "de" | "all" | undefined;
	const mina = await payload.find({
		collection: "mina",
		limit: 4,
		where: {
			nsfw: {
				equals: false,
			},
		},
		locale,
		sort: "-date",
	});

	const quadrant = (delay: number): MotionProps => ({
		initial: { width: "0%", height: "0%" },
		animate: { width: "100%", height: "100%" },
		transition: {
			duration: 1,
			delay,
			type: "spring",
			bounce: 0,
		},
	});

	return (
		<main className="relative h-screen max-h-svh grid grid-cols-2 grid-rows-2">
			<m.div
				initial={{ borderWidth: 0 }}
				animate={{
					borderWidth: 1,
					transition: {
						delay: 1,
					},
				}}
				className="absolute top-1/2 left-1/2 -translate-1/2 text-neutral-950 dark:text-white w-82 px-10 pt-3.5 bg-white dark:bg-neutral-950 border border-neutral-50 dark:border-neutral-900 aspect-3/1"
			>
				<Logo className="w-full h-auto" />
			</m.div>
			<m.div
				{...quadrant(1)}
				className="flex justify-center items-center mt-auto ml-auto border-r border-b border-neutral-50 dark:border-neutral-900 px-3 py-2 font-black text-3xl"
			>
				GRAPHICS
			</m.div>
			<m.div
				{...quadrant(1.1)}
				className="flex justify-center items-center mt-auto border-b border-neutral-50 dark:border-neutral-900 px-3 py-2 font-black text-3xl"
			>
				FONTS
			</m.div>
			<m.div
				{...quadrant(1.2)}
				className="flex justify-center items-center ml-auto border-r border-neutral-50 dark:border-neutral-900 px-3 py-2 font-black text-3xl"
			>
				PHOTOS
			</m.div>
			<m.div {...quadrant(1.3)} className="flex justify-center items-center px-3 py-2 font-black text-3xl">
				MINA
			</m.div>
		</main>
	);
}
