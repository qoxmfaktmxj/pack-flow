import { getDurationDays } from '$lib/utils/date';
import { getTripMetrics, listCategories } from '$lib/utils/packing';
import type { PackingItem, Trip, TripSummary } from '$lib/types';

const byDate = (left: TripSummary, right: TripSummary) =>
	left.trip.startDate.localeCompare(right.trip.startDate) ||
	right.trip.createdAt.localeCompare(left.trip.createdAt);

export const buildTripSummary = (trip: Trip, items: PackingItem[]): TripSummary => ({
	trip,
	...getTripMetrics(items),
	categoryCount: listCategories(items).length,
	durationDays: getDurationDays(trip.startDate, trip.endDate)
});

export const sortTripSummaries = (summaries: TripSummary[]) => [...summaries].sort(byDate);
