"use client";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "next/navigation";
import Checkbox from "@/components/ui/Checkbox";
import Select from "@/components/ui/Select";
import { useTranslations } from "next-intl";
import type { Artist, Outfit } from "@/payload-types";

import { PaginatedDocs } from "payload";
import { useGalleryTransition } from "../../../../components/gallery/GalleryTransitionContext";

function Filters(props: {
	refs?: string;
	artist?: string;
	artists: PaginatedDocs<Artist>;
	outfit?: string;
	outfits: PaginatedDocs<Outfit>;
}) {
	const t = useTranslations("MINA");
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const { replace } = useRouter();
	const { startTransition, pending } = useGalleryTransition();

	// How referencing.
	const refs = props.refs === "show";
	function handleRefs() {
		const params = new URLSearchParams(searchParams);
		if (refs) {
			params.delete("refs");
		} else {
			params.delete("p"); // Otherwise you may end up on a page with no results.
			params.set("refs", "show");
		}
		startTransition(() => {
			replace(`${pathname}?${params.toString()}`, { scroll: false });
		});
	}

	// Dropdown for artist filter.
	function handleSelectArtist(artist: string) {
		const params = new URLSearchParams(searchParams);
		params.set("artist", artist);
		params.delete("p"); // Otherwise you may end up on a page with no results.
		startTransition(() => {
			replace(`${pathname}?${params.toString()}`, { scroll: false });
		});
	}
	function handleClearArtist() {
		const params = new URLSearchParams(searchParams);
		params.delete("artist");
		startTransition(() => {
			replace(`${pathname}?${params.toString()}`, { scroll: false });
		});
	}
	const artistFilterActive = Boolean(props.artist && props.artists.docs.some((a) => a.slug === props.artist));

	// Dropdown for outfit filter.
	function handleSelectOutfit(outfit: string) {
		const params = new URLSearchParams(searchParams);
		params.set("outfit", outfit);
		params.delete("p"); // Otherwise you may end up on a page with no results.
		startTransition(() => {
			replace(`${pathname}?${params.toString()}`, { scroll: false });
		});
	}
	function handleClearOutfit() {
		const params = new URLSearchParams(searchParams);
		params.delete("outfit");
		startTransition(() => {
			replace(`${pathname}?${params.toString()}`, { scroll: false });
		});
	}
	const outfitFilterActive = Boolean(props.outfit && props.outfits.docs.some((a) => a.slug === props.outfit));

	return (
		<>

				<div className="flex w-full xl:w-64 border-b lg:border-b-0 sm:border-r border-black/5 dark:border-white/5">
					<Select
						label={t("Content.Artworks.Filters.artist")}
						selected={{
							value: String(props.artists.docs.find((i) => i.slug === props.artist)?.slug),
							label:
								props.artists.docs.find((i) => i.slug === props.artist)?.name ?? t("Content.Artworks.Filters.artist"),
						}}
						onValueChange={handleSelectArtist}
						showClearButton={artistFilterActive}
						onClear={handleClearArtist}
						options={props.artists.docs.map((artist) => ({ value: artist.slug, label: artist.name }))}
					/>
				</div>
				<div className="flex w-full xl:w-64 border-b lg:border-b-0 lg:border-r border-black/5 dark:border-white/5">
					<Select
						label={t("Content.Artworks.Filters.outfit")}
						selected={{
							value: String(props.outfits.docs.find((i) => i.slug === props.outfit)?.slug),
							label:
								props.outfits.docs.find((i) => i.slug === props.outfit)?.name ?? t("Content.Artworks.Filters.outfit"),
						}}
						onValueChange={handleSelectOutfit}
						showClearButton={outfitFilterActive}
						onClear={handleClearOutfit}
						options={props.outfits.docs.map((outfit) => ({ value: outfit.slug, label: outfit.name }))}
					/>
				</div>
				<div className="flex items-center gap-2 h-9 pl-2 pr-3 w-full xl:w-max border-b sm:border-b-0 border-black/5 dark:border-white/5">
					<Checkbox border id="refs" checked={refs} onCheckedChange={handleRefs} />
					<label htmlFor="refs">{t("Content.Artworks.Filters.reference")}</label>
				</div>
			
		</>
	);
}

export default dynamic(() => Promise.resolve(Filters), {
	ssr: false,
});
