<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import dashboard from '../platform/agent-server.webp';
	import mark from '../platform/mark.svg';
	import Homelab from './homelab.svelte';
	import Tour from './tour.svelte';

	let tour: Tour;
</script>

<section class="wrap" id="projects" aria-label="Personal projects">
	<article>
		<div class="copy">
			<div class="eyebrow">Featured personal project</div>
			<h2><img src={mark} width="38" height="38" alt="" /> Agent Platform</h2>
			<p>
				This is my take on a self-hosted software factory. Coding agents work in parallel, each in
				its own container without access to my credentials, and open pull requests for me to review.
			</p>
			<p>
				It started with code, but it’s built for any kind of agent workflow or automation. Under the
				hood it’s Go, Rust and Svelte.
			</p>
			<button aria-haspopup="dialog" onclick={() => tour.open()}>
				Tour the platform <ArrowRight size={19} />
			</button>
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

	<Homelab />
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
	p + p {
		margin-top: 12px;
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
		min-height: 104%;
		object-fit: cover;
		object-position: top left;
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
	}
</style>
