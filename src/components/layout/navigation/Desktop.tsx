"use client";
import { useTranslations } from "next-intl";
import { NavItem } from "./Links";
import * as NavigationMenu from "radix-ui/navigation-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DesktopNav({ items }: { items: NavItem[] }) {
	const t = useTranslations();
	const pathname = usePathname();
	return (
		<NavigationMenu.Root className="relative" delayDuration={0}>
			<NavigationMenu.List className="flex">
				{items.map((item, _) => (
					<NavigationMenu.Item key={item.name}>
						<NavigationMenu.Trigger className="group flex px-4 h-16 gap-2 items-center">
							{t(item.name)}
							<svg
								width="12"
								height="8"
								xmlns="http://www.w3.org/2000/svg"
								strokeWidth="2"
								fill="none"
								stroke="currentColor"
								strokeLinecap="butt"
							>
								<path
									d="M1,1 6,6 11,1"
									className="duration-400 ease-out-expo group-data-[state=open]:[d:path('M1,7_6,2_11,7')] origin-center"
								/>
							</svg>
						</NavigationMenu.Trigger>
						<NavigationMenu.Content className="absolute top-0 left-0 grid grid-cols-2 gap-0.5 w-lg p-1 data-[motion=from-end]:animate-tooltip-enter-right data-[motion=from-start]:animate-tooltip-enter-left data-[motion=to-end]:animate-tooltip-exit-right data-[motion=to-start]:animate-tooltip-exit-left">
							{item.links.map((link, _) => (
								<NavigationMenu.Link asChild key={link.href}>
									<Link
										href={link.href}
										className={`${
											pathname === link.href
												? " bg-neutral-50 dark:bg-neutral-900 cursor-default"
												: "hover:bg-neutral-50 dark:hover:bg-neutral-900 active:bg-black/10 dark:active:bg-white/10 duration-75"
										} px-3 py-2 w-full duration-75 hover:duration-0 rounded-sm`}
									>
										<div className="leading-4.5 text-neutral-950 dark:text-white">{t(link.strings.name)}</div>
										{link.strings.description && (
											<div className="text-xs opacity-75 text-balance text-neutral-950 dark:text-white">
												{t(link.strings.description)}
											</div>
										)}
									</Link>
								</NavigationMenu.Link>
							))}
						</NavigationMenu.Content>
					</NavigationMenu.Item>
				))}
				<NavigationMenu.Indicator className="top-4 h-8 w-full bg-current/7 transition-[width,transform_300ms_var(--ease-out-expo)] data-[state=hidden]:animate-fade-out data-[state=visible]:animate-fade-in rounded-full pointer-events-none" />
			</NavigationMenu.List>
			<NavigationMenu.Viewport className="absolute top-15.75 right-0 h-(--radix-navigation-menu-viewport-height) origin-top overflow-hidden rounded-md bg-white dark:bg-neutral-950 box-content border border-neutral-50 dark:border-neutral-900 transition-[width,height] duration-300 ease-out-expo data-[state=closed]:animate-scale-down data-[state=open]:animate-scale-up w-[var(--radix-navigation-menu-viewport-width)] shadow-xl shadow-neutral-950/10 dark:shadow-neutral-950/25" />
		</NavigationMenu.Root>
	);
}
