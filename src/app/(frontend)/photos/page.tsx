import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import Title from "@/components/layout/Title";

import GallerySkeleton from "./gallery/gallerySkeleton";
import GallerySuspense from "./gallery/gallerySuspense";

import Link from "next/link";
import WarningOctagon from "@/icons/WarningOctagon";
import { GalleryTransitionProvider } from "@/components/gallery/GalleryTransitionContext";
import FadingImage from "@/components/ui/FadingImage";

export async function generateMetadata() {
	const t = await getTranslations("PHOTOS");
	return {
		title: t("Head.title"),
		description: t("Head.description"),
	};
}

export default async function Page({ searchParams }: { searchParams: Promise<{ p?: string; camera?: string }> }) {
	const { p = "1", camera } = await searchParams;
	const t = await getTranslations("PHOTOS");
	return (
		<>
			<Title title={t("Head.title")} description={t("Head.description")} accentColor="#d61010" foregroundColor="white">
				<div className="absolute inset-0 bg-neutral-950">
					<FadingImage src="/api/assets/file/HEADER_photos.webp" fill alt="" className="object-cover"/>
				</div>
			</Title>
			<main className="w-full max-w-8xl sm:px-6 md:px-9 lg:px-12 xl:px-20 mx-auto">
				<section className="pb-20 md:pb-32 xl:pb-40 sm:border-x border-black/5 dark:border-white/5">
					<GalleryTransitionProvider>
						<Suspense fallback={<GallerySkeleton />}>
							<GallerySuspense p={parseInt(p)} camera={camera} />
						</Suspense>
					</GalleryTransitionProvider>
				</section>
				<section className="flex flex-col lg:flex-row items-center justify-center gap-9 px-6 md:px-9 border-x border-black/5 dark:border-white/5">
					<div>
						<WarningOctagon className="size-24 fill-red" />
					</div>
					<div>
						<h2>
							{t("Content.Disclaimer.heading")}
							<span className="text-red">.</span>
						</h2>
						<p>{t("Content.Disclaimer.text1")}</p>
						<p>
							{t.rich("Content.Disclaimer.text2", {
								b: (chunks) => <b>{chunks}</b>,
							})}
						</p>
						<p>
							{t.rich("Content.Disclaimer.text3", {
								Link: (chunks) => (
									<Link href="/contact" className="text-link">
										{chunks}
									</Link>
								),
							})}
						</p>
					</div>
				</section>
			</main>
		</>
	);
}
