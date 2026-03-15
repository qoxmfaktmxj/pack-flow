<script lang="ts">
	import EmptyState from '$lib/components/EmptyState.svelte';
	import TripCard from '$lib/components/TripCard.svelte';
	import { TEMPLATE_DEFINITIONS } from '$lib/data/templates';

	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>PackFlow | 여행 준비 홈</title>
</svelte:head>

<section class="card hero">
	<div class="hero-grid two">
		<div class="hero-card">
			<div class="hero-orbit"></div>
			<span class="eyebrow">Travel calm, pack clearly</span>
			<h1 class="hero-title">여행 전날의 마음을 더 가볍게.</h1>
			<p class="hero-copy">
				PackFlow는 여행 일정, 짐 목록, 준비 진행률을 한 화면에서 차분하게 정리하는 한국어 패킹
				플래너입니다.
			</p>

			<div class="button-row">
				<a class="button" href="/trips/new">새 여행 만들기</a>
				<a class="button-ghost" href="/trips">시드 데이터 둘러보기</a>
			</div>
		</div>

		<div class="hero-card">
			<p class="muted">지금 보이는 준비 상태</p>
			<h2 class="section-title">짧고 부드러운 여행 리듬</h2>

			<div class="stat-grid">
				<div class="metric-card">
					<strong>{data.stats.tripCount}</strong>
					<span>활성 데모 여행</span>
				</div>
				<div class="metric-card">
					<strong>{data.stats.totalPacked}/{data.stats.totalItems}</strong>
					<span>전체 포장 완료 아이템</span>
				</div>
				<div class="metric-card">
					<strong>{data.stats.averageProgress}%</strong>
					<span>평균 준비도</span>
				</div>
			</div>

			<div class="chip-row">
				{#each TEMPLATE_DEFINITIONS as template}
					<span class="pill">{template.label}</span>
				{/each}
			</div>
		</div>
	</div>
</section>

<section class="card panel">
	<div class="section-head">
		<div>
			<span class="eyebrow">Featured trips</span>
			<h2 class="section-title">지금 바로 데모로 확인할 여행</h2>
		</div>
		<a class="button-ghost" href="/trips">모든 여행 보기</a>
	</div>

	{#if data.featuredTrips.length > 0}
		<div class="trip-grid">
			{#each data.featuredTrips as summary}
				<TripCard href={`/trips/${summary.trip.id}`} summary={summary} />
			{/each}
		</div>
	{:else}
		<EmptyState
			actionHref="/trips/new"
			actionLabel="첫 여행 만들기"
			description="아직 여행이 없다면 첫 일정을 만들고 원하는 템플릿으로 체크리스트를 시작해 보세요."
			eyebrow="No trips"
			title="차분한 출발을 위한 첫 여정을 만들어 보세요."
		/>
	{/if}
</section>

<section class="card panel">
	<div class="section-head">
		<div>
			<span class="eyebrow">How it flows</span>
			<h2 class="section-title">PackFlow 사용 흐름</h2>
		</div>
	</div>

	<div class="trip-grid">
		<div class="hero-card">
			<h3 class="section-title">1. 여행 만들기</h3>
			<p class="page-copy">도착지와 날짜, 여행 분위기 태그만 입력하면 기본 여정이 생성됩니다.</p>
		</div>
		<div class="hero-card">
			<h3 class="section-title">2. 템플릿 또는 직접 입력</h3>
			<p class="page-copy">해변, 출장, 겨울 템플릿을 불러오거나 필요한 품목만 직접 추가합니다.</p>
		</div>
		<div class="hero-card">
			<h3 class="section-title">3. 진행률 추적</h3>
			<p class="page-copy">체크 한 번으로 준비도가 바로 갱신되고 카테고리 필터로 남은 짐을 좁혀 볼 수 있습니다.</p>
		</div>
	</div>
</section>
