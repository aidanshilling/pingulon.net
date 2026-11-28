import type { LayoutLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { API_URL } from "#lib/api.ts";
import type { PhotoCollectionSummary } from "#lib/photos.ts";

export const load: LayoutLoad = async ({ fetch }) => {
	const res = await fetch(`${API_URL}/photos`);
	if (!res.ok) throw error(res.status, `HTTP ${res.status}`);
	const body = await res.json();
	const collections: PhotoCollectionSummary[] = Array.isArray(body) ? body : [];

	return { collections };
};
