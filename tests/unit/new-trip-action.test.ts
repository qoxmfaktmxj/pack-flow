import { beforeEach, describe, expect, it } from 'vitest';

import { getTrips, resetMemoryStore } from '$lib/server/store';
import { actions } from '../../src/routes/trips/new/+page.server';

const createEvent = (body: URLSearchParams) =>
	({
		request: new Request('http://localhost/trips/new', {
			method: 'POST',
			body
		})
	}) as Parameters<(typeof actions)['default']>[0];

describe('new trip action', () => {
	beforeEach(() => {
		resetMemoryStore();
	});

	it('creates a trip and redirects to its detail page', async () => {
		const initialCount = getTrips().length;

		await expect(
			actions.default(
				createEvent(
					new URLSearchParams({
						title: '테스트 여행',
						destination: '서울',
						startDate: '2026-04-01',
						endDate: '2026-04-03',
						styleTag: '도시 산책'
					})
				)
			)
		).rejects.toMatchObject({ status: 303 });

		expect(getTrips()).toHaveLength(initialCount + 1);
		expect(getTrips()[0]?.title).toBe('테스트 여행');
	});

	it('returns a validation failure for an inverted date range', async () => {
		const result = (await actions.default(
			createEvent(
				new URLSearchParams({
					title: '잘못된 일정',
					destination: '제주',
					startDate: '2026-05-10',
					endDate: '2026-05-02',
					styleTag: '해변 휴식'
				})
			)
		)) as { status: number; data: { errors: Record<string, string> } };

		expect(result.status).toBe(400);
		expect(result.data.errors.endDate).toContain('종료일');
	});
});
