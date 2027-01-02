<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Moon from '@lucide/svelte/icons/moon';
	import Sun from '@lucide/svelte/icons/sun';
	import { asset } from '$app/paths';

	let theme = $state<'dark' | 'light'>('dark');

	onMount(() => {
		theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
	});

	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Ignore storage errors in restricted browsing modes.
		}
	}
</script>

<header id="top" class="wrap">
	<a class="brand" href="#top">
		<img src={asset('favicon.svg')} alt="" width="42" height="28" />vartiainen.io
	</a>
	<nav aria-label="Main">
		<a href="#about">About</a>
		<a href="#projects">Projects</a>
		<a href="#experience">Experience</a>
	</nav>
	<div class="header-actions">
		<button
			type="button"
			class="theme-toggle"
			onclick={toggleTheme}
			aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
			title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
		>
			{#if theme === 'dark'}
				<Sun size={18} />
			{:else}
				<Moon size={18} />
			{/if}
		</button>
		<a class="pill" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
	</div>
</header>

<style>
	header,
	nav,
	.header-actions {
		display: flex;
		align-items: center;
	}

	header {
		justify-content: space-between;
		min-height: 88px;
	}

	.header-actions {
		gap: 10px;
	}

	.theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--line);
		background: var(--surface);
		color: var(--ink);
		cursor: pointer;
		transition:
			color 180ms,
			background 180ms,
			border-color 180ms;
	}

	.theme-toggle:hover {
		color: var(--accent);
		border-color: var(--accent);
		background: var(--surface-subtle);
	}

	.brand {
		font-size: 22px;
		font-weight: 700;
		letter-spacing: -0.055em;
	}

	nav {
		gap: 37px;
		font-weight: 530;
		font-size: 15px;
		color: var(--nav-text);
	}

	nav a {
		padding: 12px 0;
	}

	@media (max-width: 760px) {
		header {
			flex-wrap: wrap;
			padding-top: 20px;
			row-gap: 8px;
		}
		.brand {
			font-size: 19px;
			gap: 6px;
		}
		img {
			width: 34px;
		}
		nav {
			order: 1;
			width: 100%;
			justify-content: space-between;
			font-size: 14px;
			gap: 8px;
		}
		.theme-toggle {
			width: 38px;
			height: 38px;
		}
		.pill {
			gap: 5px;
			min-height: 38px;
			padding-inline: 14px;
			font-size: 13px;
		}
	}
</style>
