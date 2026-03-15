import { TEMPLATE_MAP } from '$lib/data/templates';
import type { PackingItem, Trip } from '$lib/types';

const createSeedItems = (
	tripId: string,
	templateKey: keyof typeof TEMPLATE_MAP,
	packedNames: string[],
	extraItems: Array<Omit<PackingItem, 'id' | 'tripId'>>
) => {
	const templateItems = TEMPLATE_MAP[templateKey].items.map((item, index) => ({
		...item,
		id: `${tripId}-template-${index + 1}`,
		tripId,
		packed: packedNames.includes(item.name)
	}));

	const customItems = extraItems.map((item, index) => ({
		...item,
		id: `${tripId}-extra-${index + 1}`,
		tripId
	}));

	return [...templateItems, ...customItems];
};

export const demoTrips: Trip[] = [
	{
		id: 'trip-jeju',
		title: '제주 주말 리셋',
		destination: '제주 애월',
		startDate: '2026-05-08',
		endDate: '2026-05-10',
		styleTag: '해변 휴식',
		createdAt: '2026-03-10T08:30:00.000Z'
	},
	{
		id: 'trip-tokyo',
		title: '도쿄 파트너 미팅',
		destination: '도쿄 마루노우치',
		startDate: '2026-04-02',
		endDate: '2026-04-05',
		styleTag: '출장 모드',
		createdAt: '2026-03-11T03:10:00.000Z'
	},
	{
		id: 'trip-sapporo',
		title: '삿포로 눈 산책',
		destination: '삿포로',
		startDate: '2026-12-18',
		endDate: '2026-12-22',
		styleTag: '겨울 체류',
		createdAt: '2026-03-12T02:20:00.000Z'
	}
];

export const demoPackingItems: PackingItem[] = [
	...createSeedItems('trip-jeju', 'beach', ['수영복', '선크림'], [
		{ name: '필름 카메라', category: '전자기기', quantity: 1, essential: false, packed: true, memo: '노을 촬영용' }
	]),
	...createSeedItems('trip-tokyo', 'business', ['노트북', '노트북 충전기', '회의 자료'], [
		{ name: '여권', category: '서류', quantity: 1, essential: true, packed: false, memo: '지갑 앞포켓' }
	]),
	...createSeedItems('trip-sapporo', 'winter', ['롱패딩'], [
		{ name: '보온병', category: '잡화', quantity: 1, essential: false, packed: false, memo: '' }
	])
];
