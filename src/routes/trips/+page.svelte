<script lang="ts">
	import EmptyState from '$lib/components/EmptyState.svelte';
	import TripCard from '$lib/components/TripCard.svelte';

	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>PackFlow | 여행 목록</title>
</svelte:head>

<section class="card panel">
	<div class="section-head">
		<div>
			<span class="eyebrow">Trips</span>
			<h1 class="section-title">모든 여행 목록</h1>
			<p class="page-copy">여행별 준비 현황을 비교하고, 복제해서 비슷한 일정을 빠르게 시작할 수 있어요.</p>
		</div>
		<a class="button" href="/trips/new">새 여행 만들기</a>
	</div>

	{#if form?.message}
		<p class:status-banner={true} class:error={!form.success}>{form.message}</p>
	{/if}

	{#if data.trips.length > 0}
		<div class="trip-grid">
			{#each data.trips as summary}
				<TripCard href={`/trips/${summary.trip.id}`} summary={summary}>
					{#snippet footer()}
						<a class="button-ghost" href={`/trips/${summary.trip.id}`}>열기</a>
						<form action="?/duplicate" method="POST">
							<input name="tripId" type="hidden" value={summary.trip.id} />
							<button class="button-soft" type="submit">복제하기</button>
						</form>
					{/snippet}
				</TripCard>
			{/each}
		</div>
	{:else}
		<EmptyState
			actionHref="/trips/new"
			actionLabel="첫 여행 만들기"
			description="여행을 만들면 준비도, 카테고리, 필수 품목 진행률을 바로 볼 수 있어요."
			eyebrow="Empty list"
			title="아직 만들어 둔 여행이 없습니다."
		/>
	{/if}
</section>
