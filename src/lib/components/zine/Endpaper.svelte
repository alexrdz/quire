<script lang="ts">
	import { tick } from 'svelte';
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { formatIssueDate } from '$domain/issue-date';
	import type { PageShell } from './reader';

	interface Props {
		shell: PageShell;
		issue: { id: string; slug: string; date: string; timezone?: string | null; city: string; venue: string };
		artistName: string;
		artistSlug: string;
		signedIn: boolean;
		isScanVerified: boolean;
		/** Stamped or saved, from the load or the action that just ran. */
		stamped: boolean;
		saved: boolean;
		onSignIn: (action: 'stamp' | 'save') => void;
	}

	let { shell, issue, artistName, artistSlug, signedIn, isScanVerified, stamped, saved, onSignIn }: Props = $props();

	const date = $derived(formatIssueDate(issue.date, issue.timezone, 'long'));

	/** The claim's refusal, if any (the Stamp Window, the Scan Token, a draft Issue). */
	let stampMessage = $state('');

	/**
	 * Back from Google sign-in after tapping Claim (SPEC.md §5.5, B1-T37): claim the
	 * Stamp once, through the same form and action as a tap. The `resume` flag makes
	 * the action spend its single-use token first, so it can never claim twice.
	 */
	let stampForm: HTMLFormElement | undefined = $state();
	let resumeStarted = false;
	let resumeNext = false;
	const resumeIntent = $derived((page.data as { resumeIntent?: string | null } | undefined)?.resumeIntent ?? null);
	$effect(() => {
		if (resumeStarted || resumeIntent !== 'stamp' || !signedIn || stamped || !stampForm) return;
		resumeStarted = true;
		resumeNext = true;
		void tick().then(() => stampForm?.requestSubmit());
	});
</script>

<!--
	The Endpaper (ADR 0011): the last page. "That's the zine.", then Save and
	Stamp as two clear buttons. A claimed Stamp is a clean confirmation card,
	not an ink stamp. Then links to the Artist's page and My Stubs. Stamping
	still needs the venue scan (Scan Token) inside the Stamp Window; Save works
	anywhere, and a saved Issue can still be stamped later.
-->
<section id={shell.id} class="story-endpaper" aria-labelledby="endpaper-title">
	<div class="endpaper-body">
		<header class="endpaper-head">
			<span class="endpaper-kicker">End of Issue</span>
			<h2 id="endpaper-title" class="endpaper-title" tabindex="-1">That's the zine.</h2>
		</header>

		<div class="endpaper-stub" class:is-verified={stamped}>
			<div class="stub-top">
				<div class="stub-eyebrow">
					<span>Admit One</span>
					<span>{issue.city}</span>
				</div>
				<p class="stub-venue">{issue.venue}</p>
				<p class="stub-meta endpaper-meta">{artistName} · <time datetime={issue.date}>{date}</time></p>
			</div>

			<div class="stub-perforation" aria-hidden="true"></div>

			<div class="stub-bottom">
				{#if stamped}
					<div class="stamped-card" role="status">
						<span class="stamped-check" aria-hidden="true">
							<svg viewBox="0 0 24 24" class="endpaper-icon"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
						</span>
						<div class="stamped-text">
							<strong class="stamped-title">Stamped</strong>
							<span class="stamped-meta">{issue.venue} · {date}</span>
						</div>
					</div>
				{/if}

				<div class="endpaper-actions">
					{#if !stamped}
						{#if isScanVerified}
							{#if signedIn}
								<form
									method="POST"
									action="?/claimStamp"
									bind:this={stampForm}
									use:enhance={({ formData }) => {
										if (resumeNext) {
											formData.set('resume', '1');
											resumeNext = false;
										}
										stampMessage = '';
										return async ({ result, update }) => {
											if (result.type === 'failure' && result.data?.resumeSpent) return;
											if (result.type === 'failure') stampMessage = String(result.data?.error || 'Could not claim the Stamp.');
											await update();
										};
									}}
								>
									<input type="hidden" name="issueId" value={issue.id} />
									<button type="submit" class="endpaper-button is-primary">Claim your Stamp</button>
								</form>
							{:else}
								<button type="button" class="endpaper-button is-primary" onclick={() => onSignIn('stamp')}>
									Sign in to claim your Stamp
								</button>
							{/if}
							<p class="endpaper-hint">You scanned the venue's QR code, so this Issue can be stamped as attended.</p>
							{#if stampMessage}
								<p class="endpaper-error" role="alert">{stampMessage}</p>
							{/if}
						{:else}
							<span class="endpaper-button is-unavailable" aria-disabled="true" data-testid="stamp-unavailable">Stamp</span>
							<p class="endpaper-hint">Stamps are for Fans who were there: scan the QR code at the venue during the Stamp Window.</p>
						{/if}
					{/if}

					{#if stamped || saved}
						<p class="endpaper-saved" role="status">
							<svg viewBox="0 0 24 24" class="endpaper-icon" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
							In your Stubs
						</p>
					{:else if signedIn}
						<form method="POST" action="?/saveIssue" use:enhance>
							<input type="hidden" name="issueId" value={issue.id} />
							<button type="submit" class="endpaper-button is-save">Save to My Stubs</button>
						</form>
					{:else}
						<button type="button" class="endpaper-button is-save" onclick={() => onSignIn('save')}>Sign in to save</button>
					{/if}
				</div>
			</div>
		</div>

		<nav class="endpaper-links" aria-label="After the zine">
			<a href="/a/{artistSlug}" class="endpaper-link">
				<span class="endpaper-link-label">{artistName}'s page</span>
				<svg viewBox="0 0 24 24" aria-hidden="true" class="endpaper-link-arrow">
					<path d="M5 12h14m-6-6 6 6-6 6" />
				</svg>
			</a>
			<a href="/me/stubs" class="endpaper-link">
				<span class="endpaper-link-label">My Stubs</span>
				<svg viewBox="0 0 24 24" aria-hidden="true" class="endpaper-link-arrow">
					<path d="M5 12h14m-6-6 6 6-6 6" />
				</svg>
			</a>
		</nav>
	</div>
</section>

<style>
	.story-endpaper {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		overflow-x: hidden;
		overflow-y: auto;
		padding-block: var(--story-top-space) var(--story-bottom-space);
		padding-inline: var(--space-s);
		background: var(--bg-void);
		color: var(--paper);
		font-family: var(--story-font, var(--font-sans));
	}

	.endpaper-body {
		display: flex;
		flex-direction: column;
		gap: var(--space-s);
		margin-block: auto;
		inline-size: 100%;
		max-inline-size: 26rem;
		margin-inline: auto;
	}

	.endpaper-head {
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
	}

	.endpaper-kicker {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--highlight);
	}

	.endpaper-title {
		margin: 0;
		font-family: var(--story-heading-font, var(--font-display));
		font-size: var(--text-title);
		font-weight: var(--weight-regular);
		line-height: var(--leading-tight);
		letter-spacing: var(--tracking-tight);
		color: var(--paper);
	}

	.endpaper-title:focus {
		outline: none;
	}

	/* Archival dark-stock perforated ticket stub card. */
	.endpaper-stub {
		position: relative;
		display: flex;
		flex-direction: column;
		border-radius: 6px;
		border: 1px solid var(--hairline-strong);
		background: var(--bg-surface);
		overflow: hidden;
	}

	.endpaper-stub.is-verified {
		border-color: var(--highlight-border);
	}

	.stub-top {
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
		padding: var(--space-s);
	}

	.stub-eyebrow {
		display: flex;
		justify-content: space-between;
		gap: var(--space-xs);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--highlight);
	}

	.stub-venue {
		margin: 0;
		font-family: var(--story-heading-font, var(--font-display));
		font-size: var(--text-heading-sm);
		font-weight: var(--weight-regular);
		line-height: var(--leading-heading);
		letter-spacing: var(--tracking-tight);
		color: var(--paper);
		overflow-wrap: anywhere;
	}

	.stub-meta {
		margin: 0;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		color: #b4b8c2;
	}

	.stub-perforation {
		position: relative;
		block-size: 1px;
		border-block-start: 1px dashed var(--hairline-strong);
	}

	.stub-perforation::before,
	.stub-perforation::after {
		content: '';
		position: absolute;
		inset-block-start: 50%;
		inline-size: 12px;
		block-size: 12px;
		border-radius: 999px;
		background: var(--bg-void);
		border: 1px solid var(--hairline-strong);
		transform: translateY(-50%);
	}

	.stub-perforation::before {
		inset-inline-start: -7px;
	}

	.stub-perforation::after {
		inset-inline-end: -7px;
	}

	.stub-bottom {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		padding: var(--space-s);
	}

	.endpaper-error {
		margin: 0;
		font-size: var(--text-small);
		line-height: var(--leading-body);
		color: #ff9c91;
	}

	/* The Stamped confirmation inset: solid deep cyan-black surface for guaranteed AA contrast. */
	.stamped-card {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		padding: var(--space-xs);
		border-radius: 4px;
		background: #10252c;
		border: 1px solid var(--highlight-border);
	}

	.stamped-check {
		flex: none;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 2.25rem;
		block-size: 2.25rem;
		border-radius: 4px;
		background: var(--highlight);
		color: var(--bg-void);
	}

	.stamped-text {
		display: flex;
		flex-direction: column;
		gap: var(--space-4xs);
		min-inline-size: 0;
	}

	.stamped-title {
		font-family: var(--font-mono);
		font-size: var(--text-small);
		font-weight: var(--weight-bold);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--highlight);
	}

	.stamped-meta {
		font-size: var(--text-small);
		color: var(--paper);
		overflow-wrap: anywhere;
	}

	.endpaper-icon {
		inline-size: 1.125rem;
		block-size: 1.125rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.25;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.endpaper-actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-2xs);
	}

	.endpaper-actions form {
		display: contents;
	}

	.endpaper-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 100%;
		min-block-size: var(--control-size);
		padding-inline: var(--space-s);
		border: 1px solid var(--hairline-strong);
		border-radius: 4px;
		background: var(--bg-elevated);
		color: var(--paper);
		font-family: inherit;
		font-size: var(--text-ui);
		font-weight: var(--weight-semibold);
		cursor: pointer;
		transition:
			background-color 150ms ease,
			border-color 150ms ease,
			color 150ms ease;
	}

	.endpaper-button.is-primary {
		border-color: var(--highlight);
		background: var(--highlight);
		color: var(--ink);
		font-weight: var(--weight-bold);
	}

	.endpaper-button.is-save {
		border-color: var(--paper);
		background: var(--paper);
		color: var(--ink);
		font-weight: var(--weight-bold);
	}

	.endpaper-button.is-save:hover {
		border-color: var(--highlight);
		background: var(--highlight);
	}

	/* Quiet studio status inset explaining why Stamping requires venue QR scan. */
	.endpaper-button.is-unavailable {
		background: var(--bg-void);
		border-color: var(--hairline-strong);
		color: #b4b8c2;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		cursor: default;
	}

	.endpaper-hint {
		margin: 0;
		font-size: var(--text-meta);
		line-height: var(--leading-body);
		color: #b4b8c2;
	}

	.endpaper-saved {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3xs);
		min-block-size: var(--control-size);
		margin: 0;
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-semibold);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--highlight);
	}

	.endpaper-links {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: var(--space-2xs);
	}

	.endpaper-link {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3xs);
		min-inline-size: 0;
		min-block-size: var(--control-size);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		border: 1px solid var(--hairline-strong);
		background: var(--bg-surface);
		font-size: var(--text-small);
		font-weight: var(--weight-medium);
		color: var(--paper);
		text-decoration: none;
		transition:
			border-color 150ms ease,
			color 150ms ease;
	}

	.endpaper-link:hover {
		border-color: var(--highlight-border-strong);
		color: var(--highlight);
	}

	.endpaper-link-label {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.endpaper-link-arrow {
		flex: none;
		inline-size: 1rem;
		block-size: 1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.75;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.endpaper-button:focus-visible,
	.endpaper-link:focus-visible {
		outline: 2px solid var(--highlight);
		outline-offset: 2px;
	}
</style>
