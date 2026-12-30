<script>
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import ArrowUp from '@lucide/svelte/icons/arrow-up';
</script>

<footer id="contact">
	<svg class="waves" viewBox="0 0 760 280" preserveAspectRatio="none" aria-hidden="true">
		{#each Array(64).keys() as i (i)}
			<path d="M0 {110 + i * 2} C260 {400 - i * 6} 440 {-140 + i * 6} 800 {55 + i * 2}" />
		{/each}
	</svg>
	<div class="wrap">
		<h2>Get in touch</h2>
		<a class="email" href="mailto:ville@vartiainen.io">ville@vartiainen.io <ArrowUpRight /></a>
		<nav aria-label="Footer">
			<a href="https://github.com/vvartiainen">GitHub</a>
			<a href="https://www.linkedin.com/in/ville-vartiainen-9b1552112/">LinkedIn</a>
			<a href="https://github.com/vvartiainen/homepage">Site source</a>
			<a class="top" href="#top">Back to top <ArrowUp size={16} /></a>
		</nav>
	</div>
</footer>

<style>
	footer {
		position: relative;
		overflow: hidden;
		background: radial-gradient(ellipse at 75% 150%, #44359c, transparent 70%), #111226;
		padding: 75px 0 36px;
		color: white;
		--accent: #b7adff;
	}
	.waves {
		position: absolute;
		top: 0;
		right: 0;
		width: 60%;
		height: 240px;
		mask-image: linear-gradient(90deg, transparent, black);
		fill: none;
		stroke: #9c89ff;
		opacity: 0.62;
		pointer-events: none;
	}
	.email {
		margin-block: 20px 70px;
		font-size: clamp(22px, 2.3vw, 32px);
		color: var(--accent);
		font-weight: 530;
		letter-spacing: -0.04em;
	}
	.email:hover {
		color: white;
	}
	nav {
		border-top: 1px solid #ffffff36;
		padding-top: 30px;
		display: flex;
		flex-wrap: wrap;
		gap: 24px;
		font-size: 15px;
		font-weight: 500;
	}
	.top {
		margin-left: auto;
	}
	@media (max-width: 520px) {
		.waves {
			width: 85%;
			height: 110px;
		}
		.top {
			width: 100%;
		}
	}
</style>
