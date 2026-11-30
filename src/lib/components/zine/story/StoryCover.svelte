<script lang="ts">
	import TipPresetButtons from '$lib/components/tips/TipPresetButtons.svelte';
	import { formatIssueDate } from '$domain/issue-date';
	import { getStoryNav } from './context';

	/**
	 * The Cover (ADR 0011): the cover art full-bleed behind a scrim, the Artist's
	 * name large, then venue, city and date, the Cover note, the tip amounts as
	 * pills (tip-first, decision 4), and "Open tonight's zine".
	 */
	interface Props {
		artist: { slug: string; displayName: string; coverArtUrl?: string | null; venmoUsername?: string | null };
		issue: {
			slug: string;
			date: string;
			timezone?: string | null;
			city: string;
			venue: string;
			status: string;
			coverNote?: string | null;
		};
		signedIn: boolean;
		isScanVerified: boolean;
		isArtistClosed: boolean;
		showTips: boolean;
		tipPresets: number[];
		/** `features.tipsOpenVenmo`: true only in production. */
		tipsOpenVenmo: boolean;
		onSignIn: () => void;
	}

	let { artist, issue, signedIn, isScanVerified, isArtistClosed, showTips, tipPresets, tipsOpenVenmo, onSignIn }: Props =
		$props();

	const nav = getStoryNav();
	const status = $derived(
		issue.status === 'cancelled'
			? 'Cancelled'
			: issue.status === 'draft'
				? 'Draft'
				: issue.status === 'archived'
					? 'Archived'
					: null
	);
</script>

<section id="page-cover" class="story-cover" aria-labelledby="story-cover-title">
	{#if artist.coverArtUrl}
		<img class="story-cover-art" src={artist.coverArtUrl} alt="" />
	{/if}

	<div class="story-cover-scroll">
	<div class="story-cover-body" data-scrim>
		{#if status || isScanVerified}
			<div class="story-badges">
				{#if status}
					<span class="story-badge">{status}</span>
				{/if}
				{#if isScanVerified}
					<span class="story-badge story-badge-highlight">Attended Stamp Eligible</span>
				{/if}
			</div>
		{/if}

		<p class="story-cover-meta">
			<span>{issue.venue}</span>
			<span class="story-cover-dot" aria-hidden="true">·</span>
			<span>{issue.city}</span>
			<span class="story-cover-dot" aria-hidden="true">·</span>
			<time datetime={issue.date}>{formatIssueDate(issue.date, issue.timezone, 'long')}</time>
		</p>

		<h1 id="story-cover-title" class="story-cover-title" tabindex="-1">{artist.displayName}</h1>

		{#if issue.coverNote}
			<p class="story-cover-note">{issue.coverNote}</p>
		{/if}

		{#if isArtistClosed}
			<p class="story-cover-closed">This artist has left Quire. This issue is preserved in read-only archive mode.</p>
		{/if}

		{#if showTips && artist.venmoUsername}
			<!-- Tip-first (decision 4): each button is the real Venmo link, one tap from the Cover. -->
			<div class="story-cover-tips">
				<div class="story-tips-head">
					<span class="story-tips-kicker">Direct Tip · Venmo</span>
					<button type="button" class="story-tip-other" aria-haspopup="dialog" onclick={() => nav.openTip()}>
						Other amount
					</button>
				</div>
				<TipPresetButtons
					artistSlug={artist.slug}
					artistName={artist.displayName}
					venmoUsername={artist.venmoUsername}
					issueSlug={issue.slug}
					presets={tipPresets}
					opensVenmo={tipsOpenVenmo}
					buttonClass="story-tip-pill"
					class="story-cover-tip-pills"
					label="Tip {artist.displayName} with Venmo"
				/>
			</div>
		{/if}

		<button type="button" class="story-open" onclick={() => nav.next()}>
			<span>Open tonight's zine</span>
			<svg viewBox="0 0 24 24" aria-hidden="true" class="story-open-icon">
				<path d="M5 12h14m-6-6 6 6-6 6" />
			</svg>
		</button>

		<p class="story-cover-account">
			{#if signedIn}
				<a href="/me/stubs" class="story-text-link">My Stubs</a>
			{:else}
				<button type="button" class="story-text-link" onclick={onSignIn}>Fan sign in</button>
			{/if}
		</p>
	</div>
	</div>
</section>

<style>
	.story-cover {
		position: absolute;
		inset: 0;
		overflow: hidden;
		background: var(--bg-void);
		color: var(--paper);
	}

	/* The words scroll over the art when they are taller than the screen; the art stays put. */
	.story-cover-scroll {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding-block-start: var(--story-top-space);
	}

	.story-cover-art {
		position: absolute;
		inset: 0;
		inline-size: 100%;
		block-size: 100%;
		object-fit: cover;
		filter: saturate(0.92) contrast(1.04);
	}

	/* Deep obsidian editorial scrim: 86% dark behind every word so text passes AA over any image. */
	.story-cover-body {
		position: relative;
		margin-block-start: auto;
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		padding-block: var(--space-m) max(var(--space-s), env(safe-area-inset-bottom));
		padding-inline: var(--space-s);
		background-color: rgba(9, 10, 13, 0.88);
		border-block-start: 1px solid rgba(244, 245, 247, 0.1);
	}

	.story-cover-body::before {
		content: '';
		position: absolute;
		inset-inline: 0;
		inset-block-end: 100%;
		block-size: 42dvh;
		background: linear-gradient(to top, rgba(9, 10, 13, 0.88), rgba(9, 10, 13, 0.35) 50%, transparent);
		pointer-events: none;
	}

	.story-badges {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3xs);
	}

	.story-badge {
		padding-block: var(--space-4xs);
		padding-inline: var(--space-2xs);
		border-radius: 2px;
		border: 1px solid var(--hairline-strong);
		background: var(--bg-elevated);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-semibold);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--paper);
	}

	.story-badge-highlight {
		background: #10252c;
		border-color: var(--highlight-border);
		color: var(--highlight);
	}

	.story-cover-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-3xs);
		margin: 0;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: #d6dae2;
	}

	.story-cover-dot {
		color: var(--highlight);
	}

	.story-cover-title {
		margin: 0;
		font-family: var(--story-heading-font, var(--font-display));
		font-size: var(--text-display);
		font-weight: var(--weight-regular);
		line-height: var(--leading-solid);
		letter-spacing: var(--tracking-tight);
		color: var(--paper);
		overflow-wrap: anywhere;
	}

	.story-cover-title:focus {
		outline: none;
	}

	.story-cover-note {
		margin: 0;
		max-inline-size: 60ch;
		padding-inline-start: var(--space-xs);
		border-inline-start: 2px solid var(--highlight-border);
		font-size: var(--text-ui);
		line-height: var(--leading-body);
		color: #e4e7ed;
	}

	.story-cover-closed {
		margin: 0;
		padding-block: var(--space-2xs);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		border: 1px solid var(--support-border);
		background: #241414;
		font-size: var(--text-small);
		color: var(--paper);
	}

	.story-cover-tips {
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
		margin-block-start: var(--space-3xs);
		padding-block-start: var(--space-xs);
		border-block-start: 1px solid var(--hairline);
	}

	.story-tips-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs);
	}

	.story-tips-kicker {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: #c8cdd6;
	}

	.story-cover-tips :global(.story-cover-tip-pills) {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-2xs);
	}

	/* Architectural electric coral tip buttons matching TipSheet and BottomBar (~7.1:1 contrast). */
	.story-cover-tips :global(.story-tip-pill) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-block-size: var(--control-size);
		min-inline-size: var(--control-size);
		padding-block: 0;
		padding-inline: var(--space-xs);
		border: 1px solid transparent;
		border-radius: 4px;
		background: var(--support);
		color: var(--bg-void);
		font-family: var(--font-mono);
		font-size: var(--text-ui);
		font-weight: var(--weight-bold);
		font-variant-numeric: tabular-nums;
		text-decoration: none;
		cursor: pointer;
		transition: filter 150ms ease;
	}

	.story-cover-tips :global(.story-tip-pill:hover) {
		filter: brightness(1.08);
	}

	.story-cover-tips :global(.venmo-tip-message) {
		margin: 0;
		font-size: var(--text-small);
		color: var(--highlight);
	}

	.story-tip-other {
		display: inline-flex;
		align-items: center;
		min-block-size: var(--control-size);
		min-inline-size: var(--control-size);
		padding-inline: var(--space-3xs);
		border: 0;
		background: transparent;
		color: #d6dae2;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		text-decoration: underline;
		text-decoration-color: var(--hairline-strong);
		text-underline-offset: 0.25em;
		cursor: pointer;
	}

	.story-tip-other:hover {
		color: var(--highlight);
	}

	.story-open {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs);
		min-block-size: var(--control-size);
		margin-block-start: var(--space-3xs);
		padding-inline: var(--space-s);
		border: 0;
		border-radius: 4px;
		background: var(--paper);
		color: var(--ink);
		font-family: inherit;
		font-size: var(--text-ui);
		font-weight: var(--weight-bold);
		letter-spacing: var(--tracking-normal);
		cursor: pointer;
		transition:
			background-color 150ms ease,
			transform 150ms ease;
	}

	.story-open:hover {
		background: var(--highlight);
	}

	.story-open-icon {
		inline-size: 1.125rem;
		block-size: 1.125rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.story-cover-account {
		margin: 0;
		text-align: center;
	}

	.story-text-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-block-size: var(--control-size);
		padding-inline: var(--space-s);
		border: 0;
		background: transparent;
		color: #d0d4dc;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		text-decoration: none;
		cursor: pointer;
	}

	.story-text-link:hover {
		color: var(--highlight);
	}

	.story-cover-tips :global(.story-tip-pill:focus-visible),
	.story-tip-other:focus-visible,
	.story-open:focus-visible,
	.story-text-link:focus-visible {
		outline: 2px solid var(--highlight);
		outline-offset: 2px;
	}
</style>
