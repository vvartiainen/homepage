<script>
	import DraftingCompass from '@lucide/svelte/icons/drafting-compass';
	import Code2 from '@lucide/svelte/icons/code-2';
	import Cloud from '@lucide/svelte/icons/cloud';
	import Workflow from '@lucide/svelte/icons/workflow';
	import claude from '../tools/claude.svg';
	import codex from '../tools/codex.svg';
	import copilot from '../tools/github-copilot.svg';
	import antigravity from '../tools/antigravity.svg';
	import opencode from '../tools/opencode.svg';
	import t3code from '../tools/t3-code.svg';

	const tools = [
		{ name: 'Claude', icon: claude, mono: false },
		{ name: 'Codex', icon: codex, mono: false },
		{ name: 'GitHub Copilot', icon: copilot, mono: true },
		{ name: 'Antigravity', icon: antigravity, mono: false },
		{ name: 'OpenCode', icon: opencode, mono: true },
		{ name: 'T3 Code', icon: t3code, mono: false }
	];
</script>

<section id="experience" class="wrap">
	<div class="summary">
		<div class="eyebrow">Experience</div>
		<h2>A decade in software.</h2>
		<p>
			I’m an all-rounder who takes problems from the first idea to production. At a startup and in
			consulting, I’ve built software for the mobility, banking and energy sectors, taken part in
			architecture decisions and helped mentor other developers.
		</p>
	</div>
	<div class="areas">
		<h3><DraftingCompass /> Software architecture</h3>
		<p>
			I like working out how a system fits together: where the boundaries go, what to keep simple
			and which trade-offs are worth making. I enjoy being part of those discussions, and then
			building what we decide on.
		</p>
		<h3><Code2 /> Full-stack development</h3>
		<p>
			I work across the whole application, from the interface down to the database. I stay close to
			the people using what I build, and step in wherever a project has gaps.
		</p>
		<h3><Cloud /> Cloud & data</h3>
		<p>
			I build cloud systems and data pipelines, automate deployments and keep it all running in
			production. When a service or a large database slows down, I track down why.
		</p>
		<h3><Workflow /> AI & developer tooling</h3>
		<p>
			AI agents are part of my everyday work. I plan what to build, run several side by side and
			review what they deliver. I also build tools that make development faster and more reliable,
			from automated code checks to my own agent platform.
		</p>
		<ul aria-label="AI tools I use">
			{#each tools as { name, icon, mono } (name)}
				<li><img class={{ mono }} src={icon} alt="" width="20" height="20" /> {name}</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	section {
		display: grid;
		grid-template-columns: 39% 51%;
		justify-content: space-between;
		padding-block: 84px 118px;
		margin-top: 78px;
		border-top: 1px solid var(--line);
	}
	.summary {
		position: sticky;
		top: 60px;
		align-self: start;
	}
	h2 {
		max-width: 7em;
		margin-bottom: 22px;
	}
	h3 {
		display: flex;
		align-items: center;
		gap: 12px;
		font-size: 22px;
		font-weight: 610;
		letter-spacing: -0.04em;
		margin-bottom: 12px;
	}
	h3 :global(svg) {
		color: var(--accent);
		stroke-width: 1.8;
	}
	.areas p + h3 {
		padding-top: 28px;
		margin-top: 28px;
		border-top: 1px solid var(--line);
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin: 22px 0 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 9px 12px 9px 10px;
		border: 1px solid var(--line);
		border-radius: 30px;
		background: var(--surface);
		font-size: 14px;
		font-weight: 560;
	}
	li img.mono {
		filter: var(--mono-icon-filter);
	}
	@media (max-width: 760px) {
		section {
			display: block;
			padding-block: 50px 72px;
			margin-top: 50px;
		}
		.summary {
			position: static;
		}
		.areas {
			margin-top: 38px;
		}
		h3 {
			font-size: 20px;
		}
	}
</style>
