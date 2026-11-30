<script lang="ts">
	import { Container, Stack, Cluster, Grid } from '$lib/components/layout';
	import { formatIssueDate } from '$domain/issue-date';

	let { data } = $props();

	const uniqueCities = $derived(
		new Set(data.stamped.map((item) => item.issue.city.trim().toLowerCase())).size
	);

	function padCount(n: number): string {
		return String(n).padStart(2, '0');
	}

	function stubSerial(index: number, total: number): string {
		return `NO. ${String(total - index).padStart(3, '0')}`;
	}

	function stubDateStamp(date: string, tz: string | null | undefined): string {
		return formatIssueDate(date, tz, 'short').toUpperCase();
	}
</script>

<svelte:head>
	<title>My Stubs — Personal Show Archive | Quire</title>
</svelte:head>

<div class="stubs-page-root">
	<!-- Minimal Studio Topbar -->
	<header class="app-topbar">
		<Container width="main" padding="none">
			<Cluster justify="between" align="center" gap="md">
				<Cluster align="baseline" gap="sm">
					<a href="/" class="brand-wordmark">Quire</a>
					<span class="eyebrow-tag">PERSONAL ARCHIVE</span>
				</Cluster>

				<Cluster align="center" gap="sm">
					<span class="viewer-name">{data.viewer.name}</span>
					<form method="POST" action="/logout" class="signout-form">
						<button type="submit" class="btn-signout-link">Sign Out</button>
					</form>
				</Cluster>
			</Cluster>
		</Container>
	</header>

	<Container as="main" width="main" padding="md" class="stubs-canvas">
		<Stack gap="2xl">
			<!-- Archive Header & Tally Strip -->
			<header class="archive-header">
				<Cluster justify="between" align="end" gap="lg">
					<Stack gap="xs">
						<span class="mono-kicker">VERIFIED ATTENDANCE &amp; SAVED ZINES</span>
						<h1 class="archive-title">My Stubs</h1>
						<p class="archive-subtitle">
							Every show you stamped at the venue, kept alongside the issues you bookmarked.
						</p>
					</Stack>

					<dl class="tally-strip">
						<div class="tally-cell">
							<dt class="tally-label">STAMPED</dt>
							<dd class="tally-value tally-highlight">{padCount(data.stamped.length)}</dd>
						</div>
						<div class="tally-cell">
							<dt class="tally-label">SAVED</dt>
							<dd class="tally-value">{padCount(data.saved.length)}</dd>
						</div>
						<div class="tally-cell">
							<dt class="tally-label">CITIES</dt>
							<dd class="tally-value">{padCount(uniqueCities)}</dd>
						</div>
					</dl>
				</Cluster>
			</header>

			<!-- STAMPED STUBS -->
			<Stack as="section" gap="lg" aria-labelledby="stamped-heading">
				<Cluster justify="between" align="baseline" gap="sm" class="section-bar">
					<Stack gap="4xs">
						<span class="mono-kicker">01 · VERIFIED AT THE VENUE</span>
						<h2 id="stamped-heading" class="section-title">
							Stamped Gig Stubs ({data.stamped.length})
						</h2>
					</Stack>
					<span class="mono-meta">QR STAMPED WITHIN 48H WINDOW</span>
				</Cluster>

				{#if data.stamped.length === 0}
					<div class="empty-archive-panel">
						<Stack gap="xs" align="start">
							<span class="mono-kicker">NO STUBS STAMPED YET</span>
							<p class="empty-copy">
								Scan the physical QR at a show during the 48-hour Stamp Window and claim your stub on the Endpaper.
							</p>
							<a href="/a/the-neon-velvet" class="btn-editorial-outline">
								Browse Sample Tour →
							</a>
						</Stack>
					</div>
				{:else}
					<div class="stubs-grid">
						{#each data.stamped as item, idx (item.issue.id)}
							<article class="archival-stub">
								<div class="stub-body">
									<Cluster justify="between" align="center" gap="xs">
										<span class="stub-date">
											{formatIssueDate(item.issue.date, item.issue.timezone, 'long')}
										</span>
										<span class="stub-seal">STAMPED</span>
									</Cluster>

									<Stack gap="3xs" class="stub-center">
										<a href="/a/{item.issue.artist.slug}" class="stub-artist">
											{item.issue.artist.displayName}
										</a>
										<h3 class="stub-venue">{item.issue.venue}</h3>
										<span class="stub-city">{item.issue.city}</span>
									</Stack>

									<Cluster justify="between" align="center" gap="xs" class="stub-footer">
										<span class="stub-serial">
											{stubSerial(idx, data.stamped.length)} · ADMIT ONE
										</span>
										<a href="/i/{item.issue.slug}" class="stub-open-link">
											Open Issue →
										</a>
									</Cluster>
								</div>

								<div class="stub-perf" aria-hidden="true"></div>

								<div
									class="stub-tear"
									style="--stub-art: {item.issue.artist.coverArtUrl
										? `linear-gradient(to bottom, rgba(10, 10, 11, 0.72), rgba(10, 10, 11, 0.92)), url('${item.issue.artist.coverArtUrl}')`
										: 'none'};"
								>
									<span class="stub-tear-code">{stubDateStamp(item.issue.date, item.issue.timezone)}</span>
									<span class="stub-tear-verified">VERIFIED</span>
								</div>
							</article>
						{/each}
					</div>
				{/if}
			</Stack>

			<!-- SAVED ISSUES -->
			<Stack as="section" gap="lg" aria-labelledby="saved-heading">
				<Cluster justify="between" align="baseline" gap="sm" class="section-bar">
					<Stack gap="4xs">
						<span class="mono-kicker">02 · BOOKMARKS</span>
						<h2 id="saved-heading" class="section-title">
							Saved Issues ({data.saved.length})
						</h2>
					</Stack>
					<span class="mono-meta">OPEN FROM ANYWHERE</span>
				</Cluster>

				{#if data.saved.length === 0}
					<div class="empty-archive-panel">
						<p class="empty-copy">
							No saved issues yet. Tap "Save to My Stubs" on any Issue's Endpaper to keep it in your reading shelf.
						</p>
					</div>
				{:else}
					<Grid min="sm" gap="md">
						{#each data.saved as item (item.issue.id)}
							<article class="saved-issue-card">
								<div
									class="saved-cover-plate"
									style="--thumb-art: {item.issue.artist.coverArtUrl
										? `linear-gradient(to bottom, rgba(10, 10, 11, 0.25), rgba(10, 10, 11, 0.92)), url('${item.issue.artist.coverArtUrl}')`
										: 'none'};"
								>
									<span class="saved-date-tag">
										{formatIssueDate(item.issue.date, item.issue.timezone, 'short')}
									</span>
								</div>

								<Stack gap="xs" align="start" class="saved-card-body">
									<a href="/a/{item.issue.artist.slug}" class="saved-artist-link">
										{item.issue.artist.displayName}
									</a>
									<h3 class="saved-venue-title">{item.issue.venue}</h3>
									<p class="saved-city-subtext">{item.issue.city}</p>
									<a href="/i/{item.issue.slug}" class="saved-open-link">
										Open Issue →
									</a>
								</Stack>
							</article>
						{/each}
					</Grid>
				{/if}
			</Stack>
		</Stack>
	</Container>
</div>

<style>
	.stubs-page-root {
		background-color: var(--bg-void);
		color: var(--paper);
		min-block-size: 100%;
	}

	.brand-wordmark {
		font-family: var(--font-display);
		font-size: var(--text-heading-sm);
		font-weight: var(--weight-regular);
		line-height: var(--leading-solid);
		color: var(--paper);
		text-decoration: none;
	}

	.eyebrow-tag,
	.mono-meta {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-wide);
		color: var(--ink-muted);
		text-transform: uppercase;
	}

	.mono-kicker {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-wide);
		color: var(--highlight);
		text-transform: uppercase;
	}

	.viewer-name {
		font-size: var(--text-meta);
		color: var(--ink-muted);
	}

	.btn-signout-link {
		display: inline-flex;
		align-items: center;
		padding-block: var(--space-compact);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		background: transparent;
		color: var(--ink-muted);
		border: 1px solid var(--hairline);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		cursor: pointer;
		transition: border-color 0.15s ease, color 0.15s ease;
	}

	.btn-signout-link:hover {
		border-color: var(--hairline-strong);
		color: var(--paper);
	}

	:global(.stubs-canvas) {
		padding-block: var(--space-xl);
	}

	/* Archive Header */
	.archive-header {
		padding-block-end: var(--space-l);
		border-block-end: 1px solid var(--hairline);
	}

	.archive-title {
		font-family: var(--font-display);
		font-size: var(--text-hero);
		font-weight: var(--weight-regular);
		line-height: var(--leading-solid);
		letter-spacing: var(--tracking-tight);
		color: var(--paper);
	}

	.archive-subtitle {
		font-size: var(--text-body);
		color: var(--ink-muted);
		max-inline-size: 48ch;
	}

	.tally-strip {
		display: grid;
		grid-template-columns: repeat(3, minmax(5.5rem, 1fr));
		border: 1px solid var(--hairline);
		border-radius: 4px;
		background: var(--bg-surface);
	}

	.tally-cell {
		padding-block: var(--space-xs);
		padding-inline: var(--space-s);
		display: flex;
		flex-direction: column;
		gap: var(--space-4xs);
	}

	.tally-cell + .tally-cell {
		border-inline-start: 1px solid var(--hairline);
	}

	.tally-label {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-label);
		color: var(--ink-muted);
	}

	.tally-value {
		font-family: var(--font-mono);
		font-size: var(--text-heading-sm);
		font-weight: var(--weight-medium);
		font-variant-numeric: tabular-nums;
		color: var(--paper);
	}

	.tally-highlight {
		color: var(--highlight);
	}

	/* Sections */
	:global(.section-bar) {
		padding-block-end: var(--space-xs);
		border-block-end: 1px solid var(--hairline);
	}

	.section-title {
		font-family: var(--font-display);
		font-size: var(--text-heading);
		font-weight: var(--weight-regular);
		line-height: var(--leading-tight);
		color: var(--paper);
	}

	.empty-archive-panel {
		padding-block: var(--space-l);
		padding-inline: var(--space-l);
		background: var(--bg-surface);
		border: 1px solid var(--hairline);
		border-radius: 4px;
	}

	.empty-copy {
		font-size: var(--text-body);
		color: var(--ink-muted);
		max-inline-size: 52ch;
	}

	.btn-editorial-outline {
		display: inline-flex;
		align-items: center;
		padding-block: var(--space-2xs);
		padding-inline: var(--space-s);
		border-radius: 4px;
		border: 1px solid var(--hairline-strong);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		color: var(--paper);
		text-decoration: none;
		transition: border-color 0.15s ease, color 0.15s ease;
	}

	.btn-editorial-outline:hover {
		border-color: var(--highlight);
		color: var(--highlight);
	}

	/* Archival Perforated Ticket Stub */
	.stubs-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 26rem), 1fr));
		gap: var(--space-l);
	}

	.archival-stub {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 1px 5.5rem;
		background: var(--bg-surface);
		border: 1px solid var(--hairline-strong);
		border-radius: 4px;
		position: relative;
		overflow: hidden;
		transition: border-color 0.2s ease, transform 0.2s ease;
	}

	.archival-stub:hover {
		border-color: var(--highlight-border-strong);
		transform: translateY(-2px);
	}

	.stub-body {
		padding-block: var(--space-m);
		padding-inline: var(--space-m);
		display: flex;
		flex-direction: column;
		gap: var(--space-s);
	}

	.stub-date,
	.stub-serial {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-label);
		color: var(--ink-muted);
		text-transform: uppercase;
	}

	.stub-seal {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-semibold);
		letter-spacing: var(--tracking-wide);
		color: var(--highlight);
		border: 1px solid var(--highlight-border);
		background: var(--highlight-soft);
		padding-block: var(--space-4xs);
		padding-inline: var(--space-2xs);
		border-radius: 2px;
	}

	.stub-artist {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-wide);
		color: var(--ink-muted);
		text-transform: uppercase;
		text-decoration: none;
	}

	.stub-artist:hover {
		color: var(--highlight);
	}

	.stub-venue {
		font-family: var(--font-display);
		font-size: var(--text-title);
		font-weight: var(--weight-regular);
		line-height: var(--leading-tight);
		color: var(--paper);
	}

	.stub-city {
		font-size: var(--text-small);
		color: var(--paper);
	}

	:global(.stub-footer) {
		margin-block-start: auto;
		padding-block-start: var(--space-xs);
		border-block-start: 1px solid var(--hairline);
	}

	.stub-open-link {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		color: var(--paper);
		text-decoration: none;
	}

	.stub-open-link:hover {
		color: var(--highlight);
	}

	.stub-perf {
		position: relative;
		background: repeating-linear-gradient(
			to bottom,
			transparent 0,
			transparent 5px,
			rgba(242, 240, 236, 0.24) 5px,
			rgba(242, 240, 236, 0.24) 10px
		);
	}

	.stub-perf::before,
	.stub-perf::after {
		content: '';
		position: absolute;
		inline-size: 16px;
		block-size: 16px;
		border-radius: 50%;
		background: var(--bg-void);
		border: 1px solid var(--hairline-strong);
		inset-inline-start: -8px;
	}

	.stub-perf::before {
		inset-block-start: -9px;
	}

	.stub-perf::after {
		inset-block-end: -9px;
	}

	.stub-tear {
		padding-block: var(--space-s);
		padding-inline: var(--space-2xs);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		align-items: center;
		text-align: center;
		background-color: #0e0e10;
		background-image: var(--stub-art, none);
		background-size: cover;
		background-position: center;
	}

	.stub-tear-code {
		font-family: var(--font-mono);
		font-size: var(--text-small);
		font-weight: var(--weight-semibold);
		color: var(--paper);
		writing-mode: vertical-rl;
		letter-spacing: var(--tracking-wide);
	}

	.stub-tear-verified {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		color: var(--highlight);
		letter-spacing: var(--tracking-label);
	}

	/* Saved Issues Cards */
	.saved-issue-card {
		background: var(--bg-surface);
		border: 1px solid var(--hairline);
		border-radius: 4px;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		transition: border-color 0.15s ease;
	}

	.saved-issue-card:hover {
		border-color: var(--hairline-strong);
	}

	.saved-cover-plate {
		block-size: 8.5rem;
		background-color: #141417;
		background-image: var(--thumb-art, none);
		background-size: cover;
		background-position: center;
		padding-block: var(--space-xs);
		padding-inline: var(--space-xs);
		display: flex;
		align-items: flex-end;
		border-block-end: 1px solid var(--hairline);
	}

	.saved-date-tag {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-label);
		color: var(--paper);
		background: rgba(10, 10, 11, 0.84);
		border: 1px solid var(--hairline-strong);
		padding-block: var(--space-4xs);
		padding-inline: var(--space-2xs);
		border-radius: 2px;
		text-transform: uppercase;
	}

	:global(.saved-card-body) {
		padding-block: var(--space-s);
		padding-inline: var(--space-s);
		flex: 1 1 auto;
	}

	.saved-artist-link {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-wide);
		color: var(--ink-muted);
		text-transform: uppercase;
		text-decoration: none;
	}

	.saved-artist-link:hover {
		color: var(--highlight);
	}

	.saved-venue-title {
		font-family: var(--font-display);
		font-size: var(--text-heading-sm);
		font-weight: var(--weight-regular);
		line-height: var(--leading-tight);
		color: var(--paper);
	}

	.saved-city-subtext {
		font-size: var(--text-small);
		color: var(--ink-muted);
	}

	.saved-open-link {
		margin-block-start: auto;
		padding-block-start: var(--space-2xs);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		color: var(--paper);
		text-decoration: none;
	}

	.saved-open-link:hover {
		color: var(--highlight);
	}

	@media (max-width: 34rem) {
		.archival-stub {
			grid-template-columns: minmax(0, 1fr);
		}

		.stub-perf,
		.stub-tear {
			display: none;
		}
	}
</style>
