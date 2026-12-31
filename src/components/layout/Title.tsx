"use client";
import * as m from "motion/react-m";
import { Fragment, PropsWithChildren, ReactNode, Ref, useEffect } from "react";
import { useNavbar } from "./navigation/NavBarContext";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { MNVaria } from "@/fonts/MNVaria/MNVaria";
import { NextFontWithVariable } from "next/dist/compiled/@next/font";

export default function Title(
	props: PropsWithChildren<{
		title?: string;
		titleFont?: NextFontWithVariable;
		description?: string;
		credits?: {
			name: string;
			link?: string;
		}[];
		monochromeLogo?: boolean;
		accentColor?: string;
		foregroundColor?: "black" | "white";
		ref?: Ref<HTMLDivElement>;
	}>,
) {
	const t = useTranslations("COMMON");
	const { setDefaultColor, setMonochromeLogo } = useNavbar();
	useEffect(() => {
		setDefaultColor(props.foregroundColor);
		setMonochromeLogo(!!props.monochromeLogo);
		return () => setDefaultColor();
	}, [props.children, props.monochromeLogo, setDefaultColor, setMonochromeLogo]);
	return (
		<header ref={props.ref} className="relative w-full text-balance">
			{props.children && (
				<>
					<div className="relative w-full aspect-3/2 sm:aspect-3/1 max-h-132 overflow-hidden">{props.children}</div>
					<div className="w-full h-1" style={{ backgroundColor: props.accentColor || "var(--color-green)" }} />
				</>
			)}
			{props.title && (
				<div
					className={`w-full px-6 md:px-9 lg:px-12 xl:px-20 mx-auto ${props.children ? "max-w-8xl mt-6 sm:mt-12" : "max-w-7xl mt-28"} mb-12 sm:flex justify-between`}
				>
					<h1 className={`relative pb-0 ${props.titleFont ? props.titleFont.className : MNVaria.className}`}>
						{props.title}
						<span style={{ color: props.accentColor || "var(--color-green)" }}>.</span>
					</h1>
					<div className="sm:text-right sm:max-w-3/5">
						<p className="w-full text-xl md:text-2xl xl:text-3xl text-balance text-neutral-950 dark:text-white leading-tight">
							{props.description}
						</p>
						{props.children && props.credits && (
							<p className="text-xs -mt-1.5">
								{t("artDrawnBy")}
								{props.credits.map((artist, index) => (
									<Fragment key={index}>
										{artist.link ? (
											<Link
												href={artist.link}
												target="_blank"
												rel="noopener noreferrer"
												className="text-link decoration-current/50 hover:decoration-current"
											>
												{artist.name}
											</Link>
										) : (
											<span>{artist.name}</span>
										)}
										{index !== props.credits!.length - 1 && (index < props.credits!.length - 2 ? ", " : " & ")}
									</Fragment>
								))}
							</p>
						)}
					</div>
				</div>
			)}
		</header>
	);
}
