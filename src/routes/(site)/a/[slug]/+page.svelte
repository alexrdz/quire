<script lang="ts">
	import { enhance } from '$app/forms';
	import { Container, Box, Stack, Cluster, Grid } from '$lib/components/layout';
	import { formatIssueDate } from '$domain/issue-date';

	import FeatureNotice from '$lib/components/site/FeatureNotice.svelte';
	import VenmoTipPanel from '$lib/components/tips/VenmoTipPanel.svelte';

	let { data, form } = $props();

	let authDrawerOpen = $state(false);
	let noteBody = $state('');
	let wallMessage = $state('');

	/** Tip buttons show only when the Artist has a Venmo username (ADR 0008). */
	const showTips = $derived(Boolean(data.artist.venmoUsername) && !data.isArtistClosed);
</script>

<svelte:head>
	<title>{data.artist.displayName} — Artist Archive | Quire</title>
</svelte:head>

<div class="artist-page-root" style="--accent: {data.artist.accentColor || '#4BD1E8'};">
	<!-- Minimal Studio Topbar -->
	<header class="app-topbar">
		<Container width="main" padding="none">
			<Cluster justify="between" align="center" gap="md">
				<Cluster align="baseline" gap="sm">
					<a href="/" class="brand-wordmark">Quire</a>
					<span class="eyebrow-tag">ARTIST ARCHIVE</span>
				</Cluster>

				<Cluster align="center" gap="xs">
					<a href="/me/stubs" class="btn-nav-ghost">My Stubs</a>
					{#if data.viewer}
						<form method="POST" action="/logout" class="signout-form">
							<input type="hidden" name="redirectTo" value="/a/{data.artist.slug}" />
							<button type="submit" class="btn-nav-ghost">
								Sign Out ({data.viewer.name})
							</button>
						</form>
					{:else}
						<button type="button" class="btn-nav-primary" onclick={() => (authDrawerOpen = true)}>
							Fan Sign In
						</button>
					{/if}
				</Cluster>
			</Cluster>
		</Container>
	</header>

	<Container as="main" width="main" padding="md" class="artist-page-canvas">
		<Stack gap="2xl">
			<!-- Artist Editorial Hero -->
			<Stack
				as="section"
				gap="lg"
				class="artist-hero-banner"
				style="--cover-art: {data.artist.coverArtUrl
					? `linear-gradient(to bottom, rgba(9, 10, 13, 0.58), rgba(9, 10, 13, 0.96)), url('${data.artist.coverArtUrl}')`
					: 'none'};"
			>
				<Cluster justify="between" align="center" gap="sm">
					<Cluster align="center" gap="xs">
						<span class="mono-kicker">PERMANENT ARTIST HUB</span>
						{#if data.artist.verified}
							<span class="meta-chip meta-highlight">Verified Artist</span>
						{/if}
					</Cluster>

					{#if showTips}
						<a href="#tip" class="btn-hero-support">Tip {data.artist.displayName} with Venmo</a>
					{/if}
				</Cluster>

				{#if data.isArtistClosed}
					<Box variant="subtle" padding="md" radius="sm" class="closed-artist-banner">
						<Stack gap="3xs">
							<span class="meta-chip meta-support">ACCOUNT CLOSED</span>
							<p class="artist-closed-copy">
								This artist has left Quire. Past issues remain archived in read-only mode for fans who collected Stubs.
							</p>
						</Stack>
					</Box>
				{/if}

				<Stack gap="xs">
					<h1 class="artist-name-title">{data.artist.displayName}</h1>
					{#if data.artist.bio}
						<p class="artist-bio-text">{data.artist.bio}</p>
					{/if}
				</Stack>

				{#if data.links.length > 0}
					<Cluster gap="xs" class="links-cluster">
						{#each data.links as link}
							<a
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								class="btn-artist-link"
							>
								{link.label} ↗
							</a>
						{/each}
					</Cluster>
				{/if}

				{#if showTips && data.artist.venmoUsername}
					<div id="tip">
						<VenmoTipPanel
							artistSlug={data.artist.slug}
							artistName={data.artist.displayName}
							venmoUsername={data.artist.venmoUsername}
							issueSlug={null}
							presets={data.tipPresets}
							opensVenmo={data.features.tipsOpenVenmo}
						/>
					</div>
				{/if}
			</Stack>

			<!-- All Issues Grouped by Month -->
			<Stack as="section" gap="lg">
				<Cluster justify="between" align="baseline" gap="sm" class="section-bar">
					<Stack gap="4xs">
						<span class="mono-kicker">01 · SHOW ARCHIVE</span>
						<h2 class="section-title">Tour Zines</h2>
					</Stack>
					<span class="mono-meta">CITY-BY-CITY SHOW CAPSULES</span>
				</Cluster>

				{#if data.isArtistClosed}
					<div class="empty-panel">
						This artist has left Quire.
					</div>
				{:else if data.groupedIssues.length === 0}
					<div class="empty-panel">
						No published issues yet.
					</div>
				{:else}
					<Stack gap="lg">
						{#each data.groupedIssues as group, idx (group.key)}
							<details open={idx === 0} class="month-accordion">
								<summary class="month-accordion-summary">
									<span class="group-month-heading">{group.month}</span>
									<span class="month-count-badge">
										{group.issues.length} {group.issues.length === 1 ? 'show' : 'shows'}
									</span>
								</summary>

								<div class="month-accordion-body">
									<Grid min="sm" gap="md">
										{#each group.issues as issue (issue.id)}
											<a href="/i/{issue.slug}" class="issue-card">
												<Stack gap="md" class="issue-card-inner">
													<Stack gap="xs">
														<Cluster justify="between" align="center" gap="xs">
															<span class="issue-date-mono">
																{formatIssueDate(issue.date, issue.timezone, 'long')}
															</span>
															{#if issue.status === 'cancelled'}
																<span class="meta-chip meta-support">Cancelled</span>
															{:else}
																<span class="meta-chip meta-highlight">Issue</span>
															{/if}
														</Cluster>

														<h3 class="issue-venue-title">{issue.venue}</h3>
														<span class="issue-city-sub">{issue.city}</span>

														{#if issue.coverNote}
															<p class="issue-note-snippet">"{issue.coverNote}"</p>
														{/if}
													</Stack>

													<Cluster justify="between" align="center" gap="xs" class="issue-card-footer">
														<span class="issue-contents-meta">SETLIST · PHOTOS · WALL</span>
														<span class="issue-open-cta">Read Tour Zine →</span>
													</Cluster>
												</Stack>
											</a>
										{/each}
									</Grid>
								</div>
							</details>
						{/each}
					</Stack>
				{/if}
			</Stack>

			<!-- GENERAL WALL (SPEC.md §5.3 & §5.5) -->
			<Stack as="section" gap="lg" id="general-wall">
				<Cluster justify="between" align="baseline" gap="sm" class="section-bar">
					<Stack gap="4xs">
						<span class="mono-kicker">02 · GUESTBOOK</span>
						<h2 class="section-title">General Wall</h2>
					</Stack>
					<span class="mono-meta">PUBLIC NOTES · NO LINKS OR PHONE NUMBERS</span>
				</Cluster>

				<div class="wall-composer-panel">
					{#if data.isArtistClosed}
						<p class="subtext-muted">
							This artist has left Quire. The General Wall is preserved in read-only mode.
						</p>
					{:else if data.viewer}
						<form
							data-stack="gap:sm"
							method="POST"
							action="?/submitNote"
							use:enhance={() => {
								return async ({ result, update }) => {
									if (result.type === 'success') {
										noteBody = '';
										wallMessage =
											result.data?.status === 'pending'
												? 'Note submitted for artist approval.'
												: 'Your note is live on the General Wall.';
									} else if (result.type === 'failure') {
										wallMessage = String(result.data?.error || 'Could not post note.');
									}
									await update();
								};
							}}
						>
							<input type="hidden" name="artistId" value={data.artist.id} />
							<textarea
								name="body"
								bind:value={noteBody}
								placeholder="Leave a message on {data.artist.displayName}'s General Wall..."
								rows="2"
								maxlength="250"
								required
								class="wall-textarea"
							></textarea>
							<Cluster justify="between" align="center">
								<span class="mono-meta">{250 - noteBody.length} characters left</span>
								<button type="submit" class="btn-wall-post">
									Post Note →
								</button>
							</Cluster>
						</form>
					{:else}
						<Stack gap="sm">
							<textarea
								bind:value={noteBody}
								placeholder="Type your note to {data.artist.displayName}..."
								rows="2"
								maxlength="250"
								class="wall-textarea"
							></textarea>
							<Cluster justify="between" align="center">
								<span class="mono-meta">{250 - noteBody.length} characters left</span>
								<button
									type="button"
									class="btn-wall-post"
									onclick={() => (authDrawerOpen = true)}
								>
									Sign in with Google to Post →
								</button>
							</Cluster>
						</Stack>
					{/if}

					{#if wallMessage || form?.error}
						<p class="feedback-msg">{wallMessage || form?.error}</p>
					{/if}
				</div>

				<Stack gap="sm">
					{#if data.generalNotes.length === 0}
						<div class="empty-panel">
							No notes on the General Wall yet. Leave the first one.
						</div>
					{:else}
						{#each data.generalNotes as note}
							<Stack as="article" gap="xs" class="note-card">
								<Cluster justify="between" align="center">
									<Cluster align="center" gap="xs">
										<div class="note-avatar">
											{note.author?.name ? note.author.name[0] : 'F'}
										</div>
										<span class="note-author">{note.author?.name || 'Fan'}</span>
									</Cluster>

									{#if data.viewer && !data.isArtistClosed}
										<form method="POST" action="?/flagNote" use:enhance>
											<input type="hidden" name="noteId" value={note.id} />
											<button type="submit" class="btn-flag-note">
												Flag
											</button>
										</form>
									{/if}
								</Cluster>

								<p class="note-body-copy">{note.body}</p>

								{#if note.replies && note.replies.length > 0}
									<Stack gap="3xs" class="artist-reply">
										<span class="reply-label">
											{data.artist.displayName} · Artist
										</span>
										<p class="reply-copy">{note.replies[0].body}</p>
									</Stack>
								{/if}
							</Stack>
						{/each}
					{/if}
				</Stack>
			</Stack>
		</Stack>
	</Container>
</div>

<!-- BOTTOM-SHEET AUTH DRAWER -->
{#if authDrawerOpen}
	<div class="drawer-backdrop">
		<Stack gap="md" class="glass-drawer bottom-sheet-modal" role="dialog" aria-modal="true" aria-label="Fan Sign In">
			<div class="drawer-handle"></div>
			<Cluster justify="between" align="center">
				<Stack gap="3xs">
					<span class="mono-kicker">FAN IDENTITY</span>
					<h3 class="drawer-title">Sign in with Google</h3>
				</Stack>
				<button type="button" class="btn-drawer-close" onclick={() => (authDrawerOpen = false)}>
					Close
				</button>
			</Cluster>

			<p class="subtext-muted">
				Sign in to post on {data.artist.displayName}’s Wall and access your collected gig stubs.
			</p>

			{#if form?.fanSignInError}
				<p class="feature-notice" role="alert">{form.fanSignInError}</p>
			{/if}
			{#if data.features.fanSignIn}
				<form method="POST" action="?/googleAuth" use:enhance>
					<button type="submit" class="google-sheet-btn">
						Continue with Google
					</button>
				</form>
			{:else}
				<FeatureNotice feature="fanSignIn" mode={data.features.mode} />
			{/if}
		</Stack>
	</div>
{/if}

<style>
	.artist-page-root {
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

	:global(.artist-page-canvas) {
		padding-block: var(--space-xl);
	}

	:global(.artist-hero-banner) {
		background-color: var(--bg-surface);
		background-image: var(--cover-art, none);
		background-size: cover;
		background-position: center;
		border: 1px solid var(--hairline-strong);
		border-radius: 4px;
		padding-block: var(--space-m-xl);
		padding-inline: var(--space-m-xl);
	}

	.artist-name-title {
		font-family: var(--font-display);
		font-size: var(--text-hero);
		font-weight: var(--weight-regular);
		line-height: var(--leading-solid);
		letter-spacing: var(--tracking-tight);
		color: var(--paper);
	}

	.artist-bio-text {
		font-size: var(--text-lead);
		line-height: var(--leading-snug);
		max-inline-size: 58ch;
		color: var(--ink-muted);
	}

	:global(.links-cluster) {
		padding-block-start: var(--space-3xs);
	}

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

	.subtext-muted {
		font-size: var(--text-body);
		color: var(--ink-muted);
	}

	.empty-panel {
		padding-block: var(--space-l);
		padding-inline: var(--space-l);
		background: var(--bg-surface);
		border: 1px solid var(--hairline);
		border-radius: 4px;
		color: var(--ink-muted);
	}

	/* Month Accordion */
	.month-accordion {
		border-block-end: 1px solid var(--hairline);
		padding-block-end: var(--space-md);
	}

	.month-accordion-summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		min-block-size: 2.75rem;
		padding-block: var(--space-2xs);
		padding-inline: var(--space-3xs);
		cursor: pointer;
		list-style: none;
	}

	.month-accordion-summary::-webkit-details-marker {
		display: none;
	}

	.month-accordion-summary::after {
		content: '+';
		font-family: var(--font-mono);
		font-size: var(--text-ui);
		color: var(--ink-muted);
	}

	.month-accordion[open] > .month-accordion-summary::after {
		content: '−';
		color: var(--highlight);
	}

	.group-month-heading {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-semibold);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--highlight);
	}

	.month-count-badge {
		margin-inline-start: auto;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		color: var(--ink-muted);
	}

	.month-accordion-body {
		padding-block-start: var(--space-sm);
	}

	/* Editorial Issue Cards */
	.issue-card {
		display: flex;
		flex-direction: column;
		background: var(--bg-surface);
		border: 1px solid var(--hairline-strong);
		border-radius: 4px;
		padding-block: var(--space-m);
		padding-inline: var(--space-m);
		text-decoration: none;
		transition: border-color 0.15s ease, transform 0.15s ease;
	}

	.issue-card:hover,
	.issue-card:focus-visible {
		border-color: var(--highlight-border-strong);
		transform: translateY(-2px);
	}

	:global(.issue-card-inner) {
		flex: 1 1 auto;
	}

	.issue-date-mono {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-label);
		color: var(--ink-muted);
		text-transform: uppercase;
	}

	.issue-venue-title {
		font-family: var(--font-display);
		font-size: var(--text-heading-sm);
		font-weight: var(--weight-regular);
		line-height: var(--leading-tight);
		color: var(--paper);
	}

	.issue-city-sub {
		font-size: var(--text-small);
		color: var(--ink-muted);
	}

	.issue-note-snippet {
		font-size: var(--text-small);
		line-height: var(--leading-snug);
		color: var(--ink-muted);
	}

	:global(.issue-card-footer) {
		margin-block-start: auto;
		padding-block-start: var(--space-xs);
		border-block-start: 1px solid var(--hairline);
	}

	.issue-contents-meta {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		color: var(--ink-muted);
	}

	.issue-open-cta {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		color: var(--paper);
	}

	.issue-card:hover .issue-open-cta {
		color: var(--highlight);
	}

	/* Wall */
	.wall-composer-panel {
		padding-block: var(--space-m);
		padding-inline: var(--space-m);
		background: var(--bg-surface);
		border: 1px solid var(--hairline-strong);
		border-radius: 4px;
	}

	.wall-textarea {
		inline-size: 100%;
		background: var(--bg-void);
		border: 1px solid var(--hairline-strong);
		border-radius: 4px;
		color: var(--paper);
		padding-block: var(--space-xs);
		padding-inline: var(--space-xs);
		font-size: var(--text-body);
		resize: none;
	}

	.feedback-msg {
		font-size: var(--text-small);
		color: var(--highlight);
		margin-block-start: var(--space-2xs);
	}

	.note-body-copy {
		font-size: var(--text-body);
		line-height: var(--leading-body);
		color: var(--paper);
	}

	.reply-label {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		color: var(--highlight);
	}

	.reply-copy {
		font-size: var(--text-small);
		color: var(--paper);
	}

	/* Bottom Sheet Drawer */
	.drawer-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(9, 10, 13, 0.78);
		backdrop-filter: blur(4px);
		z-index: 100;
		display: flex;
		align-items: flex-end;
		justify-content: center;
	}

	:global(.bottom-sheet-modal) {
		inline-size: 100%;
		max-inline-size: 32rem;
		padding-block: var(--space-m);
		padding-inline: var(--space-m);
		border-radius: 16px 16px 0 0;
	}

	.drawer-handle {
		inline-size: 2.5rem;
		block-size: 0.25rem;
		background: var(--hairline-strong);
		border-radius: 4px;
		margin-inline: auto;
	}

	.drawer-title {
		font-family: var(--font-display);
		font-size: var(--text-heading-sm);
		font-weight: var(--weight-regular);
		color: var(--paper);
	}

	.google-sheet-btn {
		inline-size: 100%;
		block-size: 2.9rem;
		background: var(--paper);
		color: var(--ink);
		font-weight: var(--weight-semibold);
		font-size: var(--text-ui);
		border: none;
		border-radius: 4px;
		cursor: pointer;
	}

	.google-sheet-btn:hover {
		background: var(--highlight);
	}

	/* Studio Buttons & Badges */
	.btn-nav-ghost {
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
		text-decoration: none;
		cursor: pointer;
		transition: border-color 0.15s ease, color 0.15s ease;
	}

	.btn-nav-ghost:hover {
		border-color: var(--hairline-strong);
		color: var(--paper);
	}

	.btn-nav-primary {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding-block: var(--space-compact);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		background: var(--paper);
		color: var(--ink);
		border: 1px solid var(--paper);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-semibold);
		cursor: pointer;
		transition: background-color 0.15s ease, border-color 0.15s ease;
	}

	.btn-nav-primary:hover {
		background: var(--highlight);
		border-color: var(--highlight);
	}

	.btn-hero-support {
		display: inline-flex;
		text-decoration: none;
		align-items: center;
		justify-content: center;
		padding-block: var(--space-2xs);
		padding-inline: var(--space-s);
		border-radius: 4px;
		background: var(--support);
		color: var(--ink);
		border: 1px solid transparent;
		font-size: var(--text-small);
		font-weight: var(--weight-bold);
		cursor: pointer;
		transition: opacity 0.15s ease;
	}

	.btn-hero-support:visited {
		color: var(--ink);
	}

	.btn-hero-support:hover {
		opacity: 0.9;
	}

	.btn-artist-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-compact);
		padding-block: var(--space-compact);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		background: rgba(9, 10, 13, 0.72);
		color: var(--paper);
		border: 1px solid var(--hairline-strong);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		text-decoration: none;
		transition: border-color 0.15s ease, color 0.15s ease;
	}

	.btn-artist-link:hover {
		border-color: var(--highlight-border-strong);
		color: var(--highlight);
	}

	.btn-wall-post {
		display: inline-flex;
		align-items: center;
		padding-block: var(--space-2xs);
		padding-inline: var(--space-s);
		border-radius: 4px;
		background: var(--paper);
		color: var(--ink);
		border: none;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-semibold);
		cursor: pointer;
		transition: background-color 0.15s ease;
	}

	.btn-wall-post:hover {
		background: var(--highlight);
	}

	.btn-flag-note {
		display: inline-flex;
		align-items: center;
		padding-block: var(--space-3xs);
		padding-inline: var(--space-2xs);
		border-radius: 4px;
		background: transparent;
		color: var(--ink-muted);
		border: 1px solid var(--hairline);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		cursor: pointer;
		transition: border-color 0.15s ease, color 0.15s ease;
	}

	.btn-flag-note:hover {
		border-color: var(--support-border);
		color: var(--support);
	}

	.btn-drawer-close {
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
	}

	.btn-drawer-close:hover {
		color: var(--paper);
		border-color: var(--hairline-strong);
	}

	.meta-chip {
		display: inline-flex;
		align-items: center;
		padding-block: var(--space-4xs);
		padding-inline: var(--space-2xs);
		border-radius: 2px;
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		font-family: var(--font-mono);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
	}

	.meta-chip.meta-highlight {
		background: var(--highlight-soft);
		border: 1px solid var(--highlight-border);
		color: var(--highlight);
	}

	.meta-chip.meta-support {
		background: var(--support-soft);
		border: 1px solid var(--support-border);
		color: var(--support);
	}

	:global(.closed-artist-banner) {
		border-color: var(--support-border);
	}

	.artist-closed-copy {
		margin: 0;
		color: var(--paper);
		font-size: var(--text-ui);
		line-height: var(--leading-body);
	}
</style>
