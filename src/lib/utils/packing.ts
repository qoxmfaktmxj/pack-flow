import type { PackingFilters, PackingItem, TripMetrics } from '$lib/types';

const collator = new Intl.Collator('ko-KR');

export const normalizeText = (value: string) => value.trim();

export const normalizeCategory = (value: string) => normalizeText(value) || '기타';

export const sortPackingItems = (left: PackingItem, right: PackingItem) =>
	Number(left.packed) - Number(right.packed) ||
	Number(right.essential) - Number(left.essential) ||
	collator.compare(left.category, right.category) ||
	collator.compare(left.name, right.name);

export const calculateProgress = (items: Array<Pick<PackingItem, 'packed'>>) => {
	if (items.length === 0) {
		return 0;
	}

	const packedCount = items.filter((item) => item.packed).length;
	return Math.round((packedCount / items.length) * 100);
};

export const getTripMetrics = (items: PackingItem[]): TripMetrics => {
	const itemCount = items.length;
	const packedCount = items.filter((item) => item.packed).length;
	const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
	const packedQuantity = items.reduce(
		(sum, item) => sum + (item.packed ? item.quantity : 0),
		0
	);
	const essentialItems = items.filter((item) => item.essential);
	const essentialPacked = essentialItems.filter((item) => item.packed).length;

	return {
		itemCount,
		packedCount,
		remainingCount: itemCount - packedCount,
		totalQuantity,
		packedQuantity,
		remainingQuantity: totalQuantity - packedQuantity,
		essentialTotal: essentialItems.length,
		essentialPacked,
		progress: calculateProgress(items)
	};
};

export const filterPackingItems = (items: PackingItem[], filters: PackingFilters) =>
	items.filter((item) => {
		const matchesStatus =
			filters.status === 'all' ||
			(filters.status === 'packed' && item.packed) ||
			(filters.status === 'unpacked' && !item.packed);
		const matchesCategory = filters.category === 'all' || item.category === filters.category;
		const matchesEssential = !filters.essentialOnly || item.essential;

		return matchesStatus && matchesCategory && matchesEssential;
	});

export const listCategories = (items: PackingItem[]) =>
	Array.from(new Set(items.map((item) => normalizeCategory(item.category)))).sort((left, right) =>
		collator.compare(left, right)
	);

export const groupItemsByCategory = (items: PackingItem[]) => {
	const grouped = new Map<string, PackingItem[]>();

	for (const item of items) {
		const category = normalizeCategory(item.category);
		grouped.set(category, [...(grouped.get(category) ?? []), item]);
	}

	return Array.from(grouped.entries())
		.sort(([left], [right]) => collator.compare(left, right))
		.map(([category, categoryItems]) => ({
			category,
			items: [...categoryItems].sort(sortPackingItems),
			packedCount: categoryItems.filter((item) => item.packed).length,
			totalCount: categoryItems.length
		}));
};
