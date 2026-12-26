import { getLocale, getTranslations } from "next-intl/server";
import Title from "@/components/layout/Title";
import FadingImage from "@/components/ui/FadingImage";

import Form from "./form";

export async function generateMetadata() {
	const t = await getTranslations("CONTACT");
	return {
		title: t("Head.title"),
		description: t("Head.description"),
	};
}

export default async function Page() {
	const t = await getTranslations("CONTACT");
	const locale = await getLocale();
	return (
		<>
			<Title
				title={t("Head.title")}
				description={t("Head.description")}
				credits={[{ name: "nekomimi", link: "https://twitter.com/neko__draws" }]}
			>
				<div className="relative size-full max-w-8xl mx-auto">
					<FadingImage
						src={`/api/assets/file/letter_${locale}.webp`}
						width={1438}
						height={700}
						alt=""
						className="absolute right-1/2 -translate-x-1/6 sm:translate-x-1/4 -bottom-1/6 sm:-bottom-1/3 -rotate-6 w-1/2 max-w-2xl h-auto contrast-105 dark:contrast-50"
						hideSpinner
					/>
					<FadingImage
						src={`/api/assets/file/letter_${locale}.webp`}
						width={1438}
						height={700}
						alt=""
						className="absolute left-1/2 -translate-x-1/2 -bottom-1/10 rotate-6 w-2/3 sm:w-1/2 min-w-48 max-w-3xl h-auto"
						hideSpinner
					/>
					<FadingImage
						src={`/api/assets/file/postmina_${locale}.webp`}
						width={1158}
						height={3238}
						alt=""
						hideSpinner
						loading="eager"
						className="absolute left-1/2 translate-x-[-45%] pt-12 sm:pt-4 w-1/2 sm:w-1/3 max-w-96 h-auto drop-shadow-2xl drop-shadow-neutral-950/25 dark:drop-shadow-neutral-950/50"
					/>
				</div>
			</Title>
			<main className="w-full max-w-8xl sm:px-6 md:px-9 lg:px-12 xl:px-20 mx-auto">
				<Form />
			</main>
		</>
	);
}
