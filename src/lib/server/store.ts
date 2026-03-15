import { demoPackingItems, demoTrips } from '$lib/data/seeds';
import { TEMPLATE_MAP } from '$lib/data/templates';
import { sortPackingItems, normalizeCategory, normalizeText } from '$lib/utils/packing';
import { buildTripSummary, sortTripSummaries } from '$lib/utils/trip';
import type { PackingItem, PackingItemInput, Trip, TripInput, TripSummary, TripTemplateKey } from '$lib/types';

interface MemoryState {
	trips: Trip[];
	packingItems: PackingItem[];
}

const clone = <Value>(value: Value) => structuredClone(value);

const createState = (): MemoryState => ({
	trips: clone(demoTrips),
	packingItems: clone(demoPackingItems)
});

let state = createState();

const createId = () => crypto.randomUUID();

const normalizeTripInput = (input: TripInput): TripInput => ({
	title: normalizeText(input.title),
	destination: normalizeText(input.destination),
	startDate: input.startDate,
	endDate: input.endDate,
	styleTag: normalizeText(input.styleTag)
});

const normalizePackingInput = (input: PackingItemInput): PackingItemInput => ({
	name: normalizeText(input.name),
	category: normalizeCategory(input.category),
	quantity: input.quantity,
	essential: input.essential,
	packed: input.packed,
	memo: normalizeText(input.memo)
});

const findTripIndex = (tripId: string) => state.trips.findIndex((trip) => trip.id === tripId);

const createTripRecord = (input: TripInput): Trip => ({
	id: createId(),
	...normalizeTripInput(input),
	createdAt: new Date().toISOString()
});

export const resetMemoryStore = () => {
	state = createState();
};

export const getTrips = () =>
	clone(state.trips).sort(
		(left, right) =>
			left.startDate.localeCompare(right.startDate) ||
			right.createdAt.localeCompare(left.createdAt)
	);

export const getTrip = (tripId: string) => clone(state.trips.find((trip) => trip.id === tripId));

export const getPackingItemsByTripId = (tripId: string) =>
	clone(state.packingItems.filter((item) => item.tripId === tripId)).sort(sortPackingItems);

export const getTripSummaries = (): TripSummary[] =>
	sortTripSummaries(
		state.trips.map((trip) => buildTripSummary(trip, getPackingItemsByTripId(trip.id)))
	);

export const createTrip = (input: TripInput) => {
	const trip = createTripRecord(input);
	state.trips = [trip, ...state.trips];
	return clone(trip);
};

export const duplicateTrip = (tripId: string) => {
	const sourceTrip = state.trips.find((trip) => trip.id === tripId);

	if (!sourceTrip) {
		return undefined;
	}

	const duplicatedTrip = createTripRecord({
		title: `${sourceTrip.title} 복사본`,
		destination: sourceTrip.destination,
		startDate: sourceTrip.startDate,
		endDate: sourceTrip.endDate,
		styleTag: sourceTrip.styleTag
	});

	const duplicatedItems = state.packingItems
		.filter((item) => item.tripId === tripId)
		.map((item) => ({
			...item,
			id: createId(),
			tripId: duplicatedTrip.id,
			packed: false
		}));

	state.trips = [duplicatedTrip, ...state.trips];
	state.packingItems = [...duplicatedItems, ...state.packingItems];

	return clone(duplicatedTrip);
};

export const addPackingItem = (tripId: string, input: PackingItemInput) => {
	if (findTripIndex(tripId) === -1) {
		return undefined;
	}

	const item: PackingItem = {
		id: createId(),
		tripId,
		...normalizePackingInput(input)
	};

	state.packingItems = [item, ...state.packingItems];
	return clone(item);
};

export const updatePackingItem = (itemId: string, input: PackingItemInput) => {
	const itemIndex = state.packingItems.findIndex((item) => item.id === itemId);

	if (itemIndex === -1) {
		return undefined;
	}

	const current = state.packingItems[itemIndex];
	const updatedItem: PackingItem = {
		...current,
		...normalizePackingInput(input)
	};

	state.packingItems = state.packingItems.map((item) => (item.id === itemId ? updatedItem : item));
	return clone(updatedItem);
};

export const togglePackingItem = (itemId: string, packed: boolean) => {
	const current = state.packingItems.find((item) => item.id === itemId);

	if (!current) {
		return undefined;
	}

	const updatedItem = { ...current, packed };
	state.packingItems = state.packingItems.map((item) => (item.id === itemId ? updatedItem : item));
	return clone(updatedItem);
};

export const deletePackingItem = (itemId: string) => {
	const initialLength = state.packingItems.length;
	state.packingItems = state.packingItems.filter((item) => item.id !== itemId);
	return initialLength !== state.packingItems.length;
};

export const loadTemplateIntoTrip = (tripId: string, templateKey: TripTemplateKey) => {
	if (findTripIndex(tripId) === -1) {
		return 0;
	}

	const template = TEMPLATE_MAP[templateKey];
	const existingKeys = new Set(
		state.packingItems
			.filter((item) => item.tripId === tripId)
			.map((item) => `${item.name.toLowerCase()}::${item.category.toLowerCase()}`)
	);

	const itemsToAppend = template.items
		.filter((item) => !existingKeys.has(`${item.name.toLowerCase()}::${item.category.toLowerCase()}`))
		.map((item) => ({
			...item,
			id: createId(),
			tripId
		}));

	state.packingItems = [...itemsToAppend, ...state.packingItems];
	return itemsToAppend.length;
};
