import { describe, expect, it } from 'vitest';

import { calculateProgress, filterPackingItems, getTripMetrics } from '$lib/utils/packing';
import type { PackingItem } from '$lib/types';

const items: PackingItem[] = [
	{
		id: '1',
		tripId: 'trip',
		name: '여권',
		category: '서류',
		quantity: 1,
		essential: true,
		packed: true,
		memo: ''
	},
	{
		id: '2',
		tripId: 'trip',
		name: '니트',
		category: '의류',
		quantity: 2,
		essential: false,
		packed: false,
		memo: ''
	},
	{
		id: '3',
		tripId: 'trip',
		name: '충전기',
		category: '전자기기',
		quantity: 1,
		essential: true,
		packed: false,
		memo: ''
	}
];

describe('packing utilities', () => {
	it('calculates progress and aggregate metrics by checklist entry', () => {
		expect(calculateProgress(items)).toBe(33);
		expect(getTripMetrics(items)).toMatchObject({
			itemCount: 3,
			packedCount: 1,
			remainingCount: 2,
			totalQuantity: 4,
			packedQuantity: 1,
			essentialTotal: 2,
			essentialPacked: 1,
			progress: 33
		});
	});

	it('filters by packed state, category, and essential flag together', () => {
		const filtered = filterPackingItems(items, {
			status: 'unpacked',
			category: '전자기기',
			essentialOnly: true
		});

		expect(filtered).toHaveLength(1);
		expect(filtered[0]?.name).toBe('충전기');
	});
});
