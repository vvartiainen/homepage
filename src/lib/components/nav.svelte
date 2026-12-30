<script>
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { asset } from '$app/paths';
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
	<a class="pill" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
</header>

<style>
	header,
	nav {
		display: flex;
		align-items: center;
	}

	header {
		justify-content: space-between;
		min-height: 88px;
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
		color: #41435b;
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
		.pill {
			gap: 5px;
			min-height: 38px;
			padding-inline: 14px;
			font-size: 13px;
		}
	}
</style>
