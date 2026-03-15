<script lang="ts">
	import EmptyState from '$lib/components/EmptyState.svelte';
	import PackingItemRow from '$lib/components/PackingItemRow.svelte';
	import ProgressDonut from '$lib/components/ProgressDonut.svelte';
	import { formatDateRange } from '$lib/utils/date';
	import { getTripMetrics, groupItemsByCategory } from '$lib/utils/packing';

	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const groupedItems = $derived(groupItemsByCategory(data.filteredItems));
	const metrics = $derived(getTripMetrics(data.items));
	const filteredMetrics = $derived(getTripMetrics(data.filteredItems));
	const hasFilters = $derived(
		data.filters.status !== 'all' || data.filters.category !== 'all' || data.filters.essentialOnly
	);

	let newItemName = $state('');
	let newItemCategory = $state('의류');
	let newItemQuantity = $state('1');
	let newItemMemo = $state('');
	let newItemEssential = $state(false);
	let newItemPacked = $state(false);

	$effect(() => {
		const categoryFallback = data.categories[0] ?? '의류';

		if (form?.type === 'addItem') {
			newItemName = String(form.values?.name ?? '');
			newItemCategory = String(form.values?.category ?? categoryFallback);
			newItemQuantity = String(form.values?.quantity ?? '1');
			newItemMemo = String(form.values?.memo ?? '');
			newItemEssential = Boolean(form.values?.essential ?? false);
			newItemPacked = Boolean(form.values?.packed ?? false);
			return;
		}

		newItemName = '';
		newItemCategory = categoryFallback;
		newItemQuantity = '1';
		newItemMemo = '';
		newItemEssential = false;
		newItemPacked = false;
	});
</script>

<svelte:head>
	<title>PackFlow | {data.trip.title}</title>
</svelte:head>

<section class="card panel">
	<div class="detail-grid" style="display:grid;grid-template-columns:1.2fr 0.86fr;gap:20px;">
		<div class="hero-card" id="top" style="display:grid;gap:18px;">
			<div class="chip-row">
				<span class="pill">{data.trip.styleTag}</span>
				<span class="pill">{formatDateRange(data.trip.startDate, data.trip.endDate)}</span>
				<span class="pill">{data.trip.destination}</span>
			</div>

			<div class="section-head">
				<div>
					<span class="eyebrow">Trip detail</span>
					<h1 class="section-title" style="font-size:3rem;">{data.trip.title}</h1>
					<p class="page-copy">
						{data.trip.destination} 일정 동안 필요한 짐을 정리하고, 남은 준비를 카테고리별로 나눠 보세요.
					</p>
				</div>

				<form action="?/duplicateTrip" method="POST">
					<button class="button-ghost" type="submit">이 여정 복제</button>
				</form>
			</div>

			<div class="summary-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;">
				<div class="metric-card">
					<strong data-testid="packed-summary">{metrics.packedCount}/{metrics.itemCount}</strong>
					<span>아이템 준비</span>
				</div>
				<div class="metric-card">
					<strong>{metrics.essentialPacked}/{metrics.essentialTotal}</strong>
					<span>필수 품목</span>
				</div>
				<div class="metric-card">
					<strong>{metrics.remainingQuantity}</strong>
					<span>남은 총 수량</span>
				</div>
			</div>
		</div>

		<div class="hero-card" style="display:grid;gap:18px;">
			<div class="section-head">
				<div>
					<span class="eyebrow">Quick progress</span>
					<h2 class="section-title">준비도 요약</h2>
				</div>
				<ProgressDonut label="전체 준비도" testId="progress-value" value={metrics.progress} />
			</div>

			<div class="stat-grid">
				<div class="metric-card">
					<strong>{filteredMetrics.itemCount}</strong>
					<span>현재 필터 결과</span>
				</div>
				<div class="metric-card">
					<strong>{metrics.totalQuantity}</strong>
					<span>총 수량</span>
				</div>
			</div>

			{#if form?.message}
				<p class:status-banner={true} class:error={!form.success}>{form.message}</p>
			{/if}
		</div>
	</div>
</section>

<section class="card panel">
	<div class="section-head">
		<div>
			<span class="eyebrow">Templates</span>
			<h2 class="section-title">여행 템플릿 추가</h2>
			<p class="page-copy">기존 체크리스트에 겹치지 않는 항목만 덧붙입니다.</p>
		</div>
	</div>

	<div class="trip-grid">
		{#each data.templates as template}
			<form action="?/loadTemplate" class="hero-card" method="POST">
				<input name="templateKey" type="hidden" value={template.key} />
				<span class="eyebrow">{template.styleTag}</span>
				<h3 class="section-title" style="font-size:1.65rem;">{template.label}</h3>
				<p class="page-copy">{template.description}</p>
				<div class="chip-row">
					<span class="pill">{template.itemCount}개 아이템</span>
				</div>
				<div class="button-row">
					<button class="button-soft" type="submit">{template.label} 불러오기</button>
				</div>
			</form>
		{/each}
	</div>
</section>

<section class="card panel">
	<div class="section-head">
		<div>
			<span class="eyebrow">Add item</span>
			<h2 class="section-title">새 아이템 추가</h2>
		</div>
	</div>

	<form action="?/addItem" method="POST" style="display:grid;gap:18px;">
		<div class="form-grid compact">
			<label class="field">
				<span>아이템 이름</span>
				<input aria-label="아이템 이름" bind:value={newItemName} class="input" name="name" placeholder="예: 여권" required type="text" />
				{#if form?.type === 'addItem' && form?.errors?.name}
					<small class="error-text">{form.errors.name}</small>
				{/if}
			</label>

			<label class="field">
				<span>카테고리</span>
				<input aria-label="카테고리" bind:value={newItemCategory} class="input" list="detail-category-list" name="category" required type="text" />
				<datalist id="detail-category-list">
					{#each data.categories as categoryOption}
						<option value={categoryOption}></option>
					{/each}
				</datalist>
				{#if form?.type === 'addItem' && form?.errors?.category}
					<small class="error-text">{form.errors.category}</small>
				{/if}
			</label>

			<label class="field">
				<span>수량</span>
				<input aria-label="수량" bind:value={newItemQuantity} class="input" min="1" name="quantity" required type="number" />
				{#if form?.type === 'addItem' && form?.errors?.quantity}
					<small class="error-text">{form.errors.quantity}</small>
				{/if}
			</label>

			<label class="field full">
				<span>메모</span>
				<textarea aria-label="메모" bind:value={newItemMemo} class="textarea" name="memo" placeholder="예: 국제선이면 지퍼백에 분리" rows="4"></textarea>
			</label>
		</div>

		<div class="checkbox-row">
			<label class="checkbox">
				<input bind:checked={newItemEssential} name="essential" type="checkbox" />
				<span>필수 품목</span>
			</label>
			<label class="checkbox">
				<input bind:checked={newItemPacked} name="packed" type="checkbox" />
				<span>이미 챙김</span>
			</label>
		</div>

		<div class="button-row">
			<button class="button" type="submit">아이템 추가</button>
		</div>
	</form>
</section>

<section class="card panel">
	<div class="section-head">
		<div>
			<span class="eyebrow">Checklist</span>
			<h2 class="section-title">패킹 체크리스트</h2>
			<p class="page-copy">필터를 바로 바꾸면서 남은 짐만 좁혀 볼 수 있어요.</p>
		</div>
	</div>

	<div class="filter-row" style="align-items:center;">
		<form class="chip-row" method="GET">
			<input name="category" type="hidden" value={data.filters.category} />
			<input name="essentialOnly" type="hidden" value={data.filters.essentialOnly ? '1' : '0'} />
			<button class:pill={true} class:active={data.filters.status === 'all'} name="status" type="submit" value="all">전체</button>
			<button class:pill={true} class:active={data.filters.status === 'unpacked'} name="status" type="submit" value="unpacked">미포장만</button>
			<button class:pill={true} class:active={data.filters.status === 'packed'} name="status" type="submit" value="packed">포장 완료</button>
		</form>

		<form class="filter-row" method="GET" style="align-items:flex-end;">
			<input name="status" type="hidden" value={data.filters.status} />
			<label class="field" style="min-width:200px;">
				<span>카테고리 필터</span>
				<select aria-label="카테고리 필터" class="select" name="category">
					<option selected={data.filters.category === 'all'} value="all">전체 카테고리</option>
					{#each data.categories as categoryOption}
						<option selected={data.filters.category === categoryOption} value={categoryOption}>{categoryOption}</option>
					{/each}
				</select>
			</label>

			<label class="checkbox" style="margin-bottom:14px;">
				<input checked={data.filters.essentialOnly} name="essentialOnly" type="checkbox" value="1" />
				<span>필수만 보기</span>
			</label>

			<button class="button-ghost" type="submit">필터 적용</button>
			{#if hasFilters}
				<a class="button-ghost" href={`/trips/${data.trip.id}`}>필터 초기화</a>
			{/if}
		</form>
	</div>

	{#if data.items.length === 0}
		<EmptyState
			description="템플릿을 먼저 불러오거나 직접 아이템을 추가해 체크리스트를 시작하세요."
			eyebrow="No items"
			title="아직 짐 목록이 비어 있어요."
		>
			{#snippet footer()}
				<a class="button-soft" href="#top">위로 이동</a>
			{/snippet}
		</EmptyState>
	{:else if groupedItems.length === 0}
		<EmptyState
			description="선택한 필터 조합에 맞는 아이템이 없습니다. 필터를 초기화하면 전체 짐 목록을 다시 볼 수 있어요."
			eyebrow="No matches"
			title="조건에 맞는 아이템이 없어요."
		>
			{#snippet footer()}
				<a class="button-soft" href={`/trips/${data.trip.id}`}>필터 초기화</a>
			{/snippet}
		</EmptyState>
	{:else}
		<div style="display:grid;gap:18px;">
			{#each groupedItems as group (group.category)}
				<section class="hero-card" style="display:grid;gap:16px;">
					<div class="section-head">
						<div>
							<h3 class="section-title" style="font-size:1.8rem;">{group.category}</h3>
							<p class="page-copy">{group.packedCount}/{group.totalCount}개 준비 완료</p>
						</div>
					</div>

					<ul style="display:grid;gap:12px;margin:0;padding:0;list-style:none;">
						{#each group.items as item (item.id)}
							<PackingItemRow categorySuggestions={data.categories} item={item} />
						{/each}
					</ul>
				</section>
			{/each}
		</div>
	{/if}
</section>
