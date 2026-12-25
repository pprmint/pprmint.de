import { Viewport } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

import Title from "@/components/layout/Title";
import Button from "@/components/ui/Button";
import FadingImage from "@/components/ui/FadingImage";
import Download from "@/icons/Download";
import { MNExtrakt } from "@/fonts/MNExtrakt/MNExtrakt";
import FontTester from "../FontTester";
import Codeberg from "@/icons/Codeberg";

export async function generateMetadata() {
	const t = await getTranslations("EXTRAKT");
	return {
		title: t("Head.title"),
		description: t("Head.description"),
	};
}

export const viewport: Viewport = {
	themeColor: "#adff61",
};

export default function Page() {
	const t = useTranslations();
	return (
		<>
			<Title
				titleFont={MNExtrakt}
				accentColor="#adff61"
				foregroundColor="white"
			>
				<div className="absolute inset-0 bg-[#adff61]">
					<FadingImage
						src="/api/assets/file/MNExtrakt_BG.png"
						fill
						alt=""
						className="w-full object-cover"
						style={{imageRendering: "crisp-edges"}}
						unoptimized
					/>
				</div>
				<div className="absolute top-2.5 right-3 md:right-4.5 size-10.75 rounded-full bg-[#0a0a0a]" />
			</Title>
			<main>
				<section className="border-b border-black/5 dark:border-white/5 bg-[#0a0a0a]">
					<div className="relative w-full aspect-410/229">
						<FadingImage
							src="/api/assets/file/MNExtrakt_Slide_1.webp"
							width={4100}
							height={2290}
							alt="Slide 1"
							className="w-full"
						/>
					</div>
					<div className="relative w-full aspect-square">
						<FadingImage
							src="/api/assets/file/MNExtrakt_Slide_2.webp"
							width={2290}
							height={2290}
							alt="Slide 2"
							className="w-full"
						/>
					</div>
					<div className="relative w-full aspect-3818/2290">
						<FadingImage
							src="/api/assets/file/MNExtrakt_Slide_3.webp"
							width={3818}
							height={2290}
							alt="Slide 3"
							className="w-full"
						/>
					</div>
					<p className="text-center text-sm mb-3 dark text-white/75">
						{t.rich("EXTRAKT.Content.credit", {
							Link: (chunks) => (
								<Link href="https://funz.blue" target="_blank" rel="noopener noreferrer" className="text-link-external">
									{chunks}
								</Link>
							),
						})}
					</p>
				</section>
				<section className="max-w-8xl mx-auto sm:px-6 md:px-9 lg:px-12 xl:px-20">
					<div className="py-20 md:py-32 xl:py-40 text-center border-x border-black/5 dark:border-white/5">
						<div className="px-6 xl:px-9 mb-6">
							<h2>
								{t("EXTRAKT.Content.Tester.heading")}
								<span className="text-green">.</span>
							</h2>
							<p>{t("EXTRAKT.Content.Tester.text")}</p>
						</div>
						<FontTester
							variable
							styles={[{ tag: "YOPQ", steps: [-50, 0], initial: 0 }]}
							characterVariants={[
								{
									tag: "cv01",
									label: {
										de: "Alice (A ohne mittleren Balken)",
										en: "Alice (A without middle bar)",
									},
								},
								{
									tag: "cv02",
									label: {
										de: "Alternatives Prozent-Design",
										en: "Alternative percent design",
									},
								},
							]}
							features={["tnum"]}
							font={MNExtrakt}
							pangram={{
								de: `Weder MARATHON noch AWARIA;\nIhr Einfluss lässt sich jedoch nicht abstreiten.`,
								en: `Neither MARATHON nor AWARIA;\nTheir influence, however, cannot be denied.`,
							}}
						/>
					</div>
				</section>
				<section className="max-w-8xl mx-auto sm:px-6 md:px-9 lg:px-12 xl:px-20">
					<div className="text-center border-x border-black/5 dark:border-white/5">
						<div className="px-6 xl:px-9">
							<h2>
								{t("EXTRAKT.Content.Download.heading")}
								<span className="text-green">.</span>
							</h2>
							<p>{t("EXTRAKT.Content.Download.text")}</p>
							<br />
						</div>
						<div className="flex justify-center border-y border-black/5 dark:border-white/5 divide-x divide-black/5 dark:divide-white/5">
							<Link href="/api/download/file/MNE0.008.zip" download target="_blank">
								<Button design="transparent" color="green" tabIndex={-1} size="large">
									<Download />
									{t("COMMON.download")}
								</Button>
							</Link>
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
