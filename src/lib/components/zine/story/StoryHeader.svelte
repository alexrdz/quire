<script lang="ts">
	import { formatIssueDate } from '$domain/issue-date';
	import { initialsOf } from './context';

	/**
	 * The reader's header (ADR 0011), over the top of every page: the progress
	 * bar (one bar per segment), then the Artist's avatar, name, "City · Date",
	 * and Close, which goes to the Artist's page.
	 */
	interface Props {
		progress: Array<'done' | 'current' | 'todo'>;
		artistName: string;
		artistSlug: string;
		avatarUrl?: string | null;
		city: string;
		/** The Issue's stored YYYY-MM-DD date; shown as "Oct 12". */
		date: string;
	}

	let { progress, artistName, artistSlug, avatarUrl, city, date }: Props = $props();

	/** The cover art failed to load: show the initials tile instead of a broken image. */
	let avatarFailed = $state(false);
	let avatar: HTMLImageElement | undefined = $state();

	// Listened for here, not with onerror on <img>: Svelte server-renders that as an
	// inline handler, which the CSP refuses. A load that already failed counts too.
	$effect(() => {
		const img = avatar;
		if (!img) return;
		const fail = () => (avatarFailed = true);
		if (img.complete && img.naturalWidth === 0 && img.currentSrc) fail();
		img.addEventListener('error', fail);
		return () => img.removeEventListener('error', fail);
	});

	$effect(() => {
		// A new image gets a fresh try.
		void avatarUrl;
		avatarFailed = false;
	});
</script>

<header class="story-header">
	<ol class="story-progress" aria-hidden="true">
		{#each progress as state, i (i)}
			<li class="story-progress-bar is-{state}"></li>
		{/each}
	</ol>
	<div class="story-header-row">
		{#if avatarUrl && !avatarFailed}
			<img class="story-avatar" src={avatarUrl} alt="" bind:this={avatar} />
		{:else}
			<span class="story-avatar story-avatar-initials" aria-hidden="true">{initialsOf(artistName)}</span>
		{/if}
		<div class="story-header-text">
			<span class="story-header-name">{artistName}</span>
			<span class="story-header-meta">{city} · {formatIssueDate(date, null, 'short')}</span>
		</div>
		<a class="story-close" href="/a/{artistSlug}" aria-label="Close and go to {artistName}'s page">
			<svg viewBox="0 0 24 24" aria-hidden="true" class="story-icon">
				<path d="M6 6l12 12M18 6L6 18" />
			</svg>
		</a>
	</div>
</header>

<style>
	.story-header {
		position: absolute;
		z-index: 3;
		inset-block-start: 0;
		inset-inline: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-2xs);
		padding-block: max(var(--space-2xs), env(safe-area-inset-top)) var(--space-m);
		padding-inline: var(--space-s);
		/* Obsidian scrim: at least 78% dark behind every word so text passes AA over any cover photo. */
		background: linear-gradient(
			to bottom,
			rgba(9, 10, 13, 0.9),
			rgba(9, 10, 13, 0.78) calc(100% - var(--space-m)),
			transparent
		);
		pointer-events: none;
	}

	.story-progress {
		display: flex;
		gap: var(--space-4xs);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.story-progress-bar {
		flex: 1 1 0;
		block-size: 2px;
		border-radius: 1px;
		background: rgba(244, 245, 247, 0.24);
		transition: background-color 180ms ease;
	}

	.story-progress-bar.is-done {
		background: rgba(244, 245, 247, 0.85);
	}

	.story-progress-bar.is-current {
		background: var(--highlight);
		box-shadow: 0 0 8px rgba(75, 209, 232, 0.45);
	}

	.story-header-row {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
	}

	.story-avatar {
		flex: none;
		inline-size: 2.125rem;
		block-size: 2.125rem;
		border-radius: 4px;
		border: 1px solid var(--hairline-strong);
		object-fit: cover;
		background: var(--bg-elevated);
	}

	.story-avatar-initials {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-bold);
		color: var(--paper);
	}

	.story-header-text {
		display: flex;
		flex-direction: column;
		min-inline-size: 0;
		flex: 1 1 auto;
		line-height: var(--leading-heading);
	}

	.story-header-name,
	.story-header-meta {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
	}

	.story-header-name {
		font-size: var(--text-small);
		font-weight: var(--weight-semibold);
		color: var(--paper);
	}

	.story-header-meta {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: #d6dae2;
	}

	.story-close {
		flex: none;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: var(--control-size);
		block-size: var(--control-size);
		border-radius: 4px;
		border: 1px solid var(--hairline);
		background: rgba(9, 10, 13, 0.72);
		color: var(--paper);
		pointer-events: auto;
		transition:
			border-color 150ms ease,
			background-color 150ms ease;
	}

	.story-close:hover {
		border-color: var(--hairline-strong);
		background: rgba(24, 27, 34, 0.9);
	}

	.story-close:focus-visible {
		outline: 2px solid var(--highlight);
		outline-offset: -2px;
	}

	.story-icon {
		inline-size: 1.25rem;
		block-size: 1.25rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.75;
		stroke-linecap: round;
	}
</style>
