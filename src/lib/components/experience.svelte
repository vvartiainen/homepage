<script>
	import Code2 from '@lucide/svelte/icons/code-2';
	import Cloud from '@lucide/svelte/icons/cloud';
	import Workflow from '@lucide/svelte/icons/workflow';
</script>

<section id="experience" class="wrap">
	<div>
		<div class="eyebrow">Experience</div>
		<h2>A decade in software.</h2>
		<p>
			I started out building APIs at a mobility startup. Since then, I’ve worked as a consultant on
			financial services and industrial data platforms.
		</p>
	</div>
	<div class="areas">
		<h3><Code2 /> Full-stack development</h3>
		<p>
			I work directly with the people who use my software, from sketching out a workflow to shipping
			a React app and the services behind it.
		</p>
		<h3><Cloud /> Cloud & data</h3>
		<p>
			I build event-driven services on AWS, automate deployments with Terraform and tune PostgreSQL
			queries for large time-series datasets.
		</p>
		<h3><Workflow /> Working with AI agents</h3>
		<p>
			I split work across coding agents, give them ways to ask questions and check the results
			through code review and end-to-end tests.
		</p>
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
	@media (max-width: 760px) {
		section {
			display: block;
			padding-block: 50px 72px;
			margin-top: 50px;
		}
		.areas {
			margin-top: 38px;
		}
		h3 {
			font-size: 20px;
		}
	}
</style>
