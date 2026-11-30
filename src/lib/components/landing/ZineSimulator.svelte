<script lang="ts">
  import { Stack, Cluster } from "$lib/components/layout";

  type TabId = "audio" | "photo" | "notes" | "wall";

  const TABS: readonly { id: TabId; label: string }[] = [
    { id: "audio", label: "Track" },
    { id: "photo", label: "Photo" },
    { id: "notes", label: "Notes" },
    { id: "wall", label: "Wall" },
  ];

  const PHOTOS = [
    {
      src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80",
      alt: "The Neon Velvet onstage during soundcheck in Brooklyn",
      location: "BABY'S ALL RIGHT · 19:40",
      caption: "Amp tube blew ten minutes before doors. Borrowed a Twin Reverb from the opener and never looked back.",
    },
    {
      src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
      alt: "Analog synth rig and patch cables before the show",
      location: "GREEN ROOM · 20:15",
      caption: "Tape delay warmed up and setlist taped to the floor monitors.",
    },
    {
      src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
      alt: "Crowd silhouette under warm stage lights",
      location: "ENCORE · 23:05",
      caption: "Sold-out Tuesday in Williamsburg. Thank you for singing the bridge back to us.",
    },
  ];

  const SETLIST = [
    { num: "01", title: "Static Over Williamsburg" },
    { num: "02", title: "Glass Highway" },
    { num: "03", title: "Velvet Delay (Tape Cut)" },
    { num: "04", title: "Studio Session 04 (Unreleased)" },
    { num: "05", title: "Late Train to Bedford" },
  ];

  const ENCORE = [
    { num: "06", title: "Last Call at Baby's" },
  ];

  let activeTab = $state<TabId>("audio");
  let isPlaying = $state(false);
  let isStamped = $state(true);
  let photoIndex = $state(0);
  let photoFlipped = $state(false);
  let showTipDrawer = $state(false);
  let showCommentDrawer = $state(false);
  let tipAmount = $state(10);
  let customTip = $state("");
  let newCommentText = $state("");
  let toastMessage = $state<{ title: string; desc: string } | null>(null);
  let toastTimeout: ReturnType<typeof setTimeout> | null = null;

  let comments = $state([
    {
      id: 1,
      author: "maya_r",
      initials: "MR",
      wasThere: true,
      time: "2h ago",
      text: "Caught the late set at Baby's. That unreleased track in the middle of the setlist floored the whole room.",
      reply: {
        author: "The Neon Velvet",
        time: "1h ago",
        text: "Appreciate you staying past midnight. Pressing the rough mix to 7-inch this fall.",
      },
    },
    {
      id: 2,
      author: "devon_k",
      initials: "DK",
      wasThere: true,
      time: "4h ago",
      text: "Scanned the sticker on the merch crate before the encore. Finally a ticket stub I won't lose in a coat pocket.",
      reply: null,
    },
  ]);

  const activeIndex = $derived(TABS.findIndex((t) => t.id === activeTab));
  const currentPhoto = $derived(PHOTOS[photoIndex]);

  function triggerToast(title: string, desc: string) {
    if (toastTimeout) clearTimeout(toastTimeout);
    toastMessage = { title, desc };
    toastTimeout = setTimeout(() => {
      toastMessage = null;
    }, 3200);
  }

  function togglePlay() {
    isPlaying = !isPlaying;
    if (isPlaying) {
      triggerToast("Playing Demo Bounce", "Studio Session 04 (Rough Bridge Mix) — 03:42");
    }
  }

  function toggleStamp() {
    isStamped = !isStamped;
    if (isStamped) {
      triggerToast("Stub Stamped", "Verified attendance added to My Stubs — Baby's All Right, Brooklyn.");
    }
  }

  function nextPhoto() {
    photoFlipped = false;
    photoIndex = (photoIndex + 1) % PHOTOS.length;
  }

  function handlePresetTip(amount: number) {
    tipAmount = amount;
    customTip = "";
  }

  function handleCustomTipChange(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    customTip = val;
    const parsed = parseFloat(val);
    if (!Number.isNaN(parsed) && parsed > 0) {
      tipAmount = parsed;
    }
  }

  function submitTip() {
    showTipDrawer = false;
    triggerToast(
      "Opens Venmo",
      `In a real Issue, this opens Venmo prefilled for $${tipAmount} to The Neon Velvet. Quire takes no cut.`
    );
  }

  function submitComment() {
    if (!newCommentText.trim()) return;
    comments = [
      {
        id: Date.now(),
        author: "you",
        initials: "YO",
        wasThere: isStamped,
        time: "Just now",
        text: newCommentText.trim(),
        reply: null,
      },
      ...comments,
    ];
    newCommentText = "";
    showCommentDrawer = false;
    activeTab = "wall";
    triggerToast("Signed the Wall", "Your note is live on tonight's Brooklyn issue.");
  }
</script>

<div class="simulator-stage">
  <div class="phone-frame" aria-label="Interactive show-night capsule preview">
    <!-- Stories-style segmented progress bar -->
    <div class="story-segments" role="presentation">
      {#each TABS as tab, idx (tab.id)}
        <span
          class="story-segment"
          data-state={idx < activeIndex ? "done" : idx === activeIndex ? "active" : "upcoming"}
        ></span>
      {/each}
    </div>

    <!-- Minimal editorial issue header -->
    <Cluster as="header" justify="between" align="center" gap="xs" nowrap class="capsule-header">
      <Stack gap="none" class="capsule-identity">
        <span class="capsule-artist">The Neon Velvet</span>
        <span class="capsule-meta">BABY'S ALL RIGHT · OCT 12</span>
      </Stack>
      <span class="capsule-issue-tag">NO. 014</span>
    </Cluster>

    <!-- Section Switcher -->
    <Cluster
      as="nav"
      distributeEqually
      gap="3xs"
      class="capsule-tabs"
      aria-label="Zine Sections"
    >
      {#each TABS as tab (tab.id)}
        <button
          type="button"
          class="capsule-tab-btn"
          class:active={activeTab === tab.id}
          aria-pressed={activeTab === tab.id}
          onclick={() => (activeTab = tab.id)}
        >
          {tab.label}
        </button>
      {/each}
    </Cluster>

    <!-- Main Page Viewport -->
    <div class="capsule-viewport">
      {#if activeTab === "audio"}
        <article class="card-page card-audio">
          <div class="audio-art-backdrop" aria-hidden="true"></div>
          <Stack justify="between" gap="md" class="card-audio-inner">
            <Cluster justify="between" align="center" gap="xs">
              <span class="mono-kicker">UNRELEASED BOUNCE</span>
              <span class="mono-duration">03:42</span>
            </Cluster>

            <Stack gap="sm" class="audio-bottom-block">
              <Stack gap="3xs">
                <span class="mono-track-label">RECORDED AT SOUNDCHECK</span>
                <h3 class="card-headline">Studio Session 04</h3>
                <p class="card-subcopy">Rough bridge mix — live room mic + Prophet 6.</p>
              </Stack>

              <div class="studio-player">
                <Cluster align="center" gap="sm" nowrap>
                  <button
                    type="button"
                    class="play-btn"
                    onclick={togglePlay}
                    aria-label={isPlaying ? "Pause audio preview" : "Play audio preview"}
                  >
                    {#if isPlaying}
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <rect x="6" y="5" width="4" height="14" />
                        <rect x="14" y="5" width="4" height="14" />
                      </svg>
                    {:else}
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <polygon points="7 5 19 12 7 19" />
                      </svg>
                    {/if}
                  </button>

                  <Stack gap="3xs" class="player-track-wrap">
                    <div class="waveform-strip" class:playing={isPlaying} aria-hidden="true">
                      <span class="wave-bar bar-1"></span>
                      <span class="wave-bar bar-2"></span>
                      <span class="wave-bar bar-3"></span>
                      <span class="wave-bar bar-4"></span>
                      <span class="wave-bar bar-5"></span>
                      <span class="wave-bar bar-6"></span>
                      <span class="wave-bar bar-7"></span>
                      <span class="wave-bar bar-8"></span>
                      <span class="wave-bar bar-9"></span>
                      <span class="wave-bar bar-10"></span>
                      <span class="wave-bar bar-11"></span>
                      <span class="wave-bar bar-12"></span>
                    </div>
                    <Cluster justify="between" align="center" class="player-times">
                      <span>{isPlaying ? "01:29" : "00:00"}</span>
                      <span>24-BIT DEMO</span>
                    </Cluster>
                  </Stack>
                </Cluster>
              </div>
            </Stack>
          </Stack>
        </article>
      {:else if activeTab === "photo"}
        <article class="card-page card-photo">
          <Stack gap="sm" class="card-photo-inner">
            <Cluster justify="between" align="center" gap="xs">
              <span class="mono-kicker">ROLL 01 · SOUNDCHECK</span>
              <span class="mono-duration">0{photoIndex + 1} / 0{PHOTOS.length}</span>
            </Cluster>

            <button
              type="button"
              class="polaroid-stage-card"
              class:is-flipped={photoFlipped}
              onclick={() => (photoFlipped = !photoFlipped)}
              aria-label={photoFlipped ? "Flip polaroid back to photo" : "Flip polaroid to read note"}
            >
              {#if !photoFlipped}
                <div class="polaroid-photo-frame">
                  <img src={currentPhoto.src} alt={currentPhoto.alt} />
                </div>
                <Cluster justify="between" align="center" gap="xs" nowrap class="polaroid-foot">
                  <span class="polaroid-loc">{currentPhoto.location}</span>
                  <span class="polaroid-flip-hint">Flip</span>
                </Cluster>
              {:else}
                <Stack justify="between" gap="md" class="polaroid-back">
                  <span class="polaroid-loc">{currentPhoto.location}</span>
                  <p class="polaroid-note">"{currentPhoto.caption}"</p>
                  <span class="polaroid-flip-hint">Tap for front</span>
                </Stack>
              {/if}
            </button>

            <Stack gap="3xs">
              <Cluster justify="between" align="center" gap="xs" nowrap>
                <h3 class="card-headline card-headline-compact">Backstage Polaroids</h3>
                <button type="button" class="btn-next-shot" onclick={nextPhoto}>
                  Next shot
                </button>
              </Cluster>
              <p class="card-subcopy">Tap the print for the note, or deal the next frame.</p>
            </Stack>
          </Stack>
        </article>
      {:else if activeTab === "notes"}
        <article class="card-page card-notes">
          <Stack gap="sm" class="card-notes-inner">
            <Cluster justify="between" align="center" gap="xs">
              <span class="mono-kicker">TONIGHT'S SETLIST</span>
              <span class="mono-duration">DOORS 20:00</span>
            </Cluster>

            <h3 class="card-headline card-headline-compact">Brooklyn Night One</h3>

            <div class="notes-scrollable-area">
              <ol class="setlist-rows">
                {#each SETLIST as song (song.num)}
                  <li class="setlist-row">
                    <span class="setlist-num">{song.num}</span>
                    <span class="setlist-title">{song.title}</span>
                  </li>
                {/each}
              </ol>

              <div class="encore-divider">
                <span>ENCORE</span>
              </div>

              <ol class="setlist-rows" start={6}>
                {#each ENCORE as song (song.num)}
                  <li class="setlist-row">
                    <span class="setlist-num">{song.num}</span>
                    <span class="setlist-title">{song.title}</span>
                  </li>
                {/each}
              </ol>

              <p class="liner-note">
                Printed and stamped at the merch table. Scan within 48 hours of doors to lock this night into your stub collection.
              </p>
            </div>
          </Stack>
        </article>
      {:else}
        <article class="card-page card-wall">
          <Stack gap="sm" class="card-wall-inner">
            <Cluster justify="between" align="center" gap="xs">
              <h3 class="card-headline card-headline-compact">Show Wall</h3>
              <button
                type="button"
                class="btn-sign-wall"
                onclick={() => (showCommentDrawer = true)}
              >
                Sign Wall
              </button>
            </Cluster>

            <div class="wall-feed">
              {#each comments as comment (comment.id)}
                <div class="wall-entry">
                  <Cluster justify="between" align="center" gap="xs">
                    <Cluster align="center" gap="2xs">
                      <span class="wall-avatar">{comment.initials}</span>
                      <span class="wall-handle">{comment.author}</span>
                      {#if comment.wasThere}
                        <span class="wall-verified">WAS THERE</span>
                      {/if}
                    </Cluster>
                    <span class="wall-time">{comment.time}</span>
                  </Cluster>
                  <p class="wall-body">{comment.text}</p>
                  {#if comment.reply}
                    <div class="wall-reply">
                      <span class="wall-reply-label">{comment.reply.author} · Artist</span>
                      <p class="wall-reply-body">{comment.reply.text}</p>
                    </div>
                  {/if}
                </div>
              {/each}
            </div>
          </Stack>
        </article>
      {/if}
    </div>

    <!-- Bottom Action Bar: Stamp Stub (Primary Hook) + 1-Tap Tip (Secondary) -->
    <Cluster justify="between" align="center" gap="xs" class="capsule-footer">
      <button
        type="button"
        class="btn-stamp-toggle"
        class:is-stamped={isStamped}
        aria-pressed={isStamped}
        onclick={toggleStamp}
      >
        <span class="stamp-dot" aria-hidden="true"></span>
        <span>{isStamped ? "Stamped · #0142" : "Claim Stub"}</span>
      </button>

      <button
        type="button"
        class="btn-tip-trigger"
        onclick={() => (showTipDrawer = true)}
      >
        1-Tap Tip
      </button>
    </Cluster>

    <!-- Tip Bottom Sheet -->
    {#if showTipDrawer}
      <div class="sheet-backdrop" role="dialog" aria-modal="true" aria-labelledby="sim-tip-title">
        <div class="sheet-panel">
          <Stack gap="sm">
            <Cluster justify="between" align="center" gap="xs">
              <Stack gap="none">
                <span class="mono-kicker">DIRECT VENMO</span>
                <h4 id="sim-tip-title" class="sheet-heading">Support The Neon Velvet</h4>
              </Stack>
              <button
                type="button"
                class="sheet-close"
                onclick={() => (showTipDrawer = false)}
              >
                Close
              </button>
            </Cluster>

            <p class="sheet-copy">
              Opens Venmo prefilled with the artist's handle. Quire takes no cut and never touches the money.
            </p>

            <Cluster gap="2xs" class="tip-presets">
              {#each [3, 5, 10, 20] as amt (amt)}
                <button
                  type="button"
                  class="tip-preset-btn"
                  class:selected={tipAmount === amt && !customTip}
                  onclick={() => handlePresetTip(amt)}
                >
                  ${amt}
                </button>
              {/each}
            </Cluster>

            <label class="tip-custom-wrap">
              <span class="visually-hidden">Custom tip amount in dollars</span>
              <input
                type="number"
                min="2"
                max="500"
                step="1"
                placeholder="Other amount ($2–$500)"
                value={customTip}
                oninput={handleCustomTipChange}
                class="tip-custom-input"
              />
            </label>

            <button type="button" class="sheet-submit-btn" onclick={submitTip}>
              Open Venmo · ${tipAmount}
            </button>
          </Stack>
        </div>
      </div>
    {/if}

    <!-- Comment Bottom Sheet -->
    {#if showCommentDrawer}
      <div class="sheet-backdrop" role="dialog" aria-modal="true" aria-labelledby="sim-wall-title">
        <div class="sheet-panel">
          <Stack gap="sm">
            <Cluster justify="between" align="center" gap="xs">
              <h4 id="sim-wall-title" class="sheet-heading">Sign Tonight's Wall</h4>
              <button
                type="button"
                class="sheet-close"
                onclick={() => (showCommentDrawer = false)}
              >
                Close
              </button>
            </Cluster>

            <textarea
              rows="3"
              placeholder="Leave a note for the band from tonight's show..."
              bind:value={newCommentText}
              class="wall-textarea"
            ></textarea>

            <button
              type="button"
              class="sheet-submit-btn"
              disabled={!newCommentText.trim()}
              onclick={submitComment}
            >
              Post to Wall
            </button>
          </Stack>
        </div>
      </div>
    {/if}

    <!-- Live Status Toast -->
    {#if toastMessage}
      <div class="capsule-toast" role="status" aria-live="polite">
        <strong class="toast-title">{toastMessage.title}</strong>
        <span class="toast-desc">{toastMessage.desc}</span>
      </div>
    {/if}
  </div>
</div>

<style>
  .simulator-stage {
    inline-size: 100%;
    max-inline-size: 24.5rem;
    margin-inline: auto;
  }

  .phone-frame {
    position: relative;
    inline-size: 100%;
    min-block-size: 37rem;
    background: var(--bg-surface);
    border: 1px solid var(--hairline-strong);
    border-radius: 18px;
    padding-block: var(--space-xs);
    padding-inline: var(--space-xs);
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    box-shadow: 0 28px 64px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(242, 240, 236, 0.08);
    overflow: hidden;
  }

  /* Stories Progress Segments */
  .story-segments {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--space-3xs);
  }

  .story-segment {
    block-size: 2px;
    border-radius: 2px;
    background: rgba(242, 240, 236, 0.16);
    transition: background-color 0.2s ease;
  }

  .story-segment[data-state="done"] {
    background: rgba(242, 240, 236, 0.55);
  }

  .story-segment[data-state="active"] {
    background: var(--highlight);
  }

  /* Issue Header */
  :global(.capsule-header) {
    padding-block-end: var(--space-3xs);
    border-block-end: 1px solid var(--hairline);
  }

  :global(.capsule-identity) {
    min-inline-size: 0;
  }

  .capsule-artist {
    font-family: var(--font-display);
    font-size: var(--text-lead);
    line-height: var(--leading-tight);
    color: var(--paper);
  }

  .capsule-meta {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-label);
    color: var(--ink-muted);
    text-transform: uppercase;
  }

  .capsule-issue-tag {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--highlight);
    border: 1px solid var(--highlight-border);
    padding-block: var(--space-4xs);
    padding-inline: var(--space-2xs);
    border-radius: 2px;
    white-space: nowrap;
  }

  /* Section Tabs */
  :global(.capsule-tabs) {
    background: var(--bg-void);
    border: 1px solid var(--hairline);
    border-radius: 6px;
    padding-block: var(--space-4xs);
    padding-inline: var(--space-4xs);
  }

  .capsule-tab-btn {
    background: transparent;
    border: 1px solid transparent;
    border-radius: 4px;
    padding-block: var(--space-compact);
    padding-inline: var(--space-2xs);
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    font-weight: var(--weight-medium);
    letter-spacing: var(--tracking-label);
    text-transform: uppercase;
    color: var(--ink-muted);
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }

  .capsule-tab-btn:hover {
    color: var(--paper);
  }

  .capsule-tab-btn.active {
    background: var(--bg-elevated);
    border-color: var(--hairline-strong);
    color: var(--paper);
  }

  /* Main Viewport & Cards */
  .capsule-viewport {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    min-inline-size: 0;
  }

  .card-page {
    position: relative;
    flex: 1 1 auto;
    min-block-size: 23rem;
    border-radius: 10px;
    border: 1px solid var(--hairline);
    background: var(--bg-void);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .mono-kicker {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    font-weight: var(--weight-medium);
    letter-spacing: var(--tracking-wide);
    color: var(--highlight);
    text-transform: uppercase;
  }

  .mono-duration,
  .mono-track-label {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-label);
    color: var(--ink-muted);
    text-transform: uppercase;
  }

  .card-headline {
    font-family: var(--font-display);
    font-size: var(--text-heading);
    font-weight: var(--weight-regular);
    line-height: var(--leading-tight);
    color: var(--paper);
    letter-spacing: var(--tracking-snug);
  }

  .card-headline-compact {
    font-size: var(--text-heading-sm);
  }

  .card-subcopy {
    font-size: var(--text-small);
    line-height: var(--leading-snug);
    color: var(--ink-muted);
  }

  /* Track Card */
  .card-audio {
    background-color: #0e0e10;
  }

  .audio-art-backdrop {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to bottom, rgba(10, 10, 11, 0.55) 0%, rgba(10, 10, 11, 0.35) 38%, rgba(10, 10, 11, 0.96) 78%),
      url("https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80");
    background-size: cover;
    background-position: center;
    filter: grayscale(25%) contrast(1.06);
  }

  :global(.card-audio-inner) {
    position: relative;
    z-index: 1;
    flex: 1 1 auto;
    padding-block: var(--space-s);
    padding-inline: var(--space-s);
  }

  :global(.audio-bottom-block) {
    margin-block-start: auto;
  }

  .studio-player {
    background: rgba(10, 10, 11, 0.85);
    border: 1px solid var(--hairline-strong);
    border-radius: 8px;
    padding-block: var(--space-xs);
    padding-inline: var(--space-xs);
  }

  .play-btn {
    flex: none;
    inline-size: 2.75rem;
    block-size: 2.75rem;
    border-radius: 50%;
    border: none;
    background: var(--paper);
    color: var(--ink);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.15s ease, background-color 0.15s ease;
  }

  .play-btn:hover {
    background: var(--highlight);
    transform: scale(1.03);
  }

  .play-btn svg {
    inline-size: 1.15rem;
    block-size: 1.15rem;
  }

  :global(.player-track-wrap) {
    flex: 1 1 auto;
    min-inline-size: 0;
  }

  .waveform-strip {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: end;
    gap: var(--space-4xs);
    block-size: 1.5rem;
  }

  .wave-bar {
    background: rgba(242, 240, 236, 0.28);
    border-radius: 1px;
    transition: background-color 0.2s ease, transform 0.25s ease;
  }

  .bar-1 { block-size: 40%; }
  .bar-2 { block-size: 75%; }
  .bar-3 { block-size: 55%; }
  .bar-4 { block-size: 95%; }
  .bar-5 { block-size: 65%; }
  .bar-6 { block-size: 45%; }
  .bar-7 { block-size: 85%; }
  .bar-8 { block-size: 60%; }
  .bar-9 { block-size: 35%; }
  .bar-10 { block-size: 70%; }
  .bar-11 { block-size: 50%; }
  .bar-12 { block-size: 30%; }

  .waveform-strip.playing .wave-bar:nth-child(-n + 6) {
    background: var(--highlight);
  }

  .waveform-strip.playing .wave-bar {
    animation: studioPulse 1.1s ease-in-out infinite alternate;
  }

  .waveform-strip.playing .wave-bar:nth-child(odd) {
    animation-delay: 0.22s;
  }

  @keyframes studioPulse {
    from { transform: scaleY(0.65); }
    to { transform: scaleY(1); }
  }

  :global(.player-times) {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--ink-muted);
  }

  /* Photo Polaroid Card */
  :global(.card-photo-inner) {
    flex: 1 1 auto;
    padding-block: var(--space-s);
    padding-inline: var(--space-s);
  }

  .polaroid-stage-card {
    inline-size: 100%;
    background: #17171a;
    border: 1px solid var(--hairline-strong);
    border-radius: 4px;
    padding-block: var(--space-2xs);
    padding-inline: var(--space-2xs);
    text-align: start;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: var(--space-2xs);
    transition: border-color 0.2s ease, transform 0.2s ease;
  }

  .polaroid-stage-card:hover {
    border-color: var(--highlight-border-strong);
  }

  .polaroid-photo-frame {
    inline-size: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: var(--bg-void);
    border-radius: 2px;
  }

  .polaroid-photo-frame img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    display: block;
    filter: contrast(1.04);
  }

  :global(.polaroid-foot) {
    padding-inline: var(--space-4xs);
  }

  .polaroid-loc {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-label);
    color: var(--ink-muted);
  }

  .polaroid-flip-hint {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--highlight);
  }

  :global(.polaroid-back) {
    min-block-size: 12.5rem;
    padding-block: var(--space-s);
    padding-inline: var(--space-s);
    background: #121214;
    border: 1px dashed var(--hairline-strong);
    border-radius: 2px;
  }

  .polaroid-note {
    font-family: var(--font-display);
    font-style: italic;
    font-size: var(--text-lead);
    line-height: var(--leading-snug);
    color: var(--paper);
  }

  .btn-next-shot {
    flex: none;
    background: transparent;
    border: 1px solid var(--hairline-strong);
    border-radius: 4px;
    padding-block: var(--space-2xs);
    padding-inline: var(--space-xs);
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--paper);
    cursor: pointer;
    white-space: nowrap;
  }

  .btn-next-shot:hover {
    border-color: var(--highlight);
    color: var(--highlight);
  }

  /* Notes / Setlist Card */
  :global(.card-notes-inner) {
    flex: 1 1 auto;
    padding-block: var(--space-s);
    padding-inline: var(--space-s);
    min-block-size: 0;
    min-inline-size: 0;
  }

  .notes-scrollable-area {
    flex: 1 1 auto;
    max-block-size: 17rem;
    min-inline-size: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding-inline-end: var(--space-3xs);
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
  }

  .setlist-rows {
    list-style: none;
    display: flex;
    flex-direction: column;
    min-inline-size: 0;
  }

  .setlist-row {
    display: flex;
    align-items: baseline;
    gap: var(--space-xs);
    padding-block: var(--space-2xs);
    border-block-end: 1px solid var(--hairline);
    min-inline-size: 0;
  }

  .setlist-num {
    flex: none;
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--ink-muted);
    font-variant-numeric: tabular-nums;
  }

  .setlist-title {
    min-inline-size: 0;
    overflow-wrap: anywhere;
    font-size: var(--text-small);
    font-weight: var(--weight-medium);
    color: var(--paper);
  }

  .encore-divider {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-wide);
    color: var(--highlight);
  }

  .encore-divider::before,
  .encore-divider::after {
    content: "";
    flex: 1 1 auto;
    block-size: 1px;
    background: var(--highlight-border);
  }

  .liner-note {
    font-size: var(--text-meta);
    line-height: var(--leading-snug);
    color: var(--ink-muted);
  }

  /* Wall Card */
  :global(.card-wall-inner) {
    flex: 1 1 auto;
    padding-block: var(--space-s);
    padding-inline: var(--space-s);
    min-block-size: 0;
  }

  .btn-sign-wall {
    background: var(--paper);
    color: var(--ink);
    border: none;
    border-radius: 4px;
    padding-block: var(--space-3xs);
    padding-inline: var(--space-xs);
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    font-weight: var(--weight-semibold);
    cursor: pointer;
  }

  .btn-sign-wall:hover {
    background: var(--highlight);
  }

  .wall-feed {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    max-block-size: 18rem;
    overflow-y: auto;
  }

  .wall-entry {
    padding-block: var(--space-xs);
    padding-inline: var(--space-xs);
    background: var(--bg-surface);
    border: 1px solid var(--hairline);
    border-radius: 6px;
    display: flex;
    flex-direction: column;
    gap: var(--space-3xs);
  }

  .wall-avatar {
    inline-size: 1.5rem;
    block-size: 1.5rem;
    border-radius: 50%;
    background: var(--bg-elevated);
    border: 1px solid var(--hairline-strong);
    color: var(--paper);
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .wall-handle {
    font-size: var(--text-meta);
    font-weight: var(--weight-semibold);
    color: var(--paper);
  }

  .wall-verified {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--highlight);
    border: 1px solid var(--highlight-border);
    padding-inline: var(--space-3xs);
    border-radius: 2px;
  }

  .wall-time {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--ink-muted);
  }

  .wall-body {
    font-size: var(--text-small);
    line-height: var(--leading-snug);
    color: var(--paper);
  }

  .wall-reply {
    margin-block-start: var(--space-3xs);
    padding-inline-start: var(--space-xs);
    border-inline-start: 2px solid var(--highlight);
    display: flex;
    flex-direction: column;
    gap: var(--space-4xs);
  }

  .wall-reply-label {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--highlight);
  }

  .wall-reply-body {
    font-size: var(--text-meta);
    line-height: var(--leading-snug);
    color: var(--ink-muted);
  }

  /* Bottom Bar */
  :global(.capsule-footer) {
    padding-block-start: var(--space-3xs);
    border-block-start: 1px solid var(--hairline);
  }

  .btn-stamp-toggle {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    background: transparent;
    border: 1px solid var(--hairline-strong);
    border-radius: 4px;
    padding-block: var(--space-2xs);
    padding-inline: var(--space-xs);
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--paper);
    cursor: pointer;
    transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
  }

  .btn-stamp-toggle.is-stamped {
    border-color: var(--highlight-border-strong);
    background: var(--highlight-soft);
    color: var(--highlight);
  }

  .stamp-dot {
    inline-size: 6px;
    block-size: 6px;
    border-radius: 50%;
    background: currentColor;
  }

  .btn-tip-trigger {
    background: var(--support);
    color: var(--ink);
    border: none;
    border-radius: 4px;
    padding-block: var(--space-2xs);
    padding-inline: var(--space-s);
    font-size: var(--text-meta);
    font-weight: var(--weight-bold);
    cursor: pointer;
    transition: opacity 0.15s ease;
  }

  .btn-tip-trigger:hover {
    opacity: 0.9;
  }

  /* Bottom Sheets */
  .sheet-backdrop {
    position: absolute;
    inset: 0;
    z-index: 20;
    background: rgba(10, 10, 11, 0.82);
    display: flex;
    align-items: flex-end;
    padding-block: var(--space-xs);
    padding-inline: var(--space-xs);
  }

  .sheet-panel {
    inline-size: 100%;
    background: var(--bg-surface);
    border: 1px solid var(--hairline-strong);
    border-radius: 12px;
    padding-block: var(--space-s);
    padding-inline: var(--space-s);
  }

  .sheet-heading {
    font-family: var(--font-display);
    font-size: var(--text-heading-sm);
    font-weight: var(--weight-regular);
    color: var(--paper);
  }

  .sheet-close {
    background: transparent;
    border: 1px solid var(--hairline);
    border-radius: 4px;
    padding-block: var(--space-3xs);
    padding-inline: var(--space-2xs);
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--ink-muted);
    cursor: pointer;
  }

  .sheet-close:hover {
    color: var(--paper);
    border-color: var(--hairline-strong);
  }

  .sheet-copy {
    font-size: var(--text-meta);
    line-height: var(--leading-snug);
    color: var(--ink-muted);
  }

  .tip-preset-btn {
    flex: 1 1 auto;
    background: var(--bg-void);
    border: 1px solid var(--hairline-strong);
    border-radius: 4px;
    padding-block: var(--space-2xs);
    padding-inline: var(--space-xs);
    font-family: var(--font-mono);
    font-size: var(--text-small);
    color: var(--paper);
    cursor: pointer;
  }

  .tip-preset-btn.selected {
    background: var(--support);
    border-color: var(--support);
    color: var(--ink);
    font-weight: var(--weight-bold);
  }

  .tip-custom-wrap {
    display: block;
    inline-size: 100%;
  }

  .tip-custom-input,
  .wall-textarea {
    inline-size: 100%;
    background: var(--bg-void);
    border: 1px solid var(--hairline-strong);
    border-radius: 4px;
    padding-block: var(--space-2xs);
    padding-inline: var(--space-xs);
    font-size: var(--text-small);
    color: var(--paper);
  }

  .sheet-submit-btn {
    inline-size: 100%;
    background: var(--paper);
    color: var(--ink);
    border: none;
    border-radius: 4px;
    padding-block: var(--space-xs);
    padding-inline: var(--space-s);
    font-size: var(--text-small);
    font-weight: var(--weight-bold);
    cursor: pointer;
  }

  .sheet-submit-btn:hover:not(:disabled) {
    background: var(--highlight);
  }

  .sheet-submit-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .capsule-toast {
    position: absolute;
    inset-block-end: 4rem;
    inset-inline: var(--space-xs);
    z-index: 25;
    background: var(--bg-elevated);
    border: 1px solid var(--highlight-border-strong);
    border-radius: 6px;
    padding-block: var(--space-2xs);
    padding-inline: var(--space-xs);
    display: flex;
    flex-direction: column;
    gap: var(--space-4xs);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.7);
  }

  .toast-title {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--highlight);
    text-transform: uppercase;
  }

  .toast-desc {
    font-size: var(--text-meta);
    color: var(--paper);
  }

  @media (prefers-reduced-motion: reduce) {
    .waveform-strip.playing .wave-bar {
      animation: none;
    }
  }
</style>
