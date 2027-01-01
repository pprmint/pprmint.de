"use client";
import * as RCheckbox from "radix-ui/checkbox";

interface CheckboxProps extends RCheckbox.CheckboxProps {
	color?: "neutral" | "red" | "yellow" | "green" | "blue" | "violet";
	large?: boolean;
}

export default function Checkbox({ color = "neutral", large, ...rest }: CheckboxProps) {
	const colors =
		!rest.disabled && color === "red"
			? "data-[state='unchecked']:border-red-100 dark:data-[state='unchecked']:border-red-900\
				data-[state='unchecked']:hover:bg-red-100 dark:data-[state='unchecked']:hover:bg-red-900\
				text-red-950 data-[state='checked']:bg-red data-[state='checked']:hover:bg-red-400"
			: color === "yellow"
				? "data-[state='unchecked']:border-yellow-100 dark:data-[state='unchecked']:border-yellow-900\
					data-[state='unchecked']:hover:bg-yellow-100 dark:data-[state='unchecked']:hover:bg-yellow-900\
					text-yellow-950 data-[state='checked']:bg-yellow data-[state='checked']:hover:bg-yellow-400"
				: color === "green"
					? "data-[state='unchecked']:border-green-100 dark:data-[state='unchecked']:border-green-900\
						data-[state='unchecked']:hover:bg-green-100 dark:data-[state='unchecked']:hover:bg-green-900\
						text-green-950 data-[state='checked']:bg-green data-[state='checked']:hover:bg-green-400"
					: color === "blue"
						? "data-[state='unchecked']:border-blue-100 dark:data-[state='unchecked']:border-blue-900\
							data-[state='unchecked']:hover:bg-blue-100 dark:data-[state='unchecked']:hover:bg-blue-900\
							text-blue-950 data-[state='checked']:bg-blue data-[state='checked']:hover:bg-blue-400"
						: color === "violet"
							? "data-[state='unchecked']:border-violet-100 dark:data-[state='unchecked']:border-violet-900\
								data-[state='unchecked']:hover:bg-violet-100 dark:data-[state='unchecked']:hover:bg-violet-900\
								text-violet-950 data-[state='checked']:bg-violet data-[state='checked']:hover:bg-violet-400"
							: !rest.disabled
								? "data-[state='unchecked']:border-neutral-50 dark:data-[state='unchecked']:border-neutral-900\
									data-[state='unchecked']:hover:bg-neutral-50 dark:data-[state='unchecked']:hover:bg-neutral-900\
									data-[state='checked']:bg-neutral-950 dark:data-[state='checked']:bg-white data-[state='checked']:hover:bg-neutral-900 data-[state='checked']:active:bg-neutral-950 dark:data-[state='checked']:bg-white dark:data-[state='checked']:hover:bg-neutral-100 dark:data-[state='checked']:active:bg-neutral-200 text-white dark:text-neutral-900"
								: "bg-neutral-50 dark:bg-neutral-900 text-neutral-300 dark:text-neutral-700";

	return (
		<RCheckbox.Root
			className={`group ${colors} flex items-center justify-center ${
				large ? "size-8 rounded-md" : "size-5.5 rounded-sm"
			} active:opacity-75 duration-100 hover:duration-0 active:shadow-inner active:border-0 ${!rest.disabled ? "border data-[state='checked']:border-transparent" : ""}`}
			{...rest}
		>
			<RCheckbox.Indicator>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width={large ? 20 : 16}
					height={large ? 20 : 16}
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth={3}
					strokeLinejoin="miter"
					strokeLinecap="square"
					strokeDasharray={24}
					className="group-data-[state=checked]:animate-svg-check-draw-in"
				>
					<path d="M20 6 9 17l-5-5" />
				</svg>
			</RCheckbox.Indicator>
		</RCheckbox.Root>
	);
}
