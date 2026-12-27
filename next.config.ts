const { withPayload } = require("@payloadcms/next/withPayload");
/** @type {import("next").NextConfig} */
const createNextIntlPlugin = require("next-intl/plugin");
const withNextIntl = createNextIntlPlugin();

const NEXT_PUBLIC_SERVER_URL = process.env.COOLIFY_FQDN
	? `https://${process.env.COOLIFY_FQDN}`
	: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";

const securityHeaders = [
	{
		key: "Strict-Transport-Security",
		value: "max-age=63072000; includeSubDomains; preload",
	},
	{
		key: "X-DNS-Prefetch-Control",
		value: "on",
	},
	{
		key: "X-Frame-Options",
		value: "DENY",
	},
	{
		key: "X-XSS-Protection",
		value: "1; mode=block",
	},
	{
		key: "X-Content-Type-Options",
		value: "nosniff",
	},
];

module.exports = withPayload(
	withNextIntl({
		reactStrictMode: false,
		experimental: {
			useTypeScriptCli: true,
		},
		allowedDevOrigins: [process.env.DEV_LAN_IP],
		images: {
			qualities: [75, 90, 100],
			remotePatterns: [
				{
					hostname: "*.pprmint.de",
					protocol: "https",
				},
				{
					hostname: "pprmint.de",
					protocol: "https",
				},
				...[NEXT_PUBLIC_SERVER_URL /* 'https://example.com' */].map((item) => {
					const url = new URL(item);
					return {
						hostname: url.hostname,
						protocol: url.protocol.replace(":", ""),
					};
				}),
			],
			localPatterns: [
				{
					pathname: "/api/**",
				},
			],
		},
		async redirects() {
			return [
				// Locale redirects.
				{
					source: "/en/:slug*",
					destination: "/:slug*",
					permanent: true,
				},
				{
					source: "/de/:slug*",
					destination: "/:slug*",
					permanent: true,
				},
				// Indecisiveness.
				{
					source: "/works",
					destination: "/graphics",
					permanent: false,
				},
				{
					source: "/gallery",
					destination: "/graphics",
					permanent: false,
				},
				{
					source: "/works/gallery",
					destination: "/graphics",
					permanent: false,
				},
				{
					source: "/works/graphics",
					destination: "/graphics",
					permanent: false,
				},
				{
					source: "/works/photos",
					destination: "/photos",
					permanent: false,
				},
				// Miscellaneous projects.
				{
					source: "/project/:slug*",
					destination: "/projects/:slug*",
					permanent: false,
				},
				{
					source: "/mintcraft",
					destination: "https://modrinth.com/resourcepack/mintcraft",
					permanent: false,
				},
				{
					source: "/appicons",
					destination: "/projects/appicons",
					permanent: false,
				},
				{
					source: "/ytdlp",
					destination: "https://github.com/pprmint/yt-dlp-GUI",
					permanent: false,
				},
				{
					source: "/ytdlg",
					destination: "https://github.com/pprmint/yt-dlp-GUI",
					permanent: false,
				},
				{
					source: "/yt-dlp-gui",
					destination: "https://github.com/pprmint/yt-dlp-GUI",
					permanent: false,
				},
				{
					source: "/icons",
					destination: "/projects/icons",
					permanent: false,
				},
				{
					source: "/pomifuri",
					destination: "https://pomi.moe",
					permanent: false,
				},
				{
					source: "/projects/pomifuri",
					destination: "https://pomi.moe",
					permanent: false,
				},
				{
					source: "/autsellia",
					destination: "https://autsellia.com",
					permanent: false,
				},
				{
					source: "/projects/autsellia",
					destination: "https://autsellia.com",
					permanent: false,
				},
				{
					source: "/tentative",
					destination: "https://tentative.name",
					permanent: false,
				},
				{
					source: "/projects/tentative",
					destination: "https://tentative.name",
					permanent: false,
				},
				// Fonts...
				// Varia.
				{
					source: "/varia",
					destination: "/fonts/varia",
					permanent: false,
				},
				{
					source: "/projects/varia",
					destination: "/fonts/varia",
					permanent: false,
				},
				{
					source: "/minasans",
					destination: "/fonts/varia",
					permanent: false,
				},
				{
					source: "/projects/minasans",
					destination: "/fonts/varia",
					permanent: false,
				},
				// MintSans.
				{
					source: "/mintsans",
					destination: "/fonts/mintsans",
					permanent: false,
				},
				{
					source: "/projects/mintsans",
					destination: "/fonts/mintsans",
					permanent: false,
				},
				// MintBit.
				{
					source: "/mintbit",
					destination: "/fonts/mintbit",
					permanent: false,
				},
				{
					source: "/projects/mintbit",
					destination: "/fonts/mintbit",
					permanent: false,
				},
				// MintTriangles.
				{
					source: "/minttriangles",
					destination: "/fonts/minttriangles",
					permanent: false,
				},
				{
					source: "/projects/minttriangles",
					destination: "/fonts/minttriangles",
					permanent: false,
				},
				{
					source: "/triangles",
					destination: "/fonts/minttriangles",
					permanent: false,
				},
				{
					source: "/727",
					destination: "/fonts/minttriangles",
					permanent: false,
				},
			];
		},
		async headers() {
			return [
				{
					source: "/:path*",
					headers: securityHeaders,
				},
			];
		},
	}),
);
