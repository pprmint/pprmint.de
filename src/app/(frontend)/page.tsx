import config from "@payload-config";
import { getPayload } from "payload";
import * as m from "motion/react-m";
import { getLocale, getTranslations } from "next-intl/server";

import Logo from "@/components/Logo";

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

	return (
		<main>
			<section className="relative w-screen max-w-8xl mx-auto aspect-2/1 overflow-hidden">
				<video src="/api/assets/file/waves.webm" className="absolute w-full h-auto" autoPlay muted playsInline loop />
				<m.div
					initial={{ x: "0%" }}
					animate={{ x: "-100%" }}
					transition={{
						delay: 0.2,
						duration: 2,
						ease: "easeInOut",
					}}
					className="absolute w-full left-0 inset-y-0 bg-linear-to-r from-white dark:from-neutral-950 via-white dark:via-neutral-950 via-75%"
				/>
				<m.div
					initial={{ x: "0%" }}
					animate={{ x: "100%" }}
					transition={{
						delay: 0.2,
						duration: 2,
						ease: "easeInOut",
					}}
					className="absolute w-full right-0 inset-y-0 bg-linear-to-l from-white dark:from-neutral-950 via-white dark:via-neutral-950 via-75%"
				/>
					<div className="absolute top-1/2 left-1/2 -translate-1/2 text-neutral-950 dark:text-white min-w-48 w-1/4 aspect-3/1">
						<Logo />
					</div>
			</section>
		</main>
	);
}
