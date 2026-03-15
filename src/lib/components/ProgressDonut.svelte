<script lang="ts">
	interface Props {
		value: number;
		label?: string;
		size?: 'sm' | 'md';
		testId?: string;
	}

	let { value, label = 'Pack progress', size = 'md', testId }: Props = $props();
	const clampedValue = $derived(Math.max(0, Math.min(100, value)));
</script>

<div
	aria-label={`${label} ${clampedValue}%`}
	class={`donut donut-${size}`}
	role="img"
	style={`--progress:${clampedValue};`}
>
	<div class="donut-inner">
		<strong data-testid={testId}>{clampedValue}%</strong>
		<span>{label}</span>
	</div>
</div>

<style>
	.donut {
		--size: 132px;
		position: relative;
		display: grid;
		place-items: center;
		width: var(--size);
		height: var(--size);
		border-radius: 50%;
		background:
			conic-gradient(var(--sage, #78956d) calc(var(--progress) * 1%), rgba(120, 149, 109, 0.12) 0),
			radial-gradient(circle at center, white 42%, transparent 43%);
		transition: background 280ms ease;
	}

	.donut-sm {
		--size: 110px;
	}

	.donut::before {
		content: '';
		position: absolute;
		inset: 12px;
		border-radius: 50%;
		background: rgba(255, 250, 243, 0.92);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55);
	}

	.donut-inner {
		position: relative;
		z-index: 1;
		display: grid;
		text-align: center;
		gap: 3px;
	}

	strong {
		font-family: var(--font-display);
		font-size: 1.7rem;
		line-height: 1;
		letter-spacing: -0.05em;
	}

	span {
		font-size: 0.78rem;
		color: var(--text-soft, rgba(47, 64, 54, 0.7));
		font-weight: 700;
	}
</style>
