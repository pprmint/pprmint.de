"use client";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useMediaQuery } from "react-responsive";
import ChevronLeft from "@/icons/ChevronLeft";
import ChevronRight from "@/icons/ChevronRight";
import { usePathname, useRouter } from "next/navigation";
import { useGalleryTransition } from "@/components/gallery/GalleryTransitionContext";
import { ReactNode } from "react";

function Button({
	active,
	disabled,
	onClick,
	children,
}: {
	active?: boolean;
	disabled?: boolean;
	onClick: () => void;
	children: ReactNode;
}) {
	return (
		<button
			className={`flex items-center justify-center size-8 text-sm ${
				active
					? "text-white dark:text-neutral-950 bg-neutral-950 dark:bg-neutral-50 pointer-events-none font-semibold"
					: "hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-900 active:bg-neutral-100 dark:active:bg-neutral-800 disabled:text-neutral-200 dark:disabled:text-neutral-800 duration-100 hover:duration-0 disabled:pointer-events-none"
			} rounded-full`}
			disabled={disabled}
			onClick={onClick}
		>
			{children}
		</button>
	);
}

function Pagination({ page, pageCount }: { page: number; pageCount: number }) {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const { replace } = useRouter();
	const { startTransition, pending } = useGalleryTransition();

	const buttonRange = useMediaQuery({ minWidth: 768 }) ? 8 : 6;
	const buttonOffset = useMediaQuery({ minWidth: 768 }) ? 4 : 3;
	const buttonStart = Math.max(1, Math.min(pageCount - buttonRange, page - (buttonRange - buttonOffset)));
	const buttonEnd = Math.min(pageCount - 1, buttonStart + buttonRange - 1);

	function handlePagination(page: number) {
		const params = new URLSearchParams(searchParams);
		if (page > 1) {
			params.set("p", page.toString());
		} else {
			params.delete("p");
		}
		startTransition(() => {
			replace(`${pathname}?${params}`, { scroll: false });
		});
	}

	return (
		<div className={`flex gap-1 justify-center ${pending && "opacity-75 pointer-events-none"}`}>
			<Button disabled={page === 1} onClick={() => handlePagination(page - 1)}>
				<ChevronLeft className={`${page !== 1 && "group-active:-translate-x-0.5"} duration-50`} />
			</Button>
			<Button active={1 === page} onClick={() => handlePagination(1)}>
				1
			</Button>
			{[...Array(pageCount)].map((_, index) => {
				if (index < buttonStart || index >= buttonEnd) return null;
				return (
					<Button key={index} active={index + 1 === page} onClick={() => handlePagination(index + 1)}>
						{index + 1}
					</Button>
				);
			})}
			{pageCount > 1 && (
				<Button active={pageCount === page} onClick={() => handlePagination(pageCount)}>
					{pageCount}
				</Button>
			)}
			<Button disabled={page === pageCount} onClick={() => handlePagination(page + 1)}>
				<ChevronRight className={`${page !== pageCount && "group-active:translate-x-0.5"} duration-50`} />
			</Button>
		</div>
	);
}

export default dynamic(() => Promise.resolve(Pagination), {
	ssr: false,
});
