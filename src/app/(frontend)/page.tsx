import config from "@payload-config";
import { getPayload } from "payload";
import * as m from "motion/react-m";
import { getLocale, getTranslations } from "next-intl/server";

import Logo from "@/components/Logo";
import { MotionProps } from "motion/react";
import FadingImage from "@/components/ui/FadingImage";
import Link from "next/link";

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
		<main className="relative h-screen max-h-svh grid grid-cols-2 grid-rows-2 overflow-clip">
			<m.div {...quadrant(1)} className="group relative mt-auto ml-auto overflow-hidden">
				<Link href="/graphics">
					<FadingImage
						hideSpinner
						loading="eager"
						src="/api/assets/file/pimples_2_f384bee54b.webp"
						alt=""
						width={2000}
						height={2000}
						sizes="50vw"
						className="absolute w-1/2-screen max-w-1/2-screen h-1/2-screen object-cover bottom-0 right-0 saturate-0 group-hover:saturate-100"
						style={{ transition: "opacity 0.4s, filter 0.1s" }}
					/>
				</Link>
			</m.div>
			<m.div {...quadrant(1.1)} className="group relative mt-auto overflow-hidden">
				<Link href="/fonts">
					<FadingImage
						hideSpinner
						loading="eager"
						src="/api/assets/file/MNExtrakt_Slide_3.webp"
						alt=""
						width={2290}
						height={2290}
						sizes="50vw"
						className="absolute w-1/2-screen max-w-1/2-screen h-1/2-screen object-cover bottom-0 left-0 saturate-0 group-hover:saturate-100"
						style={{ transition: "opacity 0.4s, filter 0.1s" }}
					/>
				</Link>
			</m.div>
			<Link href="/photos">
				<m.div {...quadrant(1.2)} className="group relative ml-auto overflow-hidden">
					<FadingImage
						hideSpinner
						loading="eager"
						src="/api/photos/file/IMG_2148.JPG"
						alt=""
						width={1920}
						height={1280}
						sizes="50vw"
						className="absolute w-1/2-screen max-w-1/2-screen h-1/2-screen object-cover top-0 right-0 saturate-0 group-hover:saturate-100"
						style={{ transition: "opacity 0.4s, filter 0.1s" }}
					/>
				</m.div>
			</Link>
			<Link href="/mina">
				<m.div {...quadrant(1.3)} className="group relative overflow-hidden">
					<FadingImage
						hideSpinner
						loading="eager"
						src="/api/artwork/file/mi_nekomimi_1ee36c3cba.webp"
						alt=""
						width={3840}
						height={2160}
						sizes="50vw"
						className="absolute w-1/2-screen max-w-1/2-screen h-1/2-screen object-cover saturate-0 group-hover:saturate-100"
						style={{ transition: "opacity 0.4s, filter 0.1s" }}
					/>
				</m.div>
			</Link>
			<div className="absolute top-1/2 left-1/2 -translate-1/2 text-neutral-950 dark:text-white w-82 px-10 pt-3.5 bg-white dark:bg-neutral-950 aspect-3/1">
				<Logo />
			</div>
		</main>
	);
}
