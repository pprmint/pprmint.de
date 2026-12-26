"use client";
import { useTranslations } from "next-intl";
import { NavItem } from "./Links";
import * as Dialog from "radix-ui/dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

function MenuIcon({
	close,
	size,
	xPadding,
	yPadding,
	strokeWidth,
}: {
	close: boolean;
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
				className="duration-400 ease-out-quint"
			/>
			<path
				d={
					close
						? `M${size / 2},${size / 2} ${size / 2},${size / 2}`
						: `M${xPadding},${size / 2} ${size - xPadding},${size / 2}`
				}
				className="duration-400 ease-out-quint"
			/>
			<path
				d={
					close
						? `M${yPadding},${size - yPadding} ${size / 2},${size / 2} ${size - yPadding},${size - yPadding}`
						: `M${xPadding},${size - yPadding - (size % 2 ? 0.5 : 0)} ${size / 2},${
								size - yPadding - (size % 2 ? 0.5 : 0)
							} ${size - xPadding},${size - yPadding - (size % 2 ? 0.5 : 0)}`
				}
				className="duration-400 ease-out-quint"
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
				<MenuIcon close={open} size={18} xPadding={1} yPadding={3} strokeWidth={2} />
			</Dialog.Trigger>
      
		</Dialog.Root>
	);
}
