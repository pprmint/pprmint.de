"use client";
import Image from "next/image";
import Button from "@/components/ui/Button";
import WarningCircle from "@/icons/WarningCircle";
import RotateCw from "@/icons/RotateCw";
import MinaOuch from "@public/assets/mina_ouch.webp";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
	return (
		<div className="flex items-center justify-center min-h-screen">
			<div className="relative w-max min-w-md md:max-w-3xl">
				<div className="flex items-center gap-4 w-full px-5 py-3 bg-red-100 dark:bg-red-900 rounded-t-xl">
					<WarningCircle className="size-7.5 fill-red" />
					<h1 className="text-2xl pb-0 mt-0.5">{error.name}</h1>
				</div>
				<div className="p-6 pt-4 bg-red-50 dark:bg-red-950 rounded-b-xl">
					<p className="text-neutral-950 dark:text-white mb-3">{error.message}</p>
					{error.digest && <div className="text-xs mt-3 mb-3">Code: {error.digest}</div>}
					<Button color="red" onClick={() => reset()}>
						<RotateCw />
						Retry
					</Button>
				</div>
				<Image src={MinaOuch} alt="" className="w-16 h-auto absolute bottom-0 right-0" />
			</div>
		</div>
	);
}
