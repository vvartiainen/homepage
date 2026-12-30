<script>
	import ArrowDown from '@lucide/svelte/icons/arrow-down';
	import github from '../github-mark.svg';
	import portrait from '../profilepic.png';
	import knot from '../knot.webp';
</script>

<section class="wrap" id="about">
	<div class="intro">
		<img width="50" height="50" src={portrait} alt="" />
		Hi, I’m Ville Vartiainen
	</div>
	<h1>Senior Software<br /><span>Engineer.</span></h1>
	<p>
		Based in Turku, Finland. I build full‑stack applications, cloud infrastructure and tools for AI
		coding agents.
	</p>
	<div class="actions">
		<a href="#projects" class="pill">View projects <ArrowDown size={18} /></a>
		<a href="https://github.com/vvartiainen" aria-label="GitHub"
			><img src={github} alt="" width="24" height="24" /></a
		>
		<a href="https://www.linkedin.com/in/ville-vartiainen-9b1552112/" aria-label="LinkedIn"
			><svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true"
				><path
					fill-rule="evenodd"
					d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2Q0 0 2 0zm3.25 3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2zM3.5 9v11.5H7V9zm5.8 0v11.5h3.5v-6c0-3.4 4.3-3.8 4.3 0v6h3.5v-6.8c0-5.8-5.5-6.2-7.9-3.2V9z"
				/></svg
			></a
		>
	</div>
	<div class="art"><img src={knot} alt="" width="1320" height="1200" /></div>
</section>

<style>
	section {
		position: relative;
		padding-block: clamp(55px, 5.7vw, 84px) clamp(76px, 7.7vw, 112px);
	}
	.intro,
	.actions {
		display: flex;
		align-items: center;
	}
	.intro {
		font-size: 20px;
		letter-spacing: -0.035em;
		font-weight: 575;
		gap: 14px;
	}
	.intro img {
		border-radius: 50%;
		border: 2px solid white;
		box-shadow:
			0 0 0 1px #3923ac1a,
			0 3px 8px #3923ac12;
	}
	h1 {
		font-size: clamp(47px, 6.05vw, 80px);
		line-height: 1.02;
		letter-spacing: -0.068em;
		font-weight: 635;
		margin: 24px 0 22px -0.05em;
	}
	span {
		background: linear-gradient(110deg, #4940db, #8b53ef);
		background-clip: text;
		color: transparent;
	}
	p {
		max-width: min(49%, 505px);
		font-size: clamp(17px, 1.44vw, 20px);
		line-height: 1.55;
	}
	.actions {
		gap: 8px;
		margin-top: 32px;
	}
	.actions a {
		justify-content: center;
	}
	.actions a:not(.pill) {
		width: 42px;
		height: 44px;
	}
	.pill {
		margin-right: 12px;
		padding-inline: 24px;
		min-height: 51px;
		background-color: var(--accent);
		box-shadow: 0 5px 16px #4735d82e;
		font-size: 15px;
		gap: 18px;
	}
	.art {
		position: absolute;
		z-index: -1;
		top: 48%;
		right: -2%;
		width: 49%;
		transform: translateY(-50%);
		background: radial-gradient(ellipse, #b9aaff4f, transparent 68%);
	}
	.art img {
		width: 100%;
		height: auto;
	}
	@media (max-width: 760px) {
		section {
			text-align: center;
			padding: 40px 0 24px;
		}
		.intro,
		.actions {
			justify-content: center;
		}
		.intro {
			font-size: 17px;
			gap: 10px;
		}
		.intro img {
			width: 43px;
			height: 43px;
		}
		h1 {
			font-size: min(12.1vw, 70px);
			margin: 20px auto 17px;
		}
		p {
			max-width: 460px;
			margin: auto;
			text-wrap: balance;
		}
		.actions {
			margin-top: 24px;
			gap: 2px;
		}
		.art {
			position: static;
			transform: none;
			width: min(86%, 380px);
			margin: 24px auto 0;
		}
	}
</style>
