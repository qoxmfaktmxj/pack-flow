export type TripTemplateKey = 'beach' | 'business' | 'winter';
export type PackingFilterStatus = 'all' | 'packed' | 'unpacked';

export interface Trip {
	id: string;
	title: string;
	destination: string;
	startDate: string;
	endDate: string;
	styleTag: string;
	createdAt: string;
}

export interface PackingItem {
	id: string;
	tripId: string;
	name: string;
	category: string;
	quantity: number;
	essential: boolean;
	packed: boolean;
	memo: string;
}

export interface TripInput {
	title: string;
	destination: string;
	startDate: string;
	endDate: string;
	styleTag: string;
}

export interface PackingItemInput {
	name: string;
	category: string;
	quantity: number;
	essential: boolean;
	packed: boolean;
	memo: string;
}

export interface PackingFilters {
	status: PackingFilterStatus;
	category: string;
	essentialOnly: boolean;
}

export interface TripMetrics {
	itemCount: number;
	packedCount: number;
	remainingCount: number;
	totalQuantity: number;
	packedQuantity: number;
	remainingQuantity: number;
	essentialTotal: number;
	essentialPacked: number;
	progress: number;
}

export interface TripSummary extends TripMetrics {
	trip: Trip;
	categoryCount: number;
	durationDays: number;
}

export interface TemplateDefinition {
	key: TripTemplateKey;
	label: string;
	description: string;
	styleTag: string;
	items: Array<Omit<PackingItem, 'id' | 'tripId'>>;
}
