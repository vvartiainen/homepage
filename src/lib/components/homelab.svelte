<script>
	import Server from '@lucide/svelte/icons/server';
	import Boxes from '@lucide/svelte/icons/boxes';
	import Network from '@lucide/svelte/icons/network';
	import GitBranch from '@lucide/svelte/icons/git-branch';
	import Activity from '@lucide/svelte/icons/activity';

	const groups = [
		{
			name: 'Infrastructure',
			Icon: Boxes,
			tools: [
				['NixOS', 'Host configuration'],
				['Incus', 'Containers and VMs'],
				['OpenTofu', 'Infrastructure as code'],
				['restic', 'Nightly backups']
			]
		},
		{
			name: 'Networking',
			Icon: Network,
			tools: [
				['Caddy', 'Reverse proxy'],
				['Tailscale', 'Remote access'],
				['Authelia', 'Single sign-on'],
				['AdGuard Home', 'DNS and ad blocking']
			]
		},
		{
			name: 'Development',
			Icon: GitBranch,
			tools: [
				['Forgejo', 'Git hosting and CI'],
				['Agent Platform', 'My agent workflows'],
				['Temporal', 'Workflow engine'],
				['PostgreSQL', 'Database']
			]
		},
		{
			name: 'Monitoring',
			Icon: Activity,
			tools: [
				['Grafana', 'Dashboards and alerts'],
				['Prometheus', 'Metrics'],
				['Loki', 'Logs'],
				['Uptime Kuma', 'Uptime checks']
			]
		}
	];
</script>

<div class="lab">
	<div class="intro">
		<div class="icon"><Server size={28} strokeWidth={1.7} /></div>
		<div>
			<h3>My homelab</h3>
			<p>
				Agent Platform runs on a mini PC at home, alongside the rest of my self-hosted services. I
				keep the setup in Git as NixOS and OpenTofu code. It also runs Home Assistant for my smart
				home.
			</p>
		</div>
	</div>
	<div class="groups">
		{#each groups as { name, Icon, tools } (name)}
			<div>
				<h4><Icon size={19} /> {name}</h4>
				<dl>
					{#each tools as [tool, purpose] (tool)}
						<div>
							<dt>{tool}</dt>
							<dd>{purpose}</dd>
						</div>
					{/each}
				</dl>
			</div>
		{/each}
	</div>
</div>

<style>
	.lab {
		margin: 56px clamp(32px, 4vw, 58px) 0;
	}
	.intro {
		display: flex;
		gap: 24px;
		align-items: flex-start;
	}
	.icon {
		display: grid;
		place-items: center;
		border-radius: 16px;
		color: var(--accent);
		background: var(--icon-bg);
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
	p {
		max-width: 700px;
	}
	.groups {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 36px 28px;
		margin-top: 40px;
	}
	h4 {
		display: flex;
		align-items: center;
		gap: 9px;
		margin: 0;
		padding-bottom: 14px;
		border-bottom: 1px solid var(--line);
		font-size: 16px;
		font-weight: 620;
		letter-spacing: -0.03em;
	}
	h4 :global(svg) {
		color: var(--accent);
		flex-shrink: 0;
	}
	dl {
		display: grid;
		gap: 14px;
		margin: 18px 0 0;
	}
	dt {
		font-size: 16px;
		font-weight: 560;
	}
	dd {
		margin: 3px 0 0;
		font-size: 14px;
		line-height: 1.4;
		color: var(--text);
	}
	@media (max-width: 840px) {
		.lab {
			margin: 44px 4% 0;
		}
		.intro {
			gap: 14px;
		}
		.icon {
			width: 45px;
			height: 45px;
			border-radius: 12px;
		}
		.groups {
			grid-template-columns: 1fr 1fr;
			gap: 36px 20px;
			margin-top: 32px;
		}
	}
</style>
