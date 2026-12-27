"use client";
import { useTranslations } from "next-intl";
import { NavItem } from "./Links";
import * as Dialog from "radix-ui/dialog";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence } from "motion/react";

function MenuIcon({
	close = false,
	size,
	xPadding,
	yPadding,
	strokeWidth,
}: {
	close?: boolean;
	size: number;
	xPadding: number;
	yPadding: number;
	strokeWidth: number;
}) {
	return (
		<svg
			width={size}
			height={size}
			xmlns="http://www.w3.org/2000/svg"
			strokeWidth={strokeWidth}
			className="stroke-current fill-none"
			strokeLinecap="butt"
		>
			<path
				d={
					close
						? `M${yPadding},${yPadding} ${size / 2},${size / 2} ${size - yPadding},${yPadding}`
						: `M${xPadding},${yPadding + (size % 2 ? 0.5 : 0)} ${size / 2},${
								yPadding + (size % 2 ? 0.5 : 0)
							} ${size - xPadding},${yPadding + (size % 2 ? 0.5 : 0)}`
				}
				className="duration-300 ease-out-quint"
			/>
			<path
				d={
					close
						? `M${size / 2},${size / 2} ${size / 2},${size / 2}`
						: `M${xPadding},${size / 2} ${size - xPadding},${size / 2}`
				}
				className="duration-300 ease-out-quint"
			/>
			<path
				d={
					close
						? `M${yPadding},${size - yPadding} ${size / 2},${size / 2} ${size - yPadding},${size - yPadding}`
						: `M${xPadding},${size - yPadding - (size % 2 ? 0.5 : 0)} ${size / 2},${
								size - yPadding - (size % 2 ? 0.5 : 0)
							} ${size - xPadding},${size - yPadding - (size % 2 ? 0.5 : 0)}`
				}
				className="duration-300 ease-out-quint"
			/>
		</svg>
	);
}

export default function MobileNav({ items }: { items: NavItem[] }) {
	const t = useTranslations();
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger className="p-3 rounded-full hover:bg-black/10 dark:hover:bg-white/10">
				<MenuIcon size={18} xPadding={1} yPadding={3} strokeWidth={2} />
			</Dialog.Trigger>
			<AnimatePresence>
				{open && (
					<Dialog.Portal forceMount>
						<Dialog.Overlay>
							<m.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{
									duration: 0.2
								}}
								className="bg-neutral-950/50 dark:bg-neutral-950/90 fixed inset-0 z-100"
							/>
						</Dialog.Overlay>
						<Dialog.Content asChild>
							<m.div
								drag="x"
								dragConstraints={{ left: 0, right: 0 }}
								dragElastic={{ left: 0, right: 1 }}
								onDragEnd={(_, info) => {
									if (info.offset.x > 80 || info.velocity.x > 800) setOpen(false);
								}}
								initial={{ x: "100%" }}
								animate={{ x: "0%" }}
								exit={{ x: "100%" }}
								transition={{
									type: "spring",
									bounce: 0,
									duration: 0.3,
								}}
								className="flex flex-col fixed z-100 right-0 inset-y-0 w-9/10 max-w-84 bg-white dark:bg-neutral-950 border-l border-neutral-50 dark:border-neutral-900 overflow-y-auto pt-5"
							>
								<Dialog.Title className="sr-only">{t("NAVIGATION.title")}</Dialog.Title>
								<Dialog.Description className="sr-only">{t("NAVIGATION.description")}</Dialog.Description>

								{items.map((item, _) => (
									<div key={item.name} className="mb-6">
										<div className="flex w-full gap-3 px-5">
											<p className="text-sm font-medium">{t(item.name)}</p>
											<div className="h-px mt-3.5 w-full bg-neutral-50 dark:bg-neutral-900" />
										</div>
										<ul className="px-2">
											{item.links.map((link, _) => (
												<li key={link.href} className="mt-0.5">
													<Link
														onClick={() => setOpen(false)}
														href={link.href}
														className={`block px-3 py-2 ${
															pathname === link.href
																? " bg-neutral-50 dark:bg-neutral-900 cursor-default"
																: "hover:bg-neutral-50 dark:hover:bg-neutral-900 active:bg-black/10 dark:active:bg-white/10 duration-75"
														} duration-75 hover:duration-0 rounded-sm`}
													>
														<div className="text-neutral-950 dark:text-white leading-tight">{t(link.strings.name)}</div>
														{link.strings.description && (
															<div className="text-xs opacity-75 text-neutral-950 dark:text-white">
																{t(link.strings.description)}
															</div>
														)}
													</Link>
												</li>
											))}
										</ul>
									</div>
								))}
							</m.div>
						</Dialog.Content>
					</Dialog.Portal>
				)}
			</AnimatePresence>
		</Dialog.Root>
	);
}
