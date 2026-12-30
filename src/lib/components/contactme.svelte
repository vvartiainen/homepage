<script>
	import ArrowUp from '@lucide/svelte/icons/arrow-up';
	import github from '../github-mark.svg';
	import linkedin from '../linkedin-mark.svg';
</script>

<footer id="contact">
	<svg class="waves" viewBox="0 0 760 280" preserveAspectRatio="none" aria-hidden="true">
		{#each Array(64).keys() as i (i)}
			<path d="M0 {110 + i * 2} C260 {400 - i * 6} 440 {-140 + i * 6} 800 {55 + i * 2}" />
		{/each}
	</svg>
	<div class="wrap">
		<h2>Get in touch</h2>
		<p>The easiest way to reach me is a message on LinkedIn.</p>
		<div class="social">
			<a href="https://www.linkedin.com/in/ville-vartiainen-9b1552112/">
				<img src={linkedin} alt="" width="20" height="20" /> LinkedIn
			</a>
			<a href="https://github.com/vvartiainen">
				<img src={github} alt="" width="20" height="20" /> GitHub
			</a>
		</div>
		<nav aria-label="Footer">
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
	p {
		margin-top: 14px;
		color: #c9c6e4;
	}
	.social {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-block: 26px 70px;
	}
	.social a {
		min-height: 50px;
		padding-inline: 22px;
		border: 1px solid #ffffff3d;
		border-radius: 30px;
		background: #ffffff14;
		font-weight: 560;
		gap: 11px;
	}
	.social a:hover {
		color: white;
		background: #ffffff2b;
	}
	.social img {
		filter: brightness(0) invert(1);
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
