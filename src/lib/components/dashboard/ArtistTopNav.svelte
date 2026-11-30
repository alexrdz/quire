<script lang="ts">
	import { Container, Cluster } from '$lib/components/layout';

	let {
		artist,
		activeTab = 'overview'
	}: {
		artist: { displayName: string; slug: string };
		activeTab?: 'overview' | 'template' | 'settings' | 'quick' | 'bookbinder';
	} = $props();
</script>

<header class="app-topbar">
	<Container width="lg" padding="none">
		<Cluster justify="between" align="center" gap="md">
			<Cluster as="a" href="/dashboard" align="baseline" gap="2xs" class="brand-identity-link">
				<span class="brand-code">Quire</span>
				<span class="brand-sep"></span>
				<span class="artist-nav-name">{artist.displayName}</span>
			</Cluster>

			<Cluster as="nav" align="center" gap="3xs" class="app-nav-group" aria-label="Artist Studio Navigation">
				<a
					href="/dashboard"
					class="app-nav-tab {activeTab === 'overview' ? 'is-active' : ''}"
				>
					Overview
				</a>
				<a
					href="/dashboard/template"
					class="app-nav-tab {activeTab === 'template' ? 'is-active' : ''}"
				>
					Master Template
				</a>
				<a
					href="/dashboard/settings"
					class="app-nav-tab {activeTab === 'settings' ? 'is-active' : ''}"
				>
					Settings & Venmo
				</a>
				<a
					href="/a/{artist.slug}"
					class="app-nav-tab"
				>
					Artist Hub ↗
				</a>
			</Cluster>

			<Cluster align="center" gap="xs">
				<a
					href="/dashboard/issues/quick"
					class="btn-nav-primary"
				>
					+ Quick Issue (Phone)
				</a>
				<form method="POST" action="/logout" class="signout-form">
					<button type="submit" class="btn-nav-ghost">
						Sign Out
					</button>
				</form>
			</Cluster>
		</Cluster>
	</Container>
</header>

<style>
	:global(.brand-identity-link) {
		text-decoration: none;
	}

	.brand-code {
		font-family: var(--font-display);
		color: var(--paper);
		font-weight: var(--weight-regular);
		font-size: var(--text-heading-sm);
		line-height: var(--leading-solid);
	}

	.brand-sep {
		inline-size: 1px;
		block-size: 1rem;
		background: var(--hairline-strong);
	}

	.artist-nav-name {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		color: var(--ink-muted);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
	}

	:global(.app-nav-group) {
		background: var(--bg-void);
		border: 1px solid var(--hairline);
		border-radius: 4px;
		padding-block: var(--space-4xs);
		padding-inline: var(--space-4xs);
	}

	.app-nav-tab {
		display: inline-flex;
		align-items: center;
		gap: var(--space-compact);
		padding-block: var(--space-compact);
		padding-inline: var(--space-xs);
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		color: var(--ink-muted);
		text-decoration: none;
		border: 1px solid transparent;
		transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
	}

	.app-nav-tab:visited {
		color: var(--ink-muted);
	}

	.app-nav-tab:hover {
		color: var(--paper);
		background: rgba(244, 245, 247, 0.05);
	}

	.app-nav-tab.is-active {
		background: var(--highlight-soft);
		color: var(--highlight);
		border-color: var(--highlight-border);
	}

	.btn-nav-primary {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-compact);
		padding-block: var(--space-2xs);
		padding-inline: var(--space-s);
		border-radius: 4px;
		background: var(--paper);
		color: var(--ink);
		font-size: var(--text-meta);
		font-weight: var(--weight-semibold);
		text-decoration: none;
		border: 1px solid var(--paper);
		transition: background-color 0.15s ease, border-color 0.15s ease;
	}

	.btn-nav-primary:visited {
		color: var(--ink);
	}

	.btn-nav-primary:hover {
		background: var(--highlight);
		border-color: var(--highlight);
		color: var(--ink);
	}

	.btn-nav-ghost {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding-block: var(--space-2xs);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		background: transparent;
		color: var(--ink-muted);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		text-decoration: none;
		border: 1px solid var(--hairline);
		cursor: pointer;
		transition: border-color 0.15s ease, color 0.15s ease;
	}

	.btn-nav-ghost:hover {
		color: var(--paper);
		border-color: var(--hairline-strong);
	}
</style>
