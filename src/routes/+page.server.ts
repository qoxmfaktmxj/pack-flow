import type { PageServerLoad } from './$types';

import { getTripSummaries } from '$lib/server/store';

export const load = (() => {
	const trips = getTripSummaries();
	const totalItems = trips.reduce((sum, trip) => sum + trip.itemCount, 0);
	const totalPacked = trips.reduce((sum, trip) => sum + trip.packedCount, 0);
	const averageProgress =
		trips.length > 0
			? Math.round(trips.reduce((sum, trip) => sum + trip.progress, 0) / trips.length)
			: 0;

	return {
		featuredTrips: trips.slice(0, 3),
		stats: {
			tripCount: trips.length,
			totalItems,
			totalPacked,
			averageProgress
		}
	};
}) satisfies PageServerLoad;
