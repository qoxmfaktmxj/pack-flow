import { redirect } from '@sveltejs/kit';

import type { Actions, PageServerLoad } from './$types';

import { duplicateTrip, getTripSummaries } from '$lib/server/store';

export const load = (() => ({
	trips: getTripSummaries()
})) satisfies PageServerLoad;

export const actions = {
	duplicate: async ({ request }) => {
		const formData = await request.formData();
		const tripId = String(formData.get('tripId') ?? '');
		const duplicated = duplicateTrip(tripId);

		if (!duplicated) {
			return {
				success: false,
				message: '복제할 여행을 찾지 못했어요.'
			};
		}

		throw redirect(303, `/trips/${duplicated.id}`);
	}
} satisfies Actions;
