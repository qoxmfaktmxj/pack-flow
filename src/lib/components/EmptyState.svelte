<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		eyebrow: string;
		title: string;
		description: string;
		actionHref?: string;
		actionLabel?: string;
		footer?: Snippet;
	}

	let { eyebrow, title, description, actionHref, actionLabel, footer }: Props = $props();
</script>

<section class="card empty-card">
	<span class="eyebrow">{eyebrow}</span>
	<h3>{title}</h3>
	<p class="page-copy">{description}</p>

	{#if actionHref && actionLabel}
		<div class="button-row">
			<a class="button" href={actionHref}>{actionLabel}</a>
		</div>
	{/if}

	{#if footer}
		<div class="footer-row">
			{@render footer()}
		</div>
	{/if}
</section>
