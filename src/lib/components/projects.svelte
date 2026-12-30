<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Server from '@lucide/svelte/icons/server';
	import dashboard from '../platform/agent-server.webp';
	import mark from '../platform/mark.svg';
	import Tour from './tour.svelte';

	let tour: Tour;
</script>

<section class="wrap" id="projects" aria-label="Personal projects">
	<article>
		<div class="copy">
			<div class="eyebrow">Featured personal project</div>
			<h2><img src={mark} width="38" height="38" alt="" /> Agent Platform</h2>
			<p>
				I built a self-hosted platform for coding agents with Go, Rust and Svelte. Each agent
				tackles an issue in its own container and opens a pull request for me to review.
			</p>
			<button aria-haspopup="dialog" onclick={() => tour.open()}
				>Explore the platform <ArrowRight size={19} /></button
			>
		</div>
		<div class="preview">
			<img
				src={dashboard}
				alt="Agent Platform dashboard showing active coding tasks and workspaces with sample data"
				width="1160"
				height="696"
			/>
		</div>
	</article>
	<Tour bind:this={tour} />

	<div class="lab">
		<div class="icon"><Server size={28} strokeWidth={1.7} /></div>
		<div>
			<h3>My homelab</h3>
			<p>
				I run my own services and experiment with NixOS in my spare time. The same mini PC that runs
				my coding agents also streams games to my TV.
			</p>
		</div>
	</div>
</section>

<style>
	article {
		position: relative;
		display: grid;
		grid-template-columns: 46% 54%;
		overflow: hidden;
		background: linear-gradient(110deg, white 41%, #e5e2ff 97%);
		border: 1px solid #fff;
		border-radius: 30px;
		box-shadow:
			0 15px 48px #382ea110,
			0 2px 6px #382ea10a;
	}
	.copy {
		padding: clamp(32px, 4vw, 58px) 28px clamp(32px, 4vw, 58px) clamp(32px, 4vw, 58px);
	}
	.eyebrow {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.eyebrow::before {
		content: '';
		width: 25px;
		height: 2px;
		background: currentColor;
	}
	h2 {
		display: flex;
		gap: 14px;
		align-items: center;
		font-size: clamp(32px, 3.35vw, 46px);
		margin: 21px 0 19px;
	}
	h2 img {
		width: 0.9em;
		height: auto;
	}
	button {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font: inherit;
		letter-spacing: inherit;
		cursor: pointer;
		border: 0;
		padding: 0;
		background: none;
		color: var(--accent);
		margin-top: 24px;
		font-weight: 610;
	}
	button::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
	}
	button:hover {
		color: #3725c5;
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.preview {
		margin: 45px 0 0 22px;
		position: relative;
	}
	.preview img {
		position: absolute;
		width: max(115%, 620px);
		height: auto;
		border-radius: 15px;
		border: 1px solid #c9c6eb;
		box-shadow:
			0 16px 70px #4434bd21,
			0 0 0 7px #ffffff90;
		transition: transform 450ms ease;
	}
	@media (prefers-reduced-motion: no-preference) {
		article:hover .preview img {
			transform: translate(-4px, -4px);
		}
	}
	.lab {
		display: flex;
		gap: 24px;
		align-items: flex-start;
		margin: 48px clamp(32px, 4vw, 58px) 0;
	}
	.icon {
		display: grid;
		place-items: center;
		border-radius: 16px;
		color: var(--accent);
		background: #eae8ff;
		width: 60px;
		height: 60px;
		flex-shrink: 0;
	}
	h3 {
		font-size: 25px;
		letter-spacing: -0.05em;
		font-weight: 620;
		margin-bottom: 8px;
	}
	.lab p {
		max-width: 760px;
	}
	@media (max-width: 840px) {
		article {
			display: block;
			border-radius: 24px;
			background: linear-gradient(white 45%, #e4dfff);
		}
		.copy {
			padding: 30px 7% 0;
		}
		h2 {
			gap: 10px;
			font-size: clamp(25px, 7.7vw, 40px);
		}
		.preview {
			margin: 32px 0 0 7%;
			aspect-ratio: 2.1;
		}
		.preview img {
			width: 115%;
			border-radius: 10px;
		}
		.lab {
			margin: 40px 4% 0;
			gap: 14px;
		}
		.icon {
			width: 45px;
			height: 45px;
			border-radius: 12px;
		}
	}
</style>
