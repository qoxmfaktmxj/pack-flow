import { fail, redirect } from '@sveltejs/kit';

import type { Actions, PageServerLoad } from './$types';

import { STYLE_TAG_SUGGESTIONS } from '$lib/data/templates';
import { createTrip } from '$lib/server/store';
import { validateTripFormData } from '$lib/server/validators';
import { getInputDateOffset } from '$lib/utils/date';

export const load = (() => ({
	defaultValues: {
		startDate: getInputDateOffset(14),
		endDate: getInputDateOffset(17)
	},
	styleSuggestions: STYLE_TAG_SUGGESTIONS
})) satisfies PageServerLoad;

export const actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const validation = validateTripFormData(formData);

		if (!validation.success) {
			return fail(400, {
				type: 'createTrip',
				errors: validation.errors,
				values: validation.values,
				message: '입력한 여행 정보를 다시 확인해 주세요.'
			});
		}

		const trip = createTrip(validation.data);
		throw redirect(303, `/trips/${trip.id}`);
	}
} satisfies Actions;
