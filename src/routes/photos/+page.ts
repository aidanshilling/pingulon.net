import type { PageLoad } from "./$types";
import { redirect } from "@sveltejs/kit";

export const load: PageLoad = async ({ parent }) => {
	const { collections } = await parent();
	if (collections.length > 0) {
		redirect(307, `/photos/${collections[0].slug}`);
	}
};
