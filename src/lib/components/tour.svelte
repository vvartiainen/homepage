<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import server from '../platform/agent-server.webp';
	import inbox from '../platform/inbox.webp';
	import proxy from '../platform/proxy.webp';
	import knowledge from '../platform/knowledge.webp';
	import gateway from '../platform/gateway.webp';
	import mac from '../platform/mac.webp';
	import mark from '../platform/mark.svg';

	const screens = [
		{
			name: 'Agent Server',
			image: server,
			alt: 'Overview of four active runs, one waiting for an answer',
			text: 'Agent Server runs multi-step workflows across projects and pauses when it needs my input. Here, four runs are active and one is waiting for a decision.'
		},
		{
			name: 'Agent Hub',
			image: inbox,
			alt: 'Inbox with a question about checkout and a notice from Agent Server',
			text: 'Questions from different agents land in one inbox. Here I’m telling an agent it can ship the new checkout before saved addresses are ready.'
		},
		{
			name: 'Secret Proxy',
			image: proxy,
			alt: 'Five clients with their allowed services and a group of temporary workspaces',
			text: 'I choose which services each agent can use. The proxy adds credentials to approved requests, keeping the secrets out of the agent’s workspace.'
		},
		{
			name: 'MCP Gateway',
			image: gateway,
			alt: 'Four connected MCP servers and the number of tools each provides',
			text: 'The gateway connects agents to tools for code hosting, monitoring, browser testing and databases. I can limit access to the tools a job needs.'
		},
		{
			name: 'Knowledge Base',
			image: knowledge,
			alt: 'Search results for a question about discounts and taxes',
			text: 'Agents can look up project decisions before changing the code. In this example, a search turns up the rule for applying discounts before tax.'
		},
		{
			name: 'Native apps',
			image: mac,
			alt: 'The Mac app showing two parallel steps in a sprint planning workflow',
			text: 'I built native apps for macOS and iOS so I can check on runs and answer questions away from my desk. Here the Mac app shows a workflow comparing two approaches.'
		}
	];

	let dialog: HTMLDialogElement;
	let current = $state(0);
	export function open() {
		current = 0;
		dialog.showModal();
	}
</script>

<dialog bind:this={dialog} aria-labelledby="tour-title" closedby="any">
	<header>
		<h2 id="tour-title"><img src={mark} width="26" height="26" alt="" /> Agent Platform</h2>
		<form method="dialog"><button aria-label="Close tour"><X size={21} /></button></form>
	</header>
	<div class="screens" role="radiogroup" aria-label="Platform modules">
		{#each screens as screen, index (screen.name)}
			<label>
				<input type="radio" name="module" value={index} bind:group={current} />
				{screen.name}
			</label>
		{/each}
	</div>
	<p aria-live="polite">{screens[current].text}</p>
	<img
		class="screen"
		src={screens[current].image}
		alt={screens[current].alt}
		width="1160"
		height="696"
	/>
	<small>
		Sample data
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Vite resolves imported image URLs at build time. -->
		<a href={screens[current].image} target="_blank" rel="noopener">
			View full size <ArrowUpRight size={16} />
		</a>
	</small>
</dialog>

<style>
	dialog {
		width: min(94%, 960px, max(720px, 98vh));
		max-width: none;
		max-height: 92dvh;
		border: 1px solid var(--line);
		padding: clamp(18px, 3vw, 32px);
		border-radius: 24px;
		background: var(--surface);
		color: var(--ink);
		overscroll-behavior: contain;
	}
	dialog::backdrop {
		background: #121132a8;
		backdrop-filter: blur(7px);
	}
	header,
	h2,
	button,
	label {
		display: flex;
		align-items: center;
	}
	header {
		justify-content: space-between;
	}
	h2 {
		font-size: clamp(21px, 4.7vw, 30px);
		gap: 10px;
	}
	button {
		border: 0;
		border-radius: 50%;
		padding: 9px;
		color: inherit;
		cursor: pointer;
		background: var(--surface-subtle);
	}
	button:hover,
	label:hover {
		background: var(--surface-hover);
	}
	.screens {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		background: var(--surface-subtle);
		border-radius: 14px;
		padding: 4px;
		margin: 24px 0 16px;
	}
	label {
		position: relative;
		justify-content: center;
		cursor: pointer;
		border-radius: 10px;
		padding: 12px 0;
		font-size: 14px;
		font-weight: 580;
	}
	input {
		position: absolute;
		opacity: 0;
	}
	label:has(:checked) {
		color: white;
		background: var(--accent);
	}
	label:has(:focus-visible) {
		outline: 2px solid var(--ink);
		outline-offset: 1px;
	}
	p {
		font-size: 16px;
		/* Two lines, so a short caption does not move the screenshot. */
		min-height: 3.24em;
	}
	.screen {
		margin: 18px 0 10px;
		border-radius: 10px;
		width: 100%;
		height: auto;
		/* The Mac screenshot is taller. Crop it so the dialog keeps its height. */
		aspect-ratio: 5 / 3;
		object-fit: cover;
		object-position: top;
		border: 1px solid var(--line);
	}
	small {
		display: flex;
		justify-content: space-between;
		align-items: center;
		color: var(--text);
	}
	a {
		padding-block: 6px;
		color: var(--accent);
		font-weight: 600;
		gap: 4px;
	}
	a:hover {
		text-decoration: underline;
	}
	@media (max-width: 850px) {
		.screens {
			grid-template-columns: repeat(3, 1fr);
		}
	}
	@media (max-width: 490px) {
		.screens {
			grid-template-columns: 1fr 1fr;
		}
		label {
			font-size: 13px;
		}
	}
</style>
