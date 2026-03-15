import { error, fail, redirect } from '@sveltejs/kit';

import type { Actions, PageServerLoad } from './$types';

import { CATEGORY_SUGGESTIONS, TEMPLATE_DEFINITIONS, TEMPLATE_MAP } from '$lib/data/templates';
import {
	addPackingItem,
	deletePackingItem,
	duplicateTrip,
	getPackingItemsByTripId,
	getTrip,
	loadTemplateIntoTrip,
	togglePackingItem,
	updatePackingItem
} from '$lib/server/store';
import { validatePackingItemFormData } from '$lib/server/validators';
import { filterPackingItems, listCategories } from '$lib/utils/packing';

const assertTrip = (tripId: string) => {
	const trip = getTrip(tripId);

	if (!trip) {
		throw error(404, '여행을 찾을 수 없습니다.');
	}

	return trip;
};

export const load = (({ params, url }) => {
	const trip = assertTrip(params.id);
	const items = getPackingItemsByTripId(params.id);
	const categories = Array.from(new Set([...CATEGORY_SUGGESTIONS, ...listCategories(items)]));
	const status = ['all', 'packed', 'unpacked'].includes(url.searchParams.get('status') ?? '')
		? (url.searchParams.get('status') as 'all' | 'packed' | 'unpacked')
		: 'all';
	const category =
		url.searchParams.get('category') && categories.includes(String(url.searchParams.get('category')))
			? String(url.searchParams.get('category'))
			: 'all';
	const essentialOnly = url.searchParams.get('essentialOnly') === '1';
	const filteredItems = filterPackingItems(items, {
		status,
		category,
		essentialOnly
	});

	return {
		trip,
		items,
		filteredItems,
		categories,
		filters: {
			status,
			category,
			essentialOnly
		},
		templates: TEMPLATE_DEFINITIONS.map((template) => ({
			key: template.key,
			label: template.label,
			description: template.description,
			styleTag: template.styleTag,
			itemCount: template.items.length
		}))
	};
}) satisfies PageServerLoad;

export const actions = {
	addItem: async ({ request, params }) => {
		assertTrip(params.id);
		const formData = await request.formData();
		const validation = validatePackingItemFormData(formData);

		if (!validation.success) {
			return fail(400, {
				type: 'addItem',
				errors: validation.errors,
				values: validation.values,
				success: false,
				message: '새 아이템 정보를 다시 확인해 주세요.'
			});
		}

		addPackingItem(params.id, validation.data);
		return {
			type: 'addItem',
			success: true,
			message: '새 아이템을 여정에 추가했어요.'
		};
	},

	updateItem: async ({ request, params }) => {
		assertTrip(params.id);
		const formData = await request.formData();
		const itemId = String(formData.get('itemId') ?? '');
		const validation = validatePackingItemFormData(formData);

		if (!validation.success) {
			return fail(400, {
				type: 'updateItem',
				errors: validation.errors,
				values: validation.values,
				itemId,
				success: false,
				message: '수정한 아이템 정보가 올바른지 확인해 주세요.'
			});
		}

		const updated = updatePackingItem(itemId, validation.data);

		if (!updated) {
			return fail(404, {
				type: 'updateItem',
				success: false,
				message: '수정할 아이템을 찾지 못했어요.'
			});
		}

		return {
			type: 'updateItem',
			success: true,
			message: '아이템을 수정했어요.'
		};
	},

	togglePacked: async ({ request, params }) => {
		assertTrip(params.id);
		const formData = await request.formData();
		const itemId = String(formData.get('itemId') ?? '');
		const packed = String(formData.get('packed') ?? '') === 'true';
		const updated = togglePackingItem(itemId, packed);

		if (!updated) {
			return fail(404, {
				type: 'togglePacked',
				success: false,
				message: '상태를 바꿀 아이템을 찾지 못했어요.'
			});
		}

		return {
			type: 'togglePacked',
			success: true,
			message: packed ? `${updated.name} 준비 완료` : `${updated.name}을 다시 남은 짐으로 돌렸어요.`
		};
	},

	deleteItem: async ({ request, params }) => {
		assertTrip(params.id);
		const formData = await request.formData();
		const itemId = String(formData.get('itemId') ?? '');
		const deleted = deletePackingItem(itemId);

		if (!deleted) {
			return fail(404, {
				type: 'deleteItem',
				success: false,
				message: '삭제할 아이템을 찾지 못했어요.'
			});
		}

		return {
			type: 'deleteItem',
			success: true,
			message: '아이템을 체크리스트에서 제거했어요.'
		};
	},

	loadTemplate: async ({ request, params }) => {
		assertTrip(params.id);
		const formData = await request.formData();
		const templateKey = String(formData.get('templateKey') ?? '') as keyof typeof TEMPLATE_MAP;
		const template = TEMPLATE_MAP[templateKey];

		if (!template) {
			return fail(400, {
				type: 'loadTemplate',
				success: false,
				message: '불러올 수 없는 템플릿이에요.'
			});
		}

		const loadedCount = loadTemplateIntoTrip(params.id, templateKey);
		return {
			type: 'loadTemplate',
			success: true,
			message:
				loadedCount > 0
					? `${template.label}에서 ${loadedCount}개 아이템을 가져왔어요.`
					: '이미 같은 이름의 아이템이 있어 새로 추가된 항목이 없어요.'
		};
	},

	duplicateTrip: async ({ params }) => {
		assertTrip(params.id);
		const duplicated = duplicateTrip(params.id);

		if (!duplicated) {
			return fail(404, {
				type: 'duplicateTrip',
				success: false,
				message: '복제할 여행을 찾지 못했어요.'
			});
		}

		throw redirect(303, `/trips/${duplicated.id}`);
	}
} satisfies Actions;
