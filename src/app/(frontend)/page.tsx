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
		<>
			<header className="relative h-[60vh]">
				<video
					src="/api/assets/file/waves.webm"
					className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-8xl h-auto"
					autoPlay
					muted
					playsInline
					loop
				/>
				<m.div
					initial={{ x: "0%" }}
					animate={{ x: "-100%" }}
					transition={{
						delay: 0.3,
						duration: 2,
						ease: "easeInOut",
					}}
					className="absolute w-[150%] left-0 inset-y-0 bg-linear-to-r from-white dark:from-neutral-950 via-white dark:via-neutral-950 via-75%"
				/>
				<div className="absolute bottom-0 left-1/2 -translate-x-1/2">
					<Logo className="mx-auto w-48 lg:w-64 xl:w-96 2xl:w-120 aspect-3/1 text-neutral-950 dark:text-white" />
					<h1 className="sr-only">pprmint.</h1>
					<m.p
						initial={{ letterSpacing: "-0.1em", filter: "blur(0.1em)", opacity: 0 }}
						animate={{
							letterSpacing: "0em",
							opacity: 1,
							filter: "blur(0em)",
							transition: {
								delay: 1,
								duration: 1,
								type: "spring",
								bounce: 0,
							},
						}}
						className="font-sans text-lg lg:text-xl xl:text-2xl text-center text-neutral-600 dark:text-neutral-300"
					>
						{t("Content.Hero.description")}
					</m.p>
				</div>
			</header>
			<m.main
				initial={{ opacity: 0 }}
				animate={{
					opacity: 1,
					transition: {
						delay: 1,
						duration: 1,
					},
				}}
				className="w-full max-w-7xl px-6 xl:px-9 mx-auto text-center"
			>
				<section className="my-20">
					<h2>Stuff here.</h2>
					<p>Lorem ipsum, whatever they say.</p>
				</section>
				<section className="my-20">
					<h2>Stuff here.</h2>
					<p>Lorem ipsum, whatever they say.</p>
				</section>
				<section className="my-20">
					<h2>Stuff here.</h2>
					<p>Lorem ipsum, whatever they say.</p>
				</section>
			</m.main>
		</>
	);
}
