<script lang="ts">
	import { enhance } from '$app/forms';
	import { Cover, Center, Box, Stack, Cluster } from '$lib/components/layout';

	import FeatureNotice from '$lib/components/site/FeatureNotice.svelte';

	let { data, form } = $props();

	const isConfirmMode = $derived(data.mode === 'confirm');
	const activeError = $derived(form?.error ?? data.tokenError);
</script>

<svelte:head>
	<title>{isConfirmMode ? 'Set New Password' : 'Reset Band Password'} | Quire</title>
</svelte:head>

<Cover padding="lg" height={25} class="reset-page-canvas">
	<Center max="sm" padding="none" data-cover-main class="reset-center-wrapper">
		<Stack gap="md">
			<Cluster justify="between" align="center">
				<a href="/login" class="btn-back-link">← Back to Sign In</a>
			</Cluster>

			<Box variant="raised" padding="xl" radius="lg" class="reset-card-shell">
				<Stack gap="lg">
					<Stack as="header" gap="xs" align="center">
						<span class="text-highlight font-mono reset-brand">QUIRE</span>
						<h1 class="reset-title">
							{isConfirmMode ? 'Choose a New Password' : 'Reset Band Password'}
						</h1>
						<p class="text-muted reset-subtext">
							{#if isConfirmMode}
								Enter a new shared password for your artist account.
							{:else}
								Enter your band's shared email and we will send a password reset link.
							{/if}
						</p>
					</Stack>

					{#if activeError}
						<Box padding="sm" radius="md" class="reset-error-box">
							{activeError}
						</Box>
					{/if}

					{#if form?.sent && form?.message}
						<Box padding="md" radius="md" class="reset-success-box">
							<Stack gap="xs">
								<p class="reset-success-text">{form.message}</p>
								<a href="/login" class="text-highlight reset-return-link">
									Return to Artist Sign In
								</a>
							</Stack>
						</Box>
					{:else if isConfirmMode}
						<form data-stack="gap:md" method="POST" action="?/confirm" use:enhance>
							<input type="hidden" name="token" value={data.token} />

							<Stack gap="xs">
								<label for="newPassword" class="reset-label">New Password</label>
								<input
									id="newPassword"
									type="password"
									name="newPassword"
									required
									minlength="8"
									autocomplete="new-password"
									placeholder="At least 8 characters"
									class="reset-input"
								/>
							</Stack>

							<Stack gap="xs">
								<label for="confirmPassword" class="reset-label">Confirm New Password</label>
								<input
									id="confirmPassword"
									type="password"
									name="confirmPassword"
									required
									minlength="8"
									autocomplete="new-password"
									placeholder="Re-enter new password"
									class="reset-input"
								/>
							</Stack>

							<button type="submit" class="btn-reset-submit">
								Update Band Password
							</button>
						</form>
					{:else}
						<form data-stack="gap:md" method="POST" action="?/request" use:enhance>
							<Stack gap="xs">
								<label for="email" class="reset-label">Band Shared Email</label>
								<input
									id="email"
									type="email"
									name="email"
									required
									autocomplete="email"
									value={form?.email ?? ''}
									placeholder="band@example.com"
									class="reset-input"
								/>
							</Stack>

							{#if !data.features.email}
								<FeatureNotice feature="email" mode={data.features.mode} />
							{/if}
							<button type="submit" class="btn-reset-submit" disabled={!data.features.email}>
								Send Reset Link
							</button>
						</form>
					{/if}

					{#if isConfirmMode && activeError}
						<Cluster justify="center" gap="xs" class="reset-footer-links">
							<a href="/login/reset" class="text-highlight reset-return-link">
								Request a fresh reset link
							</a>
						</Cluster>
					{/if}
				</Stack>
			</Box>
		</Stack>
	</Center>
</Cover>

<style>
	:global(.reset-page-canvas) {
		background-color: var(--bg-void);
	}

	:global(.reset-center-wrapper) {
		inline-size: 100%;
	}

	:global(.reset-card-shell) {
		background-color: var(--bg-surface);
		border-color: var(--hairline-strong);
		border-radius: 4px;
	}

	.reset-brand {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		letter-spacing: var(--tracking-display);
		font-weight: var(--weight-medium);
		color: var(--highlight);
	}

	.reset-title {
		font-family: var(--font-display);
		font-size: var(--text-title);
		font-weight: var(--weight-regular);
		line-height: var(--leading-tight);
		color: var(--paper);
		letter-spacing: var(--tracking-snug);
		text-align: center;
	}

	.reset-subtext {
		font-size: var(--text-body);
		text-align: center;
		color: var(--ink-muted);
	}

	:global(.reset-error-box) {
		background: var(--support-soft);
		border-color: var(--support-border);
		color: var(--paper);
		font-size: var(--text-small);
	}

	:global(.reset-success-box) {
		background: var(--highlight-soft);
		border-color: var(--highlight-border);
		color: var(--paper);
		font-size: var(--text-ui);
	}

	.reset-success-text {
		margin: 0;
		line-height: var(--leading-body);
	}

	.reset-return-link {
		font-size: var(--text-small);
		font-weight: var(--weight-semibold);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.reset-label {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.reset-input {
		inline-size: 100%;
		padding-block: var(--space-xs);
		padding-inline: var(--space-s);
		background: var(--bg-void);
		border: 1px solid var(--hairline-strong);
		border-radius: 4px;
		color: var(--paper);
		font-size: var(--text-body);
	}

	.reset-input:focus {
		outline: none;
		border-color: var(--highlight);
	}

	.btn-back-link {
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
		transition: border-color 0.15s ease, color 0.15s ease;
	}

	.btn-back-link:hover {
		border-color: var(--hairline-strong);
		color: var(--paper);
	}

	.btn-reset-submit {
		inline-size: 100%;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding-block: var(--space-xs);
		padding-inline: var(--space-m);
		border-radius: 4px;
		background: var(--paper);
		color: var(--ink);
		border: 1px solid var(--paper);
		font-size: var(--text-ui);
		font-weight: var(--weight-semibold);
		cursor: pointer;
		transition: background-color 0.15s ease, border-color 0.15s ease;
	}

	.btn-reset-submit:hover:not(:disabled) {
		background: var(--highlight);
		border-color: var(--highlight);
	}

	.btn-reset-submit:disabled {
		opacity: 0.45;
		cursor: not-allowed;
	}

	:global(.reset-footer-links) {
		padding-block-start: var(--space-sm);
		border-block-start: 1px solid var(--hairline);
	}
</style>
