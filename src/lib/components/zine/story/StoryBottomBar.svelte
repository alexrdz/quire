<script lang="ts">
	/**
	 * The reader's bottom bar (ADR 0011), on every page but the Cover: the Tip
	 * pill (when the Artist has a Venmo username), the Wall with its note count,
	 * and Next. On the last page there is nothing to go on to, so Next is gone.
	 */
	interface Props {
		showTip: boolean;
		noteCount: number;
		hasNext: boolean;
		artistName: string;
		onTip: () => void;
		onWall: () => void;
		onNext: () => void;
	}

	let { showTip, noteCount, hasNext, artistName, onTip, onWall, onNext }: Props = $props();
</script>

<div class="story-bar">
	{#if showTip}
		<button type="button" class="story-pill story-tip" onclick={onTip} aria-haspopup="dialog">
			<span aria-hidden="true">Tip</span>
			<span class="visually-hidden">Tip {artistName} with Venmo</span>
		</button>
	{/if}
	<button
		type="button"
		class="story-pill story-wall"
		onclick={onWall}
		aria-haspopup="dialog"
		aria-label="The Wall, {noteCount} {noteCount === 1 ? 'note' : 'notes'}"
	>
		<svg viewBox="0 0 24 24" aria-hidden="true" class="story-bar-icon">
			<path d="M4 5h16v11H8l-4 4z" />
		</svg>
		<span aria-hidden="true">Wall</span>
		<span class="story-count" aria-hidden="true">{noteCount}</span>
	</button>
	{#if hasNext}
		<button type="button" class="story-pill story-next" onclick={onNext}>
			Next
			<svg viewBox="0 0 24 24" aria-hidden="true" class="story-bar-icon">
				<path d="M9 5l7 7-7 7" />
			</svg>
		</button>
	{/if}
</div>

<style>
	.story-bar {
		position: absolute;
		z-index: 3;
		inset-block-end: 0;
		inset-inline: 0;
		display: flex;
		align-items: center;
		gap: var(--space-2xs);
		padding-block: var(--space-xs) max(var(--space-xs), env(safe-area-inset-bottom));
		padding-inline: var(--space-s);
		background: rgba(9, 10, 13, 0.94);
		border-block-start: 1px solid var(--hairline);
		backdrop-filter: blur(12px);
	}

	.story-pill {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-3xs);
		min-block-size: var(--control-size);
		min-inline-size: var(--control-size);
		padding-inline: var(--space-s);
		border: 1px solid transparent;
		border-radius: 4px;
		font-family: inherit;
		font-size: var(--text-small);
		font-weight: var(--weight-semibold);
		line-height: var(--leading-solid);
		cursor: pointer;
		white-space: nowrap;
		transition:
			background-color 150ms ease,
			border-color 150ms ease,
			color 150ms ease;
	}

	.story-pill:focus-visible {
		outline: 2px solid var(--highlight);
		outline-offset: 2px;
	}

	/* Electric coral tip action with deep obsidian ink (~7.1:1 contrast). */
	.story-tip {
		background: var(--support);
		color: var(--bg-void);
		font-weight: var(--weight-bold);
	}

	.story-tip:hover {
		filter: brightness(1.07);
	}

	/* Opaque studio graphite button so white text passes AA over any frame behind the dock. */
	.story-wall {
		background: var(--bg-elevated);
		border-color: var(--hairline-strong);
		color: var(--paper);
	}

	.story-wall:hover {
		border-color: var(--highlight-border);
	}

	.story-count {
		min-inline-size: 1.35rem;
		padding-inline: var(--space-3xs);
		border-radius: 2px;
		background: #10252c;
		color: var(--highlight);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		line-height: var(--leading-snug);
		text-align: center;
		font-variant-numeric: tabular-nums;
	}

	.story-next {
		margin-inline-start: auto;
		background: var(--paper);
		color: var(--ink);
		font-weight: var(--weight-bold);
	}

	.story-next:hover {
		background: var(--highlight);
		color: var(--ink);
	}

	.story-bar-icon {
		inline-size: 1rem;
		block-size: 1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.75;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
