import Check from "@/icons/Check";
import ChevronDown from "@/icons/ChevronDown";
import ChevronUp from "@/icons/ChevronUp";
import X from "@/icons/X";
import * as RadixSelect from "radix-ui/select";

interface SelectProps {
	label: string;
	selected?: { label: string; value: string };
	icon?: React.ReactNode | string;
	onValueChange: (value: string) => void;
	options: {
		label: string;
		value: string;
		icon?: string;
	}[];
	showClearButton?: boolean;
	onClear?: () => void;
}

export default function Select({
	label,
	icon,
	selected,
	onValueChange,
	options,
	showClearButton,
	onClear,
}: SelectProps) {
	return (
		<RadixSelect.Root value={selected?.value} onValueChange={onValueChange}>
			<RadixSelect.Trigger
				className={`group flex items-center text-sm gap-3 pl-2.5 pr-2 h-8 w-full border border-neutral-50 dark:border-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white duration-75 hover:duration-0 transition-colors ${showClearButton ? "rounded-l-sm border-r-0" : "rounded-sm"}`}
				aria-label={label}
			>
				{icon && (
					<RadixSelect.Icon className="size-3.75">
						{typeof icon === "string" ? (
							<div
								dangerouslySetInnerHTML={{
									__html: icon,
								}}
							/>
						) : (
							icon
						)}
					</RadixSelect.Icon>
				)}
				<RadixSelect.Value aria-label={selected?.label}>{selected ? selected.label : label}</RadixSelect.Value>
				{!showClearButton && (
					<RadixSelect.Icon className="ml-auto">
						<ChevronDown />
					</RadixSelect.Icon>
				)}
			</RadixSelect.Trigger>
			{showClearButton && (
				<button
					onClick={onClear}
					className="h-8 px-2.25 bg-neutral-50 dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-950 dark:hover:text-white active:bg-neutral-200 dark:active:bg-neutral-900 active:shadow-inner hover:duration-0 duration-75 rounded-r-sm"
				>
					<X />
				</button>
			)}
			<RadixSelect.Portal>
				<RadixSelect.Content className="z-99999 bg-white dark:bg-neutral-950 ring-1 ring-neutral-50 dark:ring-neutral-900 shadow-xl shadow-neutral-950/10 dark:shadow-neutral-950/25 data-[state=open]:animate-fade-in rounded-sm w-[calc(var(--radix-select-trigger-width)+16px)]">
					<RadixSelect.ScrollUpButton className="absolute z-9999 top-0 left-0 right-0 flex justify-center bg-linear-to-b from-white/50 dark:from-neutral-950/50 text-neutral-950 dark:text-white rounded-t-sm">
						<ChevronUp />
					</RadixSelect.ScrollUpButton>
					<RadixSelect.Viewport className="p-1">
						<RadixSelect.Group>
							{options.map((option) => (
								<RadixSelect.Item
									key={option.value}
									value={option.value}
									className="group relative flex items-center gap-3 px-1.75 h-6 text-sm leading-none select-none outline-none focus:outline-none data-disabled:text-black/25 dark:data-disabled:text-white/25 data-disabled:pointer-events-none data-highlighted:text-neutral-950 dark:data-highlighted:text-white data-[state=checked]:text-neutral-950 dark:data-[state=checked]:text-white data-highlighted:bg-black/10 dark:data-highlighted:bg-white/10 active:opacity-75 duration-75 data-highlighted:duration-0 cursor-pointer focus-visible:outline-hidden rounded-xs"
								>
									{option.icon && (
										<RadixSelect.Icon className="size-3.75">
											{typeof option.icon === "string" ? (
												<div
													dangerouslySetInnerHTML={{
														__html: option.icon,
													}}
												/>
											) : (
												option.icon
											)}
										</RadixSelect.Icon>
									)}
									<RadixSelect.ItemText className="grow">{option.label}</RadixSelect.ItemText>
									<RadixSelect.ItemIndicator className="ml-auto">
										<Check />
									</RadixSelect.ItemIndicator>
								</RadixSelect.Item>
							))}
						</RadixSelect.Group>
					</RadixSelect.Viewport>
					<RadixSelect.ScrollDownButton className="absolute z-9999 bottom-0 left-0 right-0 flex justify-center bg-linear-to-t from-white/50 dark:from-neutral-950/50 text-neutral-950 dark:text-white rounded-b-sm">
						<ChevronDown />
					</RadixSelect.ScrollDownButton>
				</RadixSelect.Content>
			</RadixSelect.Portal>
		</RadixSelect.Root>
	);
}
