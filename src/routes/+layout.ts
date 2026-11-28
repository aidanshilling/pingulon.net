import type { LayoutLoad } from './$types';
import { error } from '@sveltejs/kit';
import { API_URL } from '#lib/api.ts';

export type Story = {
	id: string;
	name: string;
	date: string;
	tags: string[];
}

export const load: LayoutLoad = async ({ fetch, params }) => {
	const res = await fetch(`${API_URL}/stories`);
	if (!res.ok) throw error(res.status, `HTTP ${res.status}`);
	const stories: Story[] = await res.json()

	return { stories };
};
