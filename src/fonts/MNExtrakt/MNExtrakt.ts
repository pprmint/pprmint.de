import localFont from "next/font/local";

export const MNExtrakt = localFont({
	src: [{ path: "./MNExtraktV0.008VariableVF.woff2" }],
	display: "swap",
	fallback: ["monospace"],
	variable: "--font-extrakt",
	preload: false,
});
