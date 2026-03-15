<script lang="ts">
	import type { PackingItem } from '$lib/types';

	interface Props {
		item: PackingItem;
		categorySuggestions: string[];
	}

	let { item, categorySuggestions }: Props = $props();
	const datalistId = $derived(`category-suggestion-${item.id}`);
</script>

<li class:item-packed={item.packed} class="item-card">
	<div class="item-main">
		<form action="?/togglePacked" method="POST">
			<input name="itemId" type="hidden" value={item.id} />
			<input name="packed" type="hidden" value={item.packed ? 'false' : 'true'} />
			<button
				aria-label={`${item.name} ${item.packed ? '미포장으로 되돌리기' : '챙김 완료로 변경'}`}
				class="toggle"
				type="submit"
			>
				<span>{item.packed ? '✓' : ''}</span>
			</button>
		</form>

		<div class="item-copy">
			<div class="item-head">
				<h4>{item.name}</h4>
				<div class="chip-row">
					<span class="pill">x{item.quantity}</span>
					<span class="pill">{item.category}</span>
					{#if item.essential}
						<span class="pill emphasis">필수</span>
					{/if}
				</div>
			</div>

			{#if item.memo}
				<p>{item.memo}</p>
			{/if}
		</div>
	</div>

	<details class="item-editor">
		<summary>수정</summary>

		<form action="?/updateItem" class="editor-grid" method="POST">
			<input name="itemId" type="hidden" value={item.id} />

			<label class="field">
				<span>아이템</span>
				<input class="input" name="name" required type="text" value={item.name} />
			</label>

			<label class="field">
				<span>카테고리</span>
				<input class="input" list={datalistId} name="category" required type="text" value={item.category} />
			</label>

			<datalist id={datalistId}>
				{#each categorySuggestions as category}
					<option value={category}></option>
				{/each}
			</datalist>

			<label class="field">
				<span>수량</span>
				<input class="input" min="1" name="quantity" required type="number" value={item.quantity} />
			</label>

			<label class="field full">
				<span>메모</span>
				<textarea class="textarea" name="memo" rows="3">{item.memo}</textarea>
			</label>

			<div class="checkbox-row">
				<label class="checkbox">
					<input checked={item.essential} name="essential" type="checkbox" />
					<span>필수 품목</span>
				</label>
				<label class="checkbox">
					<input checked={item.packed} name="packed" type="checkbox" />
					<span>이미 챙김</span>
				</label>
			</div>

			<div class="footer-row">
				<button class="button-soft" type="submit">아이템 저장</button>
			</div>
		</form>

		<form action="?/deleteItem" method="POST">
			<input name="itemId" type="hidden" value={item.id} />
			<button class="button-ghost danger" type="submit">삭제</button>
		</form>
	</details>
</li>

<style>
	.item-card {
		display: grid;
		gap: 16px;
		padding: 18px;
		border-radius: 24px;
		background: rgba(255, 255, 255, 0.62);
		border: 1px solid rgba(255, 255, 255, 0.54);
		transition:
			transform 180ms ease,
			box-shadow 180ms ease,
			opacity 180ms ease;
	}

	.item-card:hover {
		transform: translateY(-1px);
		box-shadow: 0 14px 24px rgba(99, 77, 58, 0.1);
	}

	.item-packed {
		opacity: 0.76;
	}

	.item-main {
		display: flex;
		gap: 14px;
		align-items: flex-start;
	}

	.toggle {
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		border: none;
		border-radius: 18px;
		background: rgba(120, 149, 109, 0.14);
		color: var(--sage-deep);
		font-size: 1.35rem;
		font-weight: 800;
	}

	.item-copy {
		display: grid;
		gap: 10px;
		flex: 1;
	}

	.item-copy p {
		margin: 0;
		color: var(--text-soft);
	}

	.item-head {
		display: grid;
		gap: 10px;
	}

	h4 {
		margin: 0;
		font-size: 1.15rem;
		letter-spacing: -0.03em;
	}

	.emphasis {
		background: rgba(239, 139, 114, 0.12);
		color: #a24f40;
	}

	.item-editor {
		display: grid;
		gap: 14px;
		padding-top: 12px;
		border-top: 1px solid rgba(83, 104, 74, 0.1);
	}

	summary {
		font-weight: 800;
		color: var(--sage-deep);
		cursor: pointer;
	}

	.editor-grid {
		display: grid;
		gap: 14px;
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	.full {
		grid-column: 1 / -1;
	}

	.danger {
		color: #9f4a3d;
	}

	@media (max-width: 640px) {
		.editor-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
