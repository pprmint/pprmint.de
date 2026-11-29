import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

import Title from "@/components/layout/Title";
import Button from "@/components/ui/Button";
import Download from "@/icons/Download";
import FontTester from "../FontTester";
// import { MNExtrakt } from "@/fonts/MNExtrakt/MNExtrakt";
import Codeberg from "@/icons/Codeberg";
import FadingImage from "@/components/ui/FadingImage";

export async function generateMetadata() {
	const t = await getTranslations("EXTRAKT");
	return {
		title: t("Head.title"),
		description: t("Head.description"),
	};
}

export default function Page() {
	const t = useTranslations();
	return (
		<>
			<Title title={t("EXTRAKT.Head.title")} description={t("EXTRAKT.Head.description")} />
			<main>
				<section className="border-b border-black/5 dark:border-white/5">
					<div className="relative w-full aspect-410/229">
						<FadingImage
							src="/api/assets/file/MNExtrakt_Slide_1.png"
							width={4100}
							height={2290}
							unoptimized
							alt="Slide 1"
							className="w-full"
						/>
					</div>
					<div className="relative w-full aspect-square">
						<FadingImage
							src="/api/assets/file/MNExtrakt_Slide_2.png"
							width={2290}
							height={2290}
							unoptimized
							alt="Slide 2"
							className="w-full"
						/>
					</div>
					<div className="relative w-full aspect-3818/2290">
						<FadingImage
							src="/api/assets/file/MNExtrakt_Slide_3.png"
							width={3818}
							height={2290}
							unoptimized
							alt="Slide 3"
							className="w-full"
						/>
					</div>
				</section>
				{/* <section className="max-w-8xl mx-auto sm:px-6 md:px-9 lg:px-12 xl:px-20">
					<div className="py-20 md:py-32 xl:py-40 text-center border-x border-black/5 dark:border-white/5">
						<div className="px-6 xl:px-9 mb-6">
							<h2>
								{t("EXTRAKT.Content.Tester.heading")}
								<span className="text-green">.</span>
							</h2>
							<p>{t("EXTRAKT.Content.Tester.text")}</p>
						</div>
						<FontTester
							styles={[{ tag: "wght", steps: [400] }]}
							stylisticSets={[
								{
									tag: "ss01",
									label: {
										de: "Kurvige Unterlängen",
										en: "Curvy descenders",
									},
								},
								{
									tag: "ss02",
									label: {
										de: "DIN-ähnliche Pfeile",
										en: "DIN-like arrows",
									},
								},
							]}
							features={["calt"]}
							font={MNExtrakt}
							pangram="RE1 → S Charlottenburg Bhf (Berlin), Abfahrt 06:22 Uhr."
						/>
					</div>
				</section> */}
				<section className="max-w-8xl mx-auto sm:px-6 md:px-9 lg:px-12 xl:px-20">
					<div className="pt-20 md:pt-32 xl:pt-40 text-center border-x border-black/5 dark:border-white/5">
						<div className="px-6 xl:px-9">
							<h2>
								{t("EXTRAKT.Content.Download.heading")}
								<span className="text-green">.</span>
							</h2>
							<p>{t("EXTRAKT.Content.Download.text")}</p>
							<br />
						</div>
						<div className="flex justify-center border-y border-black/5 dark:border-white/5 divide-x divide-black/5 dark:divide-white/5">
							<Link href="https://codeberg.org/pprmint/MN-Extrakt" target="_blank">
								<Button design="transparent" color="blue" tabIndex={-1} size="large">
									<Codeberg />
									{t("EXTRAKT.Content.Download.codeberg")}
								</Button>
							</Link>
						</div>
					</div>
				</section>
			</main>
		</>
	);
}
