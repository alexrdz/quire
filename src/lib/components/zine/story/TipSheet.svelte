<script lang="ts">
	import VenmoTipPanel from '$lib/components/tips/VenmoTipPanel.svelte';
	import BottomSheet from './BottomSheet.svelte';

	/**
	 * The tip sheet (ADR 0011) over the Venmo tip panel. The panel's logic is
	 * unchanged (ADR 0008): real venmo.com links in production, the Demo message
	 * elsewhere, and every tap reported to /api/tip-tap.
	 */
	interface Props {
		open: boolean;
		onclose: () => void;
		artistSlug: string;
		artistName: string;
		venmoUsername: string;
		issueSlug: string;
		presets: number[];
		opensVenmo: boolean;
	}

	let { open, onclose, artistSlug, artistName, venmoUsername, issueSlug, presets, opensVenmo }: Props = $props();
</script>

<BottomSheet {open} {onclose} label="Tip {artistName} with Venmo" class="tip-sheet">
	<VenmoTipPanel {artistSlug} {artistName} {venmoUsername} {issueSlug} {presets} {opensVenmo} compact />
</BottomSheet>

<style>
	/* The panel sits flat in the sheet: no card, no glass. */
	:global(.tip-sheet .venmo-tip-panel) {
		background: transparent;
		border: 0;
		padding: 0;
		padding-block: var(--space-2xs) var(--space-xs);
	}

	:global(.tip-sheet .venmo-tip-title),
	:global(.tip-sheet .venmo-tip-title + .venmo-tip-hint) {
		/* Clear of the sheet's floating close button. */
		padding-inline-end: calc(var(--control-size) + var(--space-xs));
	}

	:global(.tip-sheet .venmo-tip-title) {
		font-size: var(--text-heading-sm);
		font-family: var(--story-heading-font, var(--font-display));
		font-weight: var(--weight-regular);
		letter-spacing: var(--tracking-tight);
		color: var(--paper);
	}

	:global(.tip-sheet .venmo-tip-hint),
	:global(.tip-sheet .venmo-tip-label) {
		color: #b4b8c2;
	}

	/* Crisp architectural studio tip buttons: solid --support with deep obsidian ink (~7.1:1). */
	:global(.tip-sheet .venmo-tip-preset),
	:global(.tip-sheet .venmo-tip-go) {
		min-block-size: var(--control-size);
		border: 1px solid transparent;
		border-radius: 4px;
		background: var(--support);
		color: var(--bg-void);
		font-weight: var(--weight-bold);
	}

	:global(.tip-sheet .venmo-tip-preset) {
		font-family: var(--font-mono);
		font-size: var(--text-body);
		font-variant-numeric: tabular-nums;
	}

	:global(.tip-sheet .venmo-tip-preset:hover),
	:global(.tip-sheet .venmo-tip-preset:focus-visible),
	:global(.tip-sheet .venmo-tip-go:hover),
	:global(.tip-sheet .venmo-tip-go:focus-visible) {
		filter: brightness(1.08);
		outline: 2px solid var(--paper);
		outline-offset: 2px;
	}

	/* No amount yet: quiet architectural outline that says what it needs. */
	:global(.tip-sheet .venmo-tip-go[aria-disabled='true']) {
		opacity: 1;
		background: var(--bg-elevated);
		border-color: var(--hairline-strong);
		color: var(--paper);
		font-weight: var(--weight-semibold);
		cursor: default;
	}

	/* No native spinner arrows on "Other amount": they don't match the sheet, and typing is quicker. */
	:global(.tip-sheet .venmo-tip-input) {
		appearance: textfield;
		-moz-appearance: textfield;
		min-block-size: var(--control-size);
		border-radius: 4px;
		background: var(--bg-void);
		border: 1px solid var(--hairline-strong);
		color: var(--paper);
		font-family: var(--font-mono);
		font-variant-numeric: tabular-nums;
	}

	:global(.tip-sheet .venmo-tip-input::-webkit-inner-spin-button),
	:global(.tip-sheet .venmo-tip-input::-webkit-outer-spin-button) {
		-webkit-appearance: none;
		margin: 0;
	}

	/* A bad amount reads as an error in electric coral (passes AA on the dark sheet). */
	:global(.tip-sheet .venmo-tip-input[aria-invalid='true']) {
		border-color: var(--support);
		box-shadow: 0 0 0 1px var(--support);
	}

	:global(.tip-sheet .venmo-tip-input[aria-invalid='true'] ~ .venmo-tip-hint) {
		color: #ff9c91;
	}
</style>
