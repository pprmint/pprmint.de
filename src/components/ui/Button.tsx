import { ButtonHTMLAttributes } from "react";
import React from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	size?: "regular" | "large" | "full" | "grow";
	color?: "red" | "yellow" | "green" | "blue" | "violet" | "neutral";
	design?: "filled" | "semi-transparent" | "transparent" | "outlined";
	align?: "left" | "center" | "right";
}

export default function Button({
	size = "regular",
	color = "neutral",
	design = "filled",
	align = "left",
	children,
	...rest
}: React.PropsWithChildren<ButtonProps>) {
	const buttonSize =
		size === "full" ? "size-full" : size === "large" ? "h-10 w-max" : size === "grow" ? "h-8 w-full" : "h-8 w-max";
	const padding = size === "large" ? "px-4" : "px-3.5";
	const styles = rest.disabled
		? design === "filled"
			? "bg-black/5 text-black/25 dark:bg-white/5 dark:text-white/25"
			: design === "semi-transparent"
				? "bg-black/2.5 text-black/25 dark:bg-white/2.5 dark:text-white/25"
				: design === "outlined"
					? "ring-1 ring-inset ring-black/5 dark:ring-white/5 text-black/25 dark:text-white/25"
					: design === "transparent" && "text-black/25 dark:text-white/25"
		: design === "filled"
			? color === "red"
				? "bg-red text-red-950 hover:bg-red-400 active:bg-red-600"
				: color === "yellow"
					? "bg-yellow text-yellow-950 hover:bg-yellow-400 active:bg-yellow-600"
					: color === "green"
						? "bg-green text-green-950 hover:bg-green-400 active:bg-green-600"
						: color === "blue"
							? "bg-blue text-blue-950 hover:bg-blue-400 active:bg-blue-600"
							: color === "violet"
								? "bg-violet text-violet-950 hover:bg-violet-400 active:bg-violet-600"
								: color === "neutral" &&
									"bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-50 active:bg-neutral-950 dark:active:bg-neutral-100"
			: design === "semi-transparent"
				? color === "red"
					? "bg-red-50 dark:bg-red-950 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red hover:bg-red active:bg-red-200 dark:active:bg-red-800"
					: color === "yellow"
						? "bg-yellow-50 dark:bg-yellow-950 hover:bg-yellow-100 dark:hover:bg-yellow-900 text-yellow-600 dark:text-yellow hover:bg-yellow active:bg-yellow-200 dark:active:bg-yellow-800"
						: color === "green"
							? "bg-green-50 dark:bg-green-950 hover:bg-green-100 dark:hover:bg-green-900 text-green-600 dark:text-green hover:bg-green active:bg-green-200 dark:active:bg-green-800"
							: color === "blue"
								? "bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-600 dark:text-blue hover:bg-blue active:bg-blue-200 dark:active:bg-blue-800"
								: color === "violet"
									? "bg-violet-50 dark:bg-violet-950 hover:bg-violet-100 dark:hover:bg-violet-900 text-violet-600 dark:text-violet hover:bg-violet active:bg-violet-200 dark:active:bg-violet-800"
									: color === "neutral" &&
										"text-neutral-950 dark:text-white bg-neutral-50 dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 active:bg-neutral-200 dark:active:bg-neutral-700"
				: design === "outlined"
					? color === "red"
						? "ring-1 ring-inset ring-red-100 dark:ring-red-900 hover:ring-red text-red-600 dark:text-red hover:bg-red/10 active:bg-red/20"
						: color === "yellow"
							? "ring-1 ring-inset ring-yellow-100 dark:ring-yellow-900 hover:ring-yellow text-yellow-600 dark:text-yellow hover:bg-yellow/10 active:bg-yellow/20"
							: color === "green"
								? "ring-1 ring-inset ring-green-100 dark:ring-green-900 hover:ring-green text-green-600 dark:text-green hover:bg-green/10 active:bg-green/20"
								: color === "blue"
									? "ring-1 ring-inset ring-blue-100 dark:ring-blue-900 hover:ring-blue text-blue-600 dark:text-blue hover:bg-blue/10 active:bg-blue/20"
									: color === "violet"
										? "ring-1 ring-inset ring-violet-100 dark:ring-violet-900 hover:ring-violet text-violet-600 dark:text-violet hover:bg-violet/10 active:bg-violet/20"
										: color === "neutral" &&
											"ring-1 ring-inset ring-neutral-100 dark:ring-neutral-800 hover:ring-neutral-950 dark:hover:ring-white text-neutral-950 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 active:bg-neutral-200 dark:active:bg-neutral-800"
					: design === "transparent"
						? color === "red"
							? "text-red-600 dark:text-red hover:bg-red/10 active:bg-red/20"
							: color === "yellow"
								? "text-yellow-600 dark:text-yellow hover:bg-yellow/10 active:bg-yellow/20"
								: color === "green"
									? "text-green-600 dark:text-green hover:bg-green/10 active:bg-green/20"
									: color === "blue"
										? "text-blue-600 dark:text-blue hover:bg-blue/10 active:bg-blue/20"
										: color === "violet"
											? "text-violet-600 dark:text-violet hover:bg-violet/10 active:bg-violet/20"
											: color === "neutral" &&
												"text-neutral-950 dark:text-white hover:bg-neutral-950/5 dark:hover:bg-white/5 active:bg-neutral-950/20 dark:active:bg-white/20"
						: color === "red"
							? "text-red-600 dark:text-red hover:text-red-950 hover:bg-red active:bg-red-600"
							: color === "yellow"
								? "text-yellow-600 dark:text-yellow hover:text-yellow-950 hover:bg-yellow active:bg-yellow-600"
								: color === "green"
									? "text-green-600 dark:text-green hover:text-green-950 hover:bg-green active:bg-green-600"
									: color === "blue"
										? "text-blue-600 dark:text-blue hover:text-blue-950 hover:bg-blue active:bg-blue-600"
										: color === "violet"
											? "text-violet-600 dark:text-violet hover:text-violet-950 hover:bg-violet active:bg-violet-600"
											: color === "neutral" &&
												"text-neutral-950 dark:text-white hover:text-white dark:hover:text-neutral-950 hover:bg-neutral-950 dark:hover:bg-white active:bg-neutral-800 dark:active:bg-neutral-200";
	return (
		<button
			className={`group relative active:shadow-inner ${size === "regular" || size === "grow" ? "rounded-sm text-sm" : "duration-150 rounded-md"} ease-out ${padding} ${
				!rest.disabled && "hover:cursor-pointer"
			} ${
				rest.disabled && "cursor-not-allowed"
			} select-none duration-100 hover:duration-0 ${buttonSize} ${styles} overflow-hidden`}
			{...rest}
		>
			<div
				className={`flex ${size === "regular" ? "gap-3" : "gap-3.5"} items-center ${
					align === "center" ? "justify-center" : align === "right" ? "justify-end" : ""
				}`}
			>
				{children}
			</div>
		</button>
	);
}

export function TestButton() {
	return (
		<button className="group relative bg-linear-to-b from-green to-green-700 rounded-sm border border-green-800 overflow-clip">
			<div className="absolute -top-1.5 h-3 inset-x-0 bg-linear-to-t from-green via-transparent rounded-[100%]" />
			<div className="px-3 h-7.5 border-y border-t-green border-b-green-700 rounded-sm flex items-center gap-3 text-white">
				<div className="drop-shadow-xs drop-shadow-black/30 text-sm">Test Button</div>
			</div>
			<div className="absolute -bottom-2 h-4 inset-x-0 bg-green-600 rounded-[100%] blur-xs" />
		</button>
	);
}
