<script lang="ts">
	import '../app.css';

	import { page } from '$app/state';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();

	const navigation = [
		{ href: '/', label: '홈' },
		{ href: '/trips', label: '여행 목록' },
		{ href: '/trips/new', label: '새 여행' }
	];

	const isActive = (href: string) =>
		href === '/' ? page.url.pathname === href : page.url.pathname.startsWith(href);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>PackFlow</title>
</svelte:head>

<div class="app-shell">
	<div class="layout">
		<header class="nav-shell">
			<a class="brand" href="/">
				<span class="brand-mark">PF</span>
				<span class="brand-copy">
					<small>calm travel planner</small>
					<strong>PackFlow</strong>
				</span>
			</a>

			<nav aria-label="주요 메뉴" class="nav-links">
				{#each navigation as item}
					<a class:active={isActive(item.href)} class="nav-link" href={item.href}>{item.label}</a>
				{/each}
			</nav>
		</header>

		<main class="page-shell">
			{@render children()}
		</main>

		<p class="footer-note">
			인메모리 데모 앱이라 서버를 다시 시작하면 데이터가 초기 상태로 돌아갑니다.
		</p>
	</div>
</div>
