<script lang="ts">
	import { enhance } from '$app/forms';
	import { Box, Stack, Cluster, Split } from '$lib/components/layout';
	import QrCaseDisplay from '$lib/components/dashboard/QrCaseDisplay.svelte';
	import { optimizeFileInputFilesOnChange } from '$lib/utils/image-optimize';
	import PhotoPileEditor from '$lib/components/dashboard/PhotoPileEditor.svelte';
	import { MAX_PHOTOS_PER_PAGE, resolvePhotoEntries } from '$domain/photo-pile';
	import VideoRecorder from '$lib/components/dashboard/VideoRecorder.svelte';
	import { videoSubmitBlockReason, type VideoUploadStatus } from '$lib/utils/video-upload-client';

	import FeatureNotice from '$lib/components/site/FeatureNotice.svelte';
	import BookbinderPreview from '$lib/components/dashboard/BookbinderPreview.svelte';
	import { contentPageId } from '$lib/components/zine/reader';

	let { data, form } = $props();

	// The preview reloads after each save, at the page that changed (ADR 0011).
	let previewRefresh = $state(0);
	let previewJumpTo = $state<string | null>(null);
	let showQrSticker = $state(false);
	let caseDisplayOpen = $state(false);
	let newKind = $state<'text' | 'setlist' | 'photo' | 'audio' | 'video'>('text');
	// Save waits for a video's direct upload to finish (ADR 0010): one status per video page form.
	let pageVideoStatus = $state<Record<string, VideoUploadStatus>>({});
	let newVideoStatus = $state<VideoUploadStatus>('none');
	const newVideoBlock = $derived(newKind === 'video' ? videoSubmitBlockReason(newVideoStatus) : '');
	function videoBlockFor(pageId: string): string {
		return videoSubmitBlockReason(pageVideoStatus[pageId] ?? 'none');
	}

	/**
	 * Saves through the form, then reloads the preview at the page `jumpTo` names
	 * (read after the save, so an added page's index is known), or where it was.
	 */
	function refreshingPreview(jumpTo?: () => string | null) {
		return () =>
			async ({ update }: { update: () => Promise<void> }) => {
				await update();
				previewJumpTo = jumpTo?.() ?? null;
				previewRefresh += 1;
			};
	}

	const enhanceAndRefresh = refreshingPreview();

	function parsePageContent(jsonStr: string): {
		title?: string;
		body?: string;
		songs?: string[];
		imageUrl?: string;
		photos?: unknown;
		audioUrl?: string;
		videoUrl?: string;
		embedUrl?: string;
		duration?: string;
	} {
		try {
			return JSON.parse(jsonStr || '{}');
		} catch {
			return {};
		}
	}
</script>

<svelte:head>
	<title>Bookbinder: {data.issue.city} — Split-Screen Editor | Quire</title>
</svelte:head>

<div class="bookbinder-workbench" style="--accent: {data.artist.accentColor || '#4BD1E8'};">
	<!-- LEFT PANE: MODULAR BLOCK BUILDER -->
	<Stack as="main" gap="lg" class="editor-pane">
		<header class="cover-header">
			<Cluster align="center" gap="xs">
				<a href="/dashboard" class="btn-back-dashboard">← Dashboard</a>
				<span class="meta-chip meta-highlight">Desktop Bookbinder</span>
			</Cluster>
			<Cluster align="center" gap="xs">
				<button
					type="button"
					class="btn-action-accent"
					onclick={() => (showQrSticker = !showQrSticker)}
				>
					Venue QR Sticker
				</button>
				<a href="/i/{data.issue.slug}" target="_blank" class="btn-action-highlight">
					Open Live Zine ↗
				</a>
			</Cluster>
		</header>

		<Stack gap="2xs">
			<h1 class="bookbinder-title">
				Designing: {data.issue.city} @ {data.issue.venue}
			</h1>
			<p class="text-muted subtext-small">
				Edit cover metadata, lifecycle status, and bespoke zine pages. Saves update the preview on the right, which shows the Issue as Fans see it.
			</p>
		</Stack>

		{#if form?.error}
			<Box variant="subtle" padding="sm" radius="md" class="error-banner-box">
				{form.error}
			</Box>
		{/if}

		<!-- Collapsible Issue Venue QR Sticker (SPEC.md §4) -->
		{#if showQrSticker && data.issueQrSvg}
			<Box as="section" variant="raised" padding="lg" radius="lg" class="qr-card-box">
				<Cluster justify="between" align="center" gap="lg">
					<Stack gap="xs">
						<span class="text-highlight font-mono eyebrow-small">ISSUE VENUE STICKER</span>
						<h2 class="card-title">{data.issue.city} ({data.issue.date})</h2>
						<p class="text-muted subtext-small">
							Scanning this QR inside the 48-hour Stamp Window ({data.issue.timezone}) grants fans an authenticated attendance stub.
						</p>
						<Cluster gap="xs">
							<button
								type="button"
								class="btn-action-accent"
								onclick={() => (caseDisplayOpen = true)}
							>
								Full-Screen Case Display
							</button>
							<a
								href="data:image/svg+xml;utf8,{encodeURIComponent(data.issueQrSvg)}"
								download="quire-sticker-{data.issue.slug}.svg"
								class="btn-action-support"
							>
								Download Sticker SVG
							</a>
							<a
								href="/scan/{data.issue.slug}?k={data.issue.secretKey}"
								target="_blank"
								class="btn-action-highlight"
							>
								Test Scan Route ↗
							</a>
						</Cluster>
					</Stack>

					<div class="sticker-badge">
						<div class="sticker-caption">SCAN AT GIG</div>
						<div class="sticker-qr-svg">
							{@html data.issueQrSvg}
						</div>
						<div class="sticker-caption">{data.issue.city}</div>
					</div>
				</Cluster>
			</Box>
		{/if}

		<!-- Cover & Lifecycle Block -->
		<Box as="section" variant="raised" padding="lg" radius="lg" class="block-card">
			<Stack gap="md">
				<Cluster justify="between" align="center">
					<h2 class="card-title">Page 1: Cover & Issue Lifecycle</h2>
					<span class="meta-chip meta-highlight">{data.issue.status.toUpperCase()}</span>
				</Cluster>

				<form data-stack="gap:md" method="POST" action="?/save" use:enhance={refreshingPreview(() => 'page-cover')}>
					<Split ratio="1-1" gap="md" collapse="sm">
						<Stack gap="xs">
							<label for="city" class="input-label-sm">City</label>
							<input
								id="city"
								type="text"
								name="city"
								value={data.issue.city}
								required
								class="bookbinder-input"
							/>
						</Stack>

						<Stack gap="xs">
							<label for="venue" class="input-label-sm">Venue / Busking Spot</label>
							<input
								id="venue"
								type="text"
								name="venue"
								value={data.issue.venue}
								required
								class="bookbinder-input"
							/>
						</Stack>
					</Split>

					<Split ratio="1-1" gap="md" collapse="sm">
						<Stack gap="xs">
							<label for="date" class="input-label-sm">Gig Date (Updates 48h Stamp Window)</label>
							<input
								id="date"
								type="date"
								name="date"
								value={data.issue.date}
								required
								class="bookbinder-input font-mono"
							/>
						</Stack>

						<Stack gap="xs">
							<label for="status" class="input-label-sm">Issue Lifecycle Status</label>
							<select
								id="status"
								name="status"
								value={data.issue.status}
								class="bookbinder-input"
							>
								<option value="draft">Draft</option>
								<option value="published">Published (Live)</option>
								<option value="cancelled">Cancelled (Shows Cancelled Label)</option>
								<option value="archived">Archived (Hidden from Back Page, Stubs Kept)</option>
							</select>
						</Stack>
					</Split>

					<Stack gap="xs">
						<label for="coverNote" class="input-label-sm">One-Line Cover Note</label>
						<textarea
							id="coverNote"
							name="coverNote"
							rows="2"
							class="bookbinder-input"
						>{data.issue.coverNote}</textarea>
					</Stack>

					<Cluster as="label" align="center" gap="xs" class="checkbox-row">
						<input
							type="checkbox"
							name="approveFirst"
							value="true"
							checked={Boolean(data.issue.approveFirst)}
						/>
						<span class="subtext-small">
							Require artist approval before Wall notes go live on this Issue
						</span>
					</Cluster>

					<Cluster justify="end">
						<button type="submit" class="btn-action-highlight">
							Save Cover & Status
						</button>
					</Cluster>
				</form>
			</Stack>
		</Box>

		<!-- Bespoke Pages Stack (Structured Editors, Zero Raw JSON) -->
		<Stack as="section" gap="md">
			<Cluster justify="between" align="center">
				<h2 class="card-title">Bespoke Gig Pages ({data.pages.length})</h2>
				<span class="text-muted font-mono sequence-label">
					Cover → Bespoke → Master Template → Wall → Endpaper
				</span>
			</Cluster>

			{#each data.pages as page, idx}
				{@const parsed = parsePageContent(page.contentJson)}
				<Box as="article" variant="raised" padding="lg" radius="lg" class="block-card">
					<Stack gap="md">
						<Cluster justify="between" align="center">
							<span class="meta-chip meta-accent">
								Page {idx + 2}: {page.kind.toUpperCase()}
							</span>

							<Cluster align="center" gap="xs">
								{#if idx > 0}
									<form method="POST" action="?/movePage" use:enhance={enhanceAndRefresh}>
										<input type="hidden" name="pageId" value={page.id} />
										<input type="hidden" name="direction" value="up" />
										<button type="submit" class="btn-order-action" title="Move page earlier">
											↑ Up
										</button>
									</form>
								{/if}
								{#if idx + 1 < data.pages.length}
									<form method="POST" action="?/movePage" use:enhance={enhanceAndRefresh}>
										<input type="hidden" name="pageId" value={page.id} />
										<input type="hidden" name="direction" value="down" />
										<button type="submit" class="btn-order-action" title="Move page later">
											↓ Down
										</button>
									</form>
								{/if}
								<form method="POST" action="?/deletePage" use:enhance={enhanceAndRefresh}>
									<input type="hidden" name="pageId" value={page.id} />
									<button type="submit" class="btn-delete-action">
										✕ Remove
									</button>
								</form>
							</Cluster>
						</Cluster>

						<!-- Structured Block Edit Form -->
						<form
							data-stack="gap:sm"
							method="POST"
							action="?/updatePage"
							enctype="multipart/form-data"
							use:enhance={refreshingPreview(() => contentPageId(idx))}
						>
							<input type="hidden" name="pageId" value={page.id} />
							<input type="hidden" name="kind" value={page.kind} />

							{#if page.kind === 'setlist'}
								<Stack gap="xs">
									<label for="title-{page.id}" class="input-label-sm">Setlist Heading</label>
									<input
										id="title-{page.id}"
										type="text"
										name="title"
										value={parsed.title || "Tonight's Setlist"}
										class="bookbinder-input"
									/>
								</Stack>
								<Stack gap="xs">
									<label for="songs-{page.id}" class="input-label-sm">
										Songs (One per line or comma-separated)
									</label>
									<textarea
										id="songs-{page.id}"
										name="songs"
										rows="4"
										class="bookbinder-input font-mono"
									>{(parsed.songs || []).join('\n')}</textarea>
								</Stack>
							{:else if page.kind === 'photo'}
								<Stack gap="xs">
									<label for="title-{page.id}" class="input-label-sm">Photo Story Headline</label>
									<input
										id="title-{page.id}"
										type="text"
										name="title"
										value={parsed.title || 'Tour Diary'}
										class="bookbinder-input"
									/>
								</Stack>
								{#key page.contentJson}
									<PhotoPileEditor
										pageId={page.id}
										initial={resolvePhotoEntries(parsed)}
										uploadsEnabled={data.features.uploads}
										mode={data.features.mode}
									/>
								{/key}
								<Stack gap="xs">
									<label for="body-{page.id}" class="input-label-sm">Caption / Story</label>
									<textarea
										id="body-{page.id}"
										name="body"
										rows="2"
										class="bookbinder-input"
									>{parsed.body || ''}</textarea>
								</Stack>
							{:else if page.kind === 'audio'}
								<Split ratio="2-1" gap="sm" collapse="sm">
									<Stack gap="xs">
										<label for="title-{page.id}" class="input-label-sm">Track Title</label>
										<input
											id="title-{page.id}"
											type="text"
											name="title"
											value={parsed.title || 'Unreleased Demo'}
											class="bookbinder-input"
										/>
									</Stack>
									<Stack gap="xs">
										<label for="dur-{page.id}" class="input-label-sm">Duration</label>
										<input
											id="dur-{page.id}"
											type="text"
											name="duration"
											value={parsed.duration || '03:42'}
											class="bookbinder-input font-mono"
										/>
									</Stack>
								</Split>
								{#if parsed.audioUrl}
									<audio controls preload="metadata" src={parsed.audioUrl} class="editor-audio-preview"></audio>
								{/if}
								<Split ratio="1-1" gap="sm" collapse="sm">
									<Stack gap="xs">
										<label for="audio-file-{page.id}" class="input-label-sm">
											Upload Audio File (MP3, WAV, M4A, OGG)
										</label>
										<input
											id="audio-file-{page.id}"
											type="file"
											disabled={!data.features.uploads}
											name="audioFile"
											accept="audio/mpeg,audio/mp4,audio/wav,audio/ogg,audio/webm,audio/aac"
											class="bookbinder-input"
										/>
										{#if !data.features.uploads}
											<FeatureNotice feature="uploads" mode={data.features.mode} />
										{/if}
									</Stack>
									<Stack gap="xs">
										<label for="audio-url-{page.id}" class="input-label-sm">Audio URL</label>
										<input
											id="audio-url-{page.id}"
											type="text"
											name="audioUrl"
											value={parsed.audioUrl || ''}
											placeholder="https://... or /uploads/..."
											class="bookbinder-input"
										/>
									</Stack>
								</Split>
								<Stack gap="xs">
									<label for="body-{page.id}" class="input-label-sm">Recording Notes</label>
									<textarea
										id="body-{page.id}"
										name="body"
										rows="2"
										class="bookbinder-input"
									>{parsed.body || ''}</textarea>
								</Stack>
							{:else if page.kind === 'video'}
								<Stack gap="xs">
									<label for="title-{page.id}" class="input-label-sm">Video Headline</label>
									<input
										id="title-{page.id}"
										type="text"
										name="title"
										value={parsed.title || 'Live Video'}
										class="bookbinder-input"
									/>
								</Stack>
								<Stack gap="xs">
									<span class="input-label-sm">Record Live Video Note</span>
									<VideoRecorder
										orientationName="videoOrientation"
										existingVideoUrl={parsed.videoUrl || ''}
										maxDurationSeconds={60}
										onuploadstatus={(status) => (pageVideoStatus[page.id] = status)}
										uploadsEnabled={data.features.uploads}
										mode={data.features.mode}
									/>
								</Stack>
								<Stack gap="xs">
									<label for="video-url-{page.id}" class="input-label-sm">
										Or paste a YouTube, Vimeo or Bandcamp link
									</label>
									<input
										id="video-url-{page.id}"
										type="text"
										name="videoUrl"
										value={parsed.videoUrl || parsed.embedUrl || ''}
										placeholder="https://www.youtube.com/watch?v=..."
										class="bookbinder-input"
									/>
								</Stack>
								<Stack gap="xs">
									<label for="body-{page.id}" class="input-label-sm">Video Notes / Caption</label>
									<textarea
										id="body-{page.id}"
										name="body"
										rows="2"
										class="bookbinder-input"
									>{parsed.body || ''}</textarea>
								</Stack>
							{:else}
								<Stack gap="xs">
									<label for="title-{page.id}" class="input-label-sm">Page Headline</label>
									<input
										id="title-{page.id}"
										type="text"
										name="title"
										value={parsed.title || 'From the Road'}
										class="bookbinder-input"
									/>
								</Stack>
								<Stack gap="xs">
									<label for="body-{page.id}" class="input-label-sm">Story / Liner Note</label>
									<textarea
										id="body-{page.id}"
										name="body"
										rows="3"
										class="bookbinder-input"
									>{parsed.body || ''}</textarea>
								</Stack>
							{/if}

							<Stack gap="xs" align="end">
								{#if videoBlockFor(page.id)}
									<p id="video-block-{page.id}" class="video-submit-block" role="status">{videoBlockFor(page.id)}</p>
								{/if}
								<button
									type="submit"
									class="btn-action-highlight"
									disabled={Boolean(videoBlockFor(page.id))}
									aria-describedby={videoBlockFor(page.id) ? `video-block-${page.id}` : undefined}
								>
									Save Page Block
								</button>
							</Stack>
						</form>
					</Stack>
				</Box>
			{/each}

			<!-- Add Bespoke Page Form -->
			<Box as="section" variant="raised" padding="lg" radius="lg" class="block-card">
				<Stack gap="md">
					<h3 class="add-page-title">+ Add Bespoke Page Block</h3>
					<form
						data-stack="gap:sm align:start"
						method="POST"
						action="?/addPage"
						enctype="multipart/form-data"
						use:enhance={refreshingPreview(() => contentPageId(data.pages.length - 1))}
					>
						<Split ratio="1-2" gap="sm" collapse="sm" class="w-full">
							<Stack gap="xs">
								<label for="new-kind" class="input-label-sm">Page Type</label>
								<select id="new-kind" name="kind" bind:value={newKind} class="bookbinder-input">
									<option value="text">Road Story / Liner Note</option>
									<option value="setlist">Setlist</option>
									<option value="photo">Photo Story</option>
									<option value="audio">Audio Demo Track</option>
									<option value="video">Video / Embed (YouTube, Vimeo, Bandcamp)</option>
								</select>
							</Stack>

							<Stack gap="xs">
								<label for="new-title" class="input-label-sm">Page Headline</label>
								<input
									id="new-title"
									type="text"
									name="title"
									placeholder={newKind === 'setlist' ? "Tonight's Setlist" : 'From the Van'}
									class="bookbinder-input"
								/>
							</Stack>
						</Split>

						{#if newKind === 'setlist'}
							<Stack gap="xs" class="w-full">
								<label for="new-songs" class="input-label-sm">
									Setlist Songs (Comma or newline separated)
								</label>
								<textarea
									id="new-songs"
									name="songs"
									rows="3"
									placeholder="Static Bloom, Velvet Wire, Subway Static (Encore)"
									class="bookbinder-input font-mono"
								></textarea>
							</Stack>
						{:else if newKind === 'photo'}
							<Split ratio="1-1" gap="sm" collapse="sm" class="w-full">
								<Stack gap="xs">
									<label for="new-photo-file" class="input-label-sm">
										Upload Photos (select several, up to {MAX_PHOTOS_PER_PAGE})
									</label>
									<input
										id="new-photo-file"
										type="file"
										disabled={!data.features.uploads}
										name="photoFile"
										multiple
										accept="image/jpeg,image/png,image/webp,image/avif"
										onchange={optimizeFileInputFilesOnChange}
										class="bookbinder-input"
									/>
									{#if !data.features.uploads}
										<FeatureNotice feature="uploads" mode={data.features.mode} />
									{/if}
								</Stack>
								<Stack gap="xs">
									<label for="new-photo-url" class="input-label-sm">Or Photo URL</label>
									<input
										id="new-photo-url"
										type="text"
										name="imageUrl"
										placeholder="https://... or /uploads/..."
										class="bookbinder-input"
									/>
								</Stack>
							</Split>
							<Stack gap="xs" class="w-full">
								<label for="new-photo-body" class="input-label-sm">Photo Caption</label>
								<textarea
									id="new-photo-body"
									name="body"
									rows="2"
									placeholder="Soundcheck in the back room..."
									class="bookbinder-input"
								></textarea>
							</Stack>
						{:else if newKind === 'audio'}
							<Split ratio="1-1" gap="sm" collapse="sm" class="w-full">
								<Stack gap="xs">
									<label for="new-audio-file" class="input-label-sm">Upload Audio File</label>
									<input
										id="new-audio-file"
										type="file"
										disabled={!data.features.uploads}
										name="audioFile"
										accept="audio/mpeg,audio/mp4,audio/wav,audio/ogg,audio/webm,audio/aac"
										class="bookbinder-input"
									/>
									{#if !data.features.uploads}
										<FeatureNotice feature="uploads" mode={data.features.mode} />
									{/if}
								</Stack>
								<Stack gap="xs">
									<label for="new-audio-url" class="input-label-sm">Or Audio URL</label>
									<input
										id="new-audio-url"
										type="text"
										name="audioUrl"
										placeholder="https://... or /uploads/..."
										class="bookbinder-input"
									/>
								</Stack>
							</Split>
							<Stack gap="xs" class="w-full">
								<label for="new-audio-duration" class="input-label-sm">Duration</label>
								<input
									id="new-audio-duration"
									type="text"
									name="duration"
									value="03:42"
									class="bookbinder-input font-mono"
								/>
							</Stack>
							<Stack gap="xs" class="w-full">
								<label for="new-audio-body" class="input-label-sm">Recording Notes</label>
								<textarea
									id="new-audio-body"
									name="body"
									rows="2"
									placeholder="Recorded live on 4-track cassette..."
									class="bookbinder-input"
								></textarea>
							</Stack>
						{:else if newKind === 'video'}
							<Stack gap="xs" class="w-full">
								<span class="input-label-sm">Record Live Video Note</span>
								<VideoRecorder
									orientationName="videoOrientation"
									maxDurationSeconds={60}
									bind:uploadStatus={newVideoStatus}
									uploadsEnabled={data.features.uploads}
									mode={data.features.mode}
								/>
							</Stack>
							<Stack gap="xs" class="w-full">
								<label for="new-video-url" class="input-label-sm">
									Or paste a YouTube, Vimeo or Bandcamp link
								</label>
								<input
									id="new-video-url"
									type="text"
									name="videoUrl"
									placeholder="https://www.youtube.com/watch?v=..."
									class="bookbinder-input"
								/>
							</Stack>
							<Stack gap="xs" class="w-full">
								<label for="new-video-body" class="input-label-sm">Video Notes</label>
								<textarea
									id="new-video-body"
									name="body"
									rows="2"
									placeholder="Live session video or tour clip..."
									class="bookbinder-input"
								></textarea>
							</Stack>
						{:else}
							<Stack gap="xs" class="w-full">
								<label for="new-body" class="input-label-sm">Page Copy</label>
								<textarea
									id="new-body"
									name="body"
									rows="3"
									placeholder="Write local shoutouts, liner notes, or a story from the road..."
									class="bookbinder-input"
								></textarea>
							</Stack>
						{/if}

						{#if newVideoBlock}
							<p id="new-video-block" class="video-submit-block" role="status">{newVideoBlock}</p>
						{/if}
						<button
							type="submit"
							class="btn-action-highlight"
							disabled={Boolean(newVideoBlock)}
							aria-describedby={newVideoBlock ? 'new-video-block' : undefined}
						>
							+ Append Page to Zine
						</button>
					</form>
				</Stack>
			</Box>
		</Stack>
	</Stack>

	<!-- RIGHT PANE: STICKY MOBILE DEVICE PREVIEW -->
	<aside class="preview-pane">
		<BookbinderPreview slug={data.issue.slug} refresh={previewRefresh} jumpTo={previewJumpTo} />
	</aside>
</div>

{#if data.issueQrSvg}
	<QrCaseDisplay
		open={caseDisplayOpen}
		onClose={() => (caseDisplayOpen = false)}
		qrSvg={data.issueQrSvg}
		title="{data.issue.city} @ {data.issue.venue}"
		subtitle="{data.artist.displayName} · {data.issue.date}"
		urlLabel={data.issueUrl || `/i/${data.issue.slug}`}
		accentColor={data.artist.accentColor || '#4BD1E8'}
	/>
{/if}

<style>
	.bookbinder-title {
		font-family: var(--font-display);
		font-size: var(--text-heading);
		font-weight: var(--weight-regular);
		color: var(--paper);
	}

	.subtext-small {
		font-size: var(--text-body);
		line-height: var(--leading-snug);
	}

	.eyebrow-small {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-wide);
	}

	:global(.error-banner-box) {
		border-color: var(--support-border);
		color: var(--support);
		font-size: var(--text-small);
		font-weight: var(--weight-semibold);
	}

	:global(.qr-card-box) {
		border-color: var(--highlight-border-strong);
		border-radius: 4px;
	}

	:global(.block-card) {
		border-color: var(--hairline-strong);
		border-radius: 4px;
	}

	.card-title {
		font-family: var(--font-display);
		font-size: var(--text-lead);
		font-weight: var(--weight-regular);
		color: var(--paper);
	}

	.input-label-sm {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.bookbinder-input {
		inline-size: 100%;
		padding-block: var(--space-xs);
		padding-inline: var(--space-xs);
		background: var(--bg-void);
		border: 1px solid var(--hairline-strong);
		border-radius: 4px;
		color: var(--paper);
		font-size: var(--text-body);
		font-family: inherit;
	}

	.bookbinder-input:focus {
		outline: none;
		border-color: var(--highlight);
	}

	.editor-audio-preview {
		inline-size: 100%;
	}

	.font-mono {
		font-family: var(--font-mono);
	}

	:global(.checkbox-row) {
		cursor: pointer;
	}

	.sequence-label {
		font-family: var(--font-mono);
		font-size: var(--text-meta);
	}

	.add-page-title {
		font-family: var(--font-display);
		font-size: var(--text-lead);
		font-weight: var(--weight-regular);
		color: var(--highlight);
	}

	.btn-back-dashboard {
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

	.btn-back-dashboard:hover {
		border-color: var(--hairline-strong);
		color: var(--paper);
	}

	.btn-action-accent {
		display: inline-flex;
		align-items: center;
		gap: var(--space-compact);
		padding-block: var(--space-compact);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		background: var(--highlight-soft);
		color: var(--highlight);
		border: 1px solid var(--highlight-border);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		font-weight: var(--weight-medium);
		cursor: pointer;
		transition: background-color 0.15s ease;
	}

	.btn-action-accent:hover {
		background: var(--highlight-hover);
	}

	.btn-action-highlight {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-compact);
		padding-block: var(--space-2xs);
		padding-inline: var(--space-s);
		border-radius: 4px;
		background: var(--paper);
		color: var(--ink);
		border: 1px solid var(--paper);
		font-size: var(--text-meta);
		font-weight: var(--weight-semibold);
		text-decoration: none;
		cursor: pointer;
		transition: background-color 0.15s ease, border-color 0.15s ease;
	}

	.btn-action-highlight:visited {
		color: var(--ink);
	}

	.btn-action-highlight:hover:not(:disabled) {
		background: var(--highlight);
		border-color: var(--highlight);
		color: var(--ink);
	}

	.btn-action-highlight:disabled {
		opacity: 0.45;
		cursor: not-allowed;
	}

	/* Why Save is disabled: the page's video is still uploading, or failed. */
	.video-submit-block {
		margin: 0;
		font-size: var(--text-small);
		color: var(--paper);
		border-inline-start: 2px solid var(--highlight);
		padding-inline-start: var(--space-xs);
	}

	.btn-action-support {
		display: inline-flex;
		align-items: center;
		padding-block: var(--space-2xs);
		padding-inline: var(--space-s);
		border-radius: 4px;
		background: var(--support);
		color: var(--ink);
		border: 1px solid transparent;
		font-size: var(--text-meta);
		font-weight: var(--weight-bold);
		text-decoration: none;
		transition: opacity 0.15s ease;
	}

	.btn-action-support:visited {
		color: var(--ink);
	}

	.btn-action-support:hover {
		opacity: 0.9;
		color: var(--ink);
	}

	.btn-order-action {
		display: inline-flex;
		align-items: center;
		padding-block: var(--space-3xs);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		background: transparent;
		color: var(--paper);
		border: 1px solid var(--hairline-strong);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		cursor: pointer;
		transition: border-color 0.15s ease;
	}

	.btn-order-action:hover {
		border-color: var(--paper);
	}

	.btn-delete-action {
		display: inline-flex;
		align-items: center;
		padding-block: var(--space-3xs);
		padding-inline: var(--space-xs);
		border-radius: 4px;
		background: transparent;
		color: var(--ink-muted);
		border: 1px solid var(--hairline);
		font-family: var(--font-mono);
		font-size: var(--text-meta);
		cursor: pointer;
		transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
	}

	.btn-delete-action:hover {
		background: var(--support-soft);
		color: var(--support);
		border-color: var(--support-border);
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

	.meta-chip.meta-highlight,
	.meta-chip.meta-accent {
		background: var(--highlight-soft);
		border: 1px solid var(--highlight-border);
		color: var(--highlight);
	}
</style>
