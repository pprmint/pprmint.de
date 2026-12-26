import Title from "@/components/layout/Title";
import { getTranslations } from "next-intl/server";

import { MNVaria } from "@/fonts/MNVaria/MNVaria";
import { MNCelesta } from "@/fonts/MNCelesta/MNCelesta";
import { MintBit } from "@/fonts/Mintbit/MintBit";
import { MintSans } from "@/fonts/MintSans/MintSans";
import { MintTriangles } from "@/fonts/MintTriangles/MintTriangles";
import FontSection from "./FontSection";
import { MNCovert } from "@/fonts/MNCovert/MNCovert";
import { MNMarkow } from "@/fonts/MNMarkow/MNMarkow";
import { MNExtrakt } from "@/fonts/MNExtrakt/MNExtrakt";
import FadingImage from "@/components/ui/FadingImage";

export async function generateMetadata() {
	const t = await getTranslations("FONTS");
	return {
		title: t("Head.title"),
		description: t("Head.description"),
	};
}

export default async function Page() {
	const t = await getTranslations("FONTS");
	return (
		<>
			<Title title={t("Head.title")} description={t("Head.description")} foregroundColor="white">
				<div className="absolute inset-0 bg-neutral-950">
					<FadingImage
						src="/api/assets/file/MinaSans_title.webp"
						fill
						alt=""
						hideSpinner
						className="object-cover object-top"
					/>
				</div>
			</Title>
			<main className="max-w-8xl mx-auto sm:px-6 md:px-9 lg:px-12 xl:px-20 grid-cols-2 xl:grid">
				<FontSection
					name="MN Extrakt"
					font={MNExtrakt}
					link="/fonts/extrakt"
					variable
					styles={[
						{
							tag: "YOPQ",
							steps: [-50, 0],
							initial: 0,
						},
					]}
				>
					Recommended Action: PANIC! NOW!!
				</FontSection>
				<FontSection
					name="MN Markow"
					font={MNMarkow}
					link="/fonts/markow"
					styles={[
						{
							tag: "wght",
							steps: [400],
						},
					]}
				>
					Lassen Sie Ihr Gepäck nicht unbeaufsichtigt.
				</FontSection>
				<FontSection
					name="MN Covert"
					font={MNCovert}
					link="/fonts/covert"
					variable
					styles={[
						{
							tag: "wdth",
							steps: [50, 75, 100],
							initial: 100,
						},
					]}
				>
					187 - Indulge responsibly. Good luck.
				</FontSection>
				<FontSection
					name="MN Varia"
					font={MNVaria}
					link="/fonts/varia"
					variable
					styles={[
						{
							tag: "wght",
							steps: [100, 200, 300, 400, 500, 600, 700, 800, 900],
							initial: 400,
						},
					]}
				>
					MN Varia, née Mina Sans, entzückt mit vielen Zeichenvarianten.
				</FontSection>
				<FontSection
					name="MN Celesta"
					font={MNCelesta}
					link="/fonts/celesta"
					styles={[
						{
							tag: "wght",
							steps: [400],
						},
					]}
					hasItalic
				>
					A fork of the brilliant Instrument Serif.
				</FontSection>
				<FontSection
					name="MintBit"
					font={MintBit}
					link="/fonts/mintbit"
					styles={[
						{
							tag: "wght",
							steps: [400],
						},
					]}
				>
					Minenhandwerk. Vanille. Geil man.
				</FontSection>
				<FontSection
					name="MintTriangles"
					font={MintTriangles}
					link="/fonts/minttriangles"
					styles={[
						{
							tag: "wght",
							steps: [400],
						},
					]}
				>
					12:34:56
				</FontSection>
				<FontSection
					name="MintSans"
					font={MintSans}
					link="/fonts/mintsans"
					styles={[
						{
							tag: "wght",
							steps: [100, 400, 700],
							initial: 400,
						},
					]}
				>
					Used to be "Butterknife", belongs in the scrapyard.
				</FontSection>
			</main>
		</>
	);
}
