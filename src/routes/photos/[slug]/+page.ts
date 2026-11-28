import type { PageLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { API_URL } from "#lib/api.ts";
import type { PhotoCollection } from "#lib/photos.ts";

export const load: PageLoad = async ({ fetch, params }) => {
	const res = await fetch(`${API_URL}/photos/${encodeURIComponent(params.slug)}`);
	if (!res.ok) throw error(res.status, `HTTP ${res.status}`);
	const collection: PhotoCollection = await res.json();

	return { collection };
};
