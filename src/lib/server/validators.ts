import type { PackingItemInput, TripInput } from '$lib/types';

export interface ValidationFailure {
	success: false;
	errors: Record<string, string>;
	values: Record<string, FormDataEntryValue | boolean>;
}

export interface ValidationSuccess<Value> {
	success: true;
	data: Value;
	values: Record<string, FormDataEntryValue | boolean>;
}

type ValidationResult<Value> = ValidationFailure | ValidationSuccess<Value>;

const getText = (formData: FormData, key: string) => String(formData.get(key) ?? '').trim();

export const validateTripFormData = (formData: FormData): ValidationResult<TripInput> => {
	const title = getText(formData, 'title');
	const destination = getText(formData, 'destination');
	const startDate = getText(formData, 'startDate');
	const endDate = getText(formData, 'endDate');
	const styleTag = getText(formData, 'styleTag');
	const errors: Record<string, string> = {};

	if (!title) {
		errors.title = '여행 이름을 입력해 주세요.';
	}

	if (!destination) {
		errors.destination = '도착지를 입력해 주세요.';
	}

	if (!startDate) {
		errors.startDate = '출발일을 입력해 주세요.';
	}

	if (!endDate) {
		errors.endDate = '도착 후 돌아오는 날짜를 입력해 주세요.';
	}

	if (startDate && endDate && endDate < startDate) {
		errors.endDate = '종료일은 시작일보다 같거나 늦어야 해요.';
	}

	if (!styleTag) {
		errors.styleTag = '여행 분위기 태그를 남겨 주세요.';
	}

	const values = { title, destination, startDate, endDate, styleTag };

	if (Object.keys(errors).length > 0) {
		return { success: false, errors, values };
	}

	return {
		success: true,
		data: { title, destination, startDate, endDate, styleTag },
		values
	};
};

export const validatePackingItemFormData = (formData: FormData): ValidationResult<PackingItemInput> => {
	const name = getText(formData, 'name');
	const category = getText(formData, 'category');
	const quantity = Number.parseInt(getText(formData, 'quantity') || '1', 10);
	const memo = getText(formData, 'memo');
	const essential = formData.get('essential') === 'on';
	const packed = formData.get('packed') === 'on';
	const errors: Record<string, string> = {};

	if (!name) {
		errors.name = '아이템 이름을 입력해 주세요.';
	}

	if (!category) {
		errors.category = '카테고리를 정해 주세요.';
	}

	if (!Number.isInteger(quantity) || quantity < 1) {
		errors.quantity = '수량은 1 이상인 숫자여야 해요.';
	}

	const values = {
		name,
		category,
		quantity: Number.isNaN(quantity) ? '1' : String(quantity),
		memo,
		essential,
		packed
	};

	if (Object.keys(errors).length > 0) {
		return { success: false, errors, values };
	}

	return {
		success: true,
		data: {
			name,
			category,
			quantity,
			essential,
			packed,
			memo
		},
		values
	};
};
