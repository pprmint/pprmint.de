export interface NavItem {
	name: string;
	links: NavLink[];
}

export interface NavLink {
	href: string;
	strings: {
		name: string;
		description?: string;
	};
}

export const Links: NavItem[] = [
	{
		name: "NAVIGATION.Path.General.title",
		links: [
			{
				href: "/",
				strings: {
					name: "NAVIGATION.Path.General.Home.title",
					description: "NAVIGATION.Path.General.Home.description",
				},
			},
			{
				href: "/mina",
				strings: {
					name: "NAVIGATION.Path.General.Mina.title",
					description: "NAVIGATION.Path.General.Mina.description",
				},
			},
			{
				href: "/articles",
				strings: {
					name: "NAVIGATION.Path.General.Articles.title",
					description: "NAVIGATION.Path.General.Articles.description",
				},
			},
			{
				href: "/contact",
				strings: {
					name: "NAVIGATION.Path.General.Contact.title",
					description: "NAVIGATION.Path.General.Contact.description",
				},
			},
		],
	},
	{
		name: "NAVIGATION.Path.Works.title",
		links: [
			{
				href: "/fonts",
				strings: {
					name: "NAVIGATION.Path.Works.Fonts.title",
					description: "NAVIGATION.Path.Works.Fonts.description",
				},
			},
			{
				href: "/photos",
				strings: {
					name: "NAVIGATION.Path.Works.Photos.title",
					description: "NAVIGATION.Path.Works.Photos.description",
				},
			},
			{
				href: "/graphics",
				strings: {
					name: "NAVIGATION.Path.Works.Graphics.title",
					description: "NAVIGATION.Path.Works.Graphics.description",
				},
			},
			{
				href: "/websites",
				strings: {
					name: "NAVIGATION.Path.Works.Websites.title",
					description: "NAVIGATION.Path.Works.Websites.description",
				},
			},
			{
				href: "/projects/icons",
				strings: {
					name: "NAVIGATION.Path.Works.Icons.title",
					description: "NAVIGATION.Path.Works.Icons.description",
				},
			},
			{
				href: "/projects/appicons",
				strings: {
					name: "NAVIGATION.Path.Works.AppIcons.title",
					description: "NAVIGATION.Path.Works.AppIcons.description",
				},
			},
		],
	},
	{
		name: "NAVIGATION.Path.Other.title",
		links: [
			{
				href: "/privacy",
				strings: {
					name: "NAVIGATION.Path.Other.Privacy.title",
					description: "NAVIGATION.Path.Other.Privacy.description",
				},
			},
			{
				href: "/terms",
				strings: {
					name: "NAVIGATION.Path.Other.Terms.title",
					description: "NAVIGATION.Path.Other.Terms.description",
				},
			},
		],
	},
];
