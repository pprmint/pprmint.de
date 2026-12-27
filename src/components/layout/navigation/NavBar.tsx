"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useNavbar } from "./NavBarContext";
import DesktopNav from "./Desktop";
import { Links } from "./Links";
import NoSSR from "@/components/NoSSR";
import MediaQuery from "react-responsive";
import MobileNav from "./Mobile";

export default function NavBar() {
	const { defaultColor, monochromeLogo } = useNavbar();
	const [solid, setSolid] = useState(false);
	// Show "solid" background when scrolling.
	useEffect(() => {
		const handleScroll = () => {
			if (window.scrollY > 0) {
				setSolid(true);
			} else {
				setSolid(false);
			}
		};
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	return (
		<nav
			className={`z-90 fixed flex items-center top-0 w-screen pl-6 sm:pl-7 pr-3 sm:pr-4 h-16 justify-between duration-250 transition-colors border-b ${
				!solid
					? defaultColor === "white"
						? "text-white"
						: defaultColor === "black"
							? "text-neutral-950"
							: "text-neutral-950 dark:text-white"
					: "text-neutral-950 dark:text-white"
			}
				${solid ? "bg-white dark:bg-neutral-950 border-neutral-50 dark:border-neutral-900" : "border-transparent"}`}
		>
			<Link className="mt-0.5" href="/">
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 157 35" className="h-auto w-[157px] mt-[3px]">
					<path
						fill="currentColor"
						d="M3.8 34.59V24.33c1.4 2.05 3.65 3.12 6.65 3.12 5.66 0 9.5-4.03 9.5-9.95 0-5.93-3.84-9.96-9.5-9.96-3 0-5.24 1.07-6.65 3.12V8H.53v26.59H3.8Zm6.38-24.16c3.88 0 6.5 2.85 6.5 7.07 0 4.21-2.62 7.06-6.5 7.06-3.87 0-6.5-2.85-6.5-7.06 0-4.22 2.63-7.07 6.5-7.07ZM27 34.59V24.33c1.41 2.05 3.65 3.12 6.65 3.12 5.66 0 9.5-4.03 9.5-9.95 0-5.93-3.84-9.96-9.5-9.96-3 0-5.24 1.07-6.64 3.12V8h-3.27v26.59h3.27Zm6.39-24.16c3.87 0 6.5 2.85 6.5 7.07 0 4.21-2.63 7.06-6.5 7.06-3.88 0-6.5-2.85-6.5-7.06 0-4.22 2.62-7.07 6.5-7.07ZM46.95 27h3.26v-9.88c0-3.8 1.98-6.23 5.7-6.23h1.86V8h-1.86c-2.54 0-4.33.99-5.7 2.73V8h-3.26v19ZM61.2 27h3.26V16.35c0-3.69 1.94-5.93 5.13-5.93 2.62 0 4.17 1.9 4.17 5.09v11.47h3.27V16.36c0-3.69 1.94-5.93 5.16-5.93 2.63 0 4.18 1.9 4.18 5.09v11.47h3.27V15.33c0-4.86-2.66-7.79-7.07-7.79-2.5 0-4.82 1.3-6.38 3.46-1.1-2.16-3.38-3.46-6.23-3.46a7.11 7.11 0 0 0-5.5 2.82V8h-3.27v19ZM94 27h3.27V8h-3.26v19Zm1.64-22.65c1.3 0 2.09-.76 2.09-2.05 0-1.29-.8-2.05-2.09-2.05-1.3 0-2.09.76-2.09 2.05 0 1.3.8 2.05 2.09 2.05ZM101.83 27h3.23V16.35c0-3.54 2.32-5.93 5.74-5.93 3 0 5.05 2.05 5.05 5.09v11.47h3.26V15.33c0-4.63-3.19-7.79-7.93-7.79a8.36 8.36 0 0 0-6.12 2.97V8h-3.23v19ZM129.9 27h3.46v-2.9h-3.42c-2.05 0-3.2-1.1-3.2-3.41v-9.8h6.62V8h-6.61V2.3h-3.27v18.23c0 4.37 2.05 6.46 6.42 6.46Z"
					/>
					<g
						style={{
							opacity: monochromeLogo && !solid ? 0 : 1,
							transitionDuration: "0.3s",
						}}
					>
						<path
							d="m140 27-1-1.5 1-1.5h2.74C148.4 24 153 19.4 153 13.74V11l1.5-1 1.5 1v2.74c0 7.32-5.94 13.26-13.26 13.26H140Z"
							fill="url(#pprmint.a)"
						/>
						<path
							d="M156 8v3h-5.74C144.6 11 140 15.6 140 21.26V27h-3v-5.74C137 13.94 142.94 8 150.26 8H156Z"
							fill="url(#pprmint.b)"
						/>
					</g>
					<g
						style={{
							opacity: monochromeLogo && !solid ? 1 : 0,
							transitionDuration: "0.3s",
						}}
					>
						<path
							d="m140 27-1-1.5 1-1.5h2.74C148.4 24 153 19.4 153 13.74V11l1.5-1 1.5 1v2.74c0 7.32-5.94 13.26-13.26 13.26H140Z"
							fill="url(#pprmint.c)"
						/>
						<path
							d="M156 8v3h-5.74C144.6 11 140 15.6 140 21.26V27h-3v-5.74C137 13.94 142.94 8 150.26 8H156Z"
							fill="url(#pprmint.d)"
						/>
					</g>
					<defs>
						<linearGradient
							id="pprmint.a"
							x1="0"
							x2="1"
							y1="0"
							y2="0"
							gradientTransform="matrix(0 -13 13 0 151.75 23.86)"
							gradientUnits="userSpaceOnUse"
						>
							<stop offset="0" style={{ stopColor: "#17925f", stopOpacity: 1 }} />
							<stop offset="1" style={{ stopColor: "#1b6b47", stopOpacity: 1 }} />
						</linearGradient>
						<linearGradient
							id="pprmint.b"
							x1="0"
							x2="1"
							y1="0"
							y2="0"
							gradientTransform="matrix(0 -13 13 0 138.5 23.86)"
							gradientUnits="userSpaceOnUse"
						>
							<stop offset="0" style={{ stopColor: "#17925f", stopOpacity: 1 }} />
							<stop offset="1" style={{ stopColor: "#0b7", stopOpacity: 1 }} />
						</linearGradient>
						<linearGradient
							id="pprmint.c"
							x1="0"
							x2="1"
							y1="0"
							y2="0"
							gradientTransform="matrix(0 -13 13 0 151.75 23.86)"
							gradientUnits="userSpaceOnUse"
						>
							<stop offset="0" style={{ stopColor: "currentColor", stopOpacity: 1 }} />
							<stop offset="1" style={{ stopColor: "currentColor", stopOpacity: 0.66 }} />
						</linearGradient>
						<linearGradient
							id="pprmint.d"
							x1="0"
							x2="1"
							y1="0"
							y2="0"
							gradientTransform="matrix(0 -13 13 0 138.5 23.86)"
							gradientUnits="userSpaceOnUse"
						>
							<stop offset="0" style={{ stopColor: "currentColor", stopOpacity: 1 }} />
							<stop offset="1" style={{ stopColor: "currentColor", stopOpacity: 1 }} />
						</linearGradient>
					</defs>
				</svg>
			</Link>
			<NoSSR>
				<MediaQuery maxWidth={639}>
					<MobileNav items={Links} />
				</MediaQuery>
				<MediaQuery minWidth={640}>
					<DesktopNav items={Links} />
				</MediaQuery>
			</NoSSR>
		</nav>
	);
}
