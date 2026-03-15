<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const currentValues = $derived({
		title: String(form?.values?.title ?? ''),
		destination: String(form?.values?.destination ?? ''),
		startDate: String(form?.values?.startDate ?? data.defaultValues.startDate),
		endDate: String(form?.values?.endDate ?? data.defaultValues.endDate),
		styleTag: String(form?.values?.styleTag ?? data.styleSuggestions[0])
	});
</script>

<svelte:head>
	<title>PackFlow | 새 여행 만들기</title>
</svelte:head>

<section class="card panel">
	<div class="detail-grid" style="display:grid;grid-template-columns:1.35fr 0.9fr;gap:20px;">
		<div class="hero-card" style="display:grid;gap:18px;">
			<span class="eyebrow">Create trip</span>
			<h1 class="section-title" style="font-size:2.8rem;">새 여행 만들기</h1>
			<p class="page-copy">
				간단한 기본 정보만 먼저 기록하고, 상세 페이지에서 템플릿과 짐 목록을 이어서 채우면 됩니다.
			</p>

			{#if form?.message}
				<p class:status-banner={true} class:error={true}>{form.message}</p>
			{/if}

			<form method="POST" style="display:grid;gap:18px;">
				<div class="form-grid">
					<label class="field full">
						<span>여행 이름</span>
						<input aria-label="여행 이름" class="input" name="title" placeholder="예: 부산 2박 3일" required type="text" value={currentValues.title} />
						{#if form?.errors?.title}
							<small class="error-text">{form.errors.title}</small>
						{/if}
					</label>

					<label class="field full">
						<span>도착지</span>
						<input aria-label="도착지" class="input" name="destination" placeholder="예: 부산 해운대" required type="text" value={currentValues.destination} />
						{#if form?.errors?.destination}
							<small class="error-text">{form.errors.destination}</small>
						{/if}
					</label>

					<label class="field">
						<span>출발일</span>
						<input aria-label="출발일" class="input" name="startDate" required type="date" value={currentValues.startDate} />
						{#if form?.errors?.startDate}
							<small class="error-text">{form.errors.startDate}</small>
						{/if}
					</label>

					<label class="field">
						<span>종료일</span>
						<input aria-label="종료일" class="input" name="endDate" required type="date" value={currentValues.endDate} />
						{#if form?.errors?.endDate}
							<small class="error-text">{form.errors.endDate}</small>
						{/if}
					</label>

					<label class="field full">
						<span>여행 태그</span>
						<input aria-label="여행 태그" class="input" list="style-suggestions" name="styleTag" placeholder="예: 해변 휴식" required type="text" value={currentValues.styleTag} />
						<datalist id="style-suggestions">
							{#each data.styleSuggestions as suggestion}
								<option value={suggestion}></option>
							{/each}
						</datalist>
						{#if form?.errors?.styleTag}
							<small class="error-text">{form.errors.styleTag}</small>
						{/if}
					</label>
				</div>

				<div class="button-row">
					<button class="button" type="submit">여행 만들기</button>
					<a class="button-ghost" href="/trips">목록으로</a>
				</div>
			</form>
		</div>

		<aside class="hero-card">
			<span class="eyebrow">Start gently</span>
			<h2 class="section-title">추천 입력 방식</h2>
			<ul class="info-list">
				<li><strong>여행 이름</strong>은 목적이 바로 떠오르게 짧게 적습니다.</li>
				<li><strong>여행 태그</strong>는 날씨나 무드를 한 단어로 정하면 상세 페이지가 더 읽기 쉬워집니다.</li>
				<li><strong>템플릿</strong>은 생성 후 상세 페이지에서 추가합니다.</li>
			</ul>

			<div class="chip-row">
				{#each data.styleSuggestions as suggestion}
					<span class="pill">{suggestion}</span>
				{/each}
			</div>
		</aside>
	</div>
</section>
