"use client";
import { useTranslations } from "next-intl";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { useNavbar } from "@/components/layout/navigation/NavBarContext";
import FadingImage from "@/components/ui/FadingImage";

export default function HomeTitle() {
	const t = useTranslations("HOME");
	const [canPlay, setCanPlay] = useState(false);
	const { setNoAccents, setDefaultColor } = useNavbar();
	useEffect(() => {
		setDefaultColor();
		setNoAccents(false);
	});
	return (
		<div className="dark relative w-full overflow-hidden text-balance">
			<div className="absolute -z-10 inset-0 bg-neutral-950">
				<FadingImage
					src="/api/assets/file/IMG_2253.webp"
					fill
					className="h-full w-auto object-contain"
					focalX={100}
					focalY={50}
					alt=""
				/>
			</div>
			<div className="w-full h-full max-w-8xl sm:px-6 md:px-9 lg:px-12 xl:px-20 mx-auto">
				<div className="size-full">
					<div className="relative py-28 md:py-32 lg:py-36 xl:py-44">
						<m.h1
							className="relative pb-1 md:pb-3 font-light"
							initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
							animate={{
								opacity: 1,
								y: 0,
								filter: "blur(0px)",
								transition: {
									type: "spring",
									bounce: 0,
									delay: 0,
									duration: 0.6,
								},
							}}
						>
							{t("Content.Hero.title")}
							<span className="text-green">.</span>
						</m.h1>
						<m.p
							initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
							animate={{
								opacity: 1,
								y: 0,
								filter: "blur(0px)",
								transition: {
									type: "spring",
									bounce: 0,
									duration: 0.6,
									delay: 0.05,
								},
							}}
							className="text-xl md:text-2xl xl:text-3xl"
						>
							{t("Content.Hero.description")}
						</m.p>
					</div>
				</div>
			</div>
		</div>
	);
}
