<script>
	import ArrowDown from '@lucide/svelte/icons/arrow-down';
	import github from '../github-mark.svg';
	import linkedin from '../linkedin-mark.svg';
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
		Based in Turku, Finland. I’ve spent ten years working across full‑stack development, cloud and
		software architecture. I also build developer tools, and use a wide range of AI tools at work
		and in my own projects.
	</p>
	<div class="actions">
		<a href="#projects" class="pill">View projects <ArrowDown size={18} /></a>
		<a href="https://github.com/vvartiainen" aria-label="GitHub">
			<img src={github} alt="" width="24" height="24" />
		</a>
		<a href="https://www.linkedin.com/in/ville-vartiainen-9b1552112/" aria-label="LinkedIn">
			<img src={linkedin} alt="" width="23" height="23" />
		</a>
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
		border: 2px solid var(--portrait-border);
		box-shadow: var(--portrait-shadow);
	}
	h1 {
		font-size: clamp(47px, 6.05vw, 80px);
		line-height: 1.02;
		letter-spacing: -0.068em;
		font-weight: 635;
		margin: 24px 0 22px -0.05em;
	}
	span {
		background: var(--hero-gradient);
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
	.actions a:not(.pill) img {
		filter: var(--mono-icon-filter);
	}
	.pill {
		margin-right: 12px;
		padding-inline: 24px;
		min-height: 51px;
		background-color: var(--accent);
		color: white;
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
		background: var(--art-glow);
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
