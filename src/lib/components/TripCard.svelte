<script lang="ts">
	import type { Snippet } from 'svelte';

	import type { TripSummary } from '$lib/types';
	import { formatDateRange, getTripTimingLabel } from '$lib/utils/date';

	import ProgressDonut from './ProgressDonut.svelte';

	interface Props {
		summary: TripSummary;
		href: string;
		footer?: Snippet;
	}

	let { summary, href, footer }: Props = $props();
	const timingLabel = $derived(getTripTimingLabel(summary.trip.startDate, summary.trip.endDate));
</script>

<article class="card trip-card">
	<div class="trip-card-top">
		<span class="pill">{summary.trip.styleTag}</span>
		<span class="pill">{timingLabel}</span>
	</div>

	<div class="trip-card-body">
		<div class="trip-card-copy">
			<a class="trip-link" href={href}>
				<p class="trip-destination">{summary.trip.destination}</p>
				<h3>{summary.trip.title}</h3>
			</a>
			<p class="trip-dates">{formatDateRange(summary.trip.startDate, summary.trip.endDate)}</p>
			<div class="chip-row">
				<span class="pill">{summary.itemCount}개 체크포인트</span>
				<span class="pill">{summary.categoryCount}개 카테고리</span>
				<span class="pill">{summary.durationDays}일 일정</span>
			</div>
		</div>

		<ProgressDonut label="준비도" size="sm" value={summary.progress} />
	</div>

	<div class="trip-card-stats">
		<div>
			<strong>{summary.packedCount}/{summary.itemCount}</strong>
			<span>아이템 진행</span>
		</div>
		<div>
			<strong>{summary.packedQuantity}/{summary.totalQuantity}</strong>
			<span>수량 합계</span>
		</div>
		<div>
			<strong>{summary.essentialPacked}/{summary.essentialTotal}</strong>
			<span>필수 준비</span>
		</div>
	</div>

	{#if footer}
		<div class="trip-card-footer">
			{@render footer()}
		</div>
	{/if}
</article>

<style>
	.trip-card {
		display: grid;
		gap: 18px;
		padding: 22px;
	}

	.trip-card-top,
	.trip-card-body,
	.trip-card-stats,
	.trip-card-footer {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}

	.trip-card-top {
		justify-content: space-between;
	}

	.trip-card-body {
		align-items: center;
		justify-content: space-between;
	}

	.trip-card-copy {
		display: grid;
		gap: 10px;
		flex: 1 1 220px;
	}

	.trip-link h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 2rem;
		letter-spacing: -0.05em;
	}

	.trip-destination,
	.trip-dates {
		margin: 0;
		color: var(--text-soft);
	}

	.trip-destination {
		font-size: 0.85rem;
		font-weight: 800;
		text-transform: uppercase;
	}

	.trip-card-stats {
		padding: 14px 0 0;
		border-top: 1px solid rgba(83, 104, 74, 0.1);
	}

	.trip-card-stats > div {
		flex: 1 1 90px;
		padding: 14px 16px;
		border-radius: 18px;
		background: rgba(255, 255, 255, 0.56);
	}

	.trip-card-stats strong {
		display: block;
		font-size: 1.2rem;
		letter-spacing: -0.04em;
	}

	.trip-card-stats span {
		display: block;
		margin-top: 4px;
		font-size: 0.83rem;
		color: var(--text-soft);
	}

	.trip-card-footer {
		justify-content: flex-end;
	}
</style>
