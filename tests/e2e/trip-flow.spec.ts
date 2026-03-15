import { expect, test } from '@playwright/test';

test('user can create a trip, add an item, load a template, and filter items', async ({ page }) => {
	const tripName = `테스트 부산 ${Date.now()}`;

	await page.goto('/trips/new');
	await page.getByLabel('여행 이름').fill(tripName);
	await page.getByLabel('도착지').fill('부산 해운대');
	await page.getByLabel('출발일').fill('2026-06-12');
	await page.getByLabel('종료일').fill('2026-06-14');
	await page.getByLabel('여행 태그').fill('주말 해변');
	await page.getByRole('button', { name: '여행 만들기' }).click();

	await expect(page.getByRole('heading', { name: tripName })).toBeVisible();
	await page.waitForLoadState('networkidle');
	await expect(page.getByTestId('progress-value')).toHaveText('0%');

	await page.getByLabel('아이템 이름').fill('여권');
	await page.locator('input[aria-label="카테고리"][name="category"]').fill('서류');
	await page.getByLabel('수량').fill('1');
	await page.getByRole('checkbox', { name: '필수 품목' }).check();
	await page.getByRole('button', { name: '아이템 추가' }).click();

	await expect(page.getByText('여권')).toBeVisible();
	await page.getByRole('button', { name: '여권 챙김 완료로 변경' }).click();
	await expect(page.getByTestId('progress-value')).toHaveText('100%');

	await page.getByRole('button', { name: '해변 템플릿 불러오기' }).click();
	await expect(page.getByText('수영복')).toBeVisible();

	await page.getByLabel('카테고리 필터').selectOption('서류');
	await page.getByRole('button', { name: '필터 적용' }).click();
	await expect(page.getByText('여권')).toBeVisible();
	await expect(page.getByText('수영복')).toHaveCount(0);
});
