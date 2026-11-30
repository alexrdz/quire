<script lang="ts">
  import ZineSimulator from "$lib/components/landing/ZineSimulator.svelte";
  import {
    Container,
    Split,
    Stack,
    Cluster,
  } from "$lib/components/layout";

  const TOUR_STOPS = [
    {
      date: "OCT 12, 2026",
      city: "Brooklyn, NY",
      venue: "Baby's All Right",
      serial: "ISSUE 014",
      status: "STAMP WINDOW OPEN",
      href: "/i/neon-velvet-brooklyn-2026-10-12",
      live: true,
    },
    {
      date: "OCT 15, 2026",
      city: "Philadelphia, PA",
      venue: "Johnny Brenda's",
      serial: "ISSUE 015",
      status: "ARCHIVE",
      href: "/i/neon-velvet-philly-2026-10-15",
      live: false,
    },
    {
      date: "OCT 18, 2026",
      city: "Washington, DC",
      venue: "Black Cat",
      serial: "ISSUE 016",
      status: "ARCHIVE",
      href: "/i/neon-velvet-dc-2026-10-18",
      live: false,
    },
  ];
</script>

<svelte:head>
  <title>Quire — Digital Ticket Stubs &amp; Show-Night Zines for Live Music</title>
  <meta
    name="description"
    content="Verified ticket stubs and show-night zines for touring bands, solo acts, and buskers. Setlists, backstage polaroids, unreleased demos, crowd walls, and direct Venmo tips."
  />
</svelte:head>

<div class="editorial-root">
  <!-- Minimal Studio Top Bar -->
  <header class="site-header">
    <Container width="main" padding="none">
      <Cluster justify="between" align="center" gap="md" class="header-bar">
        <Cluster as="a" href="/" align="baseline" gap="xs" class="brand-lockup">
          <span class="brand-wordmark">Quire</span>
          <span class="brand-edition">LIVE ARCHIVE</span>
        </Cluster>

        <Cluster as="nav" align="center" gap="lg" class="header-nav" aria-label="Main Navigation">
          <a href="#the-stub" class="header-link">The Stub</a>
          <a href="#simulator" class="header-link">Inside an Issue</a>
          <a href="#tour-index" class="header-link">Tour Index</a>
          <a href="#how-it-works" class="header-link">For Artists</a>
        </Cluster>

        <Cluster align="center" gap="xs">
          <a href="/login" class="btn-quiet">Sign In</a>
          <a href="/login?mode=signup" class="btn-editorial-solid">Start a Zine</a>
        </Cluster>
      </Cluster>
    </Container>
  </header>

  <main id="main-content">
    <!-- HERO: Asymmetric Editorial Split -->
    <section class="hero-band">
      <Container width="main" padding="none">
        <Split ratio="1-1" gap="lg" collapse="md" align="center">
          <Stack gap="lg" class="hero-copy-col">
            <span class="mono-eyebrow">SHOW-NIGHT KEEPSAKES · VERIFIED BY PHYSICAL QR</span>

            <h1 class="hero-headline">
              Keep the night <em class="headline-italic">after the lights</em> come up.
            </h1>

            <p class="hero-lede">
              Quire turns every live set into a collectible ticket stub and show-night zine.
              Fans scan the QR at the merch table to stamp their attendance, flip backstage polaroids,
              stream an unreleased bounce, and sign the crowd wall.
            </p>

            <Cluster align="center" gap="sm" class="hero-actions">
              <a href="/i/neon-velvet-brooklyn-2026-10-12" class="btn-editorial-solid btn-lg">
                <span>Open Brooklyn Issue</span>
                <svg class="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="13 6 19 12 13 18" />
                </svg>
              </a>

              <a href="/login?mode=signup" class="btn-editorial-outline btn-lg">
                <span>Publish Your First Show</span>
              </a>
            </Cluster>

            <p class="hero-secondary-link">
              Or browse <a href="/a/the-neon-velvet">The Neon Velvet's artist hub</a>
            </p>

            <!-- Hairline Spec Strip -->
            <div class="spec-strip">
              <Stack gap="3xs" class="spec-cell">
                <span class="spec-label">ATTENDANCE</span>
                <span class="spec-value">Stamped by QR, no GPS</span>
              </Stack>
              <Stack gap="3xs" class="spec-cell">
                <span class="spec-label">PUBLISHING</span>
                <span class="spec-value">60 seconds before doors</span>
              </Stack>
              <Stack gap="3xs" class="spec-cell">
                <span class="spec-label">DIRECT TIPS</span>
                <span class="spec-value">Opens Venmo, zero cut</span>
              </Stack>
            </div>
          </Stack>

          <Stack gap="xs" align="center" class="hero-capsule-col" id="simulator">
            <Cluster justify="between" align="center" class="capsule-caption-bar">
              <span class="mono-caption">INTERACTIVE ISSUE PREVIEW</span>
              <span class="mono-caption-muted">TAP TABS · FLIP PHOTO · STAMP STUB</span>
            </Cluster>
            <ZineSimulator />
          </Stack>
        </Split>
      </Container>
    </section>

    <!-- THE ARTIFACT: Perforated Ticket Stubs -->
    <section class="editorial-band" id="the-stub">
      <Container width="main" padding="none">
        <Split ratio="1-1" gap="lg" collapse="md" align="start">
          <Stack gap="md" class="artifact-copy-col">
            <span class="mono-eyebrow">01 · THE ARTIFACT</span>
            <h2 class="section-headline">
              Digital tickets vanish. <em class="headline-italic">Stubs stay.</em>
            </h2>
            <p class="section-body">
              QR ticketing killed the drawer full of concert stubs. Quire brings back the proof that
              you were actually in the room—tied to the venue's physical sticker during the 48-hour
              Stamp Window, with zero location tracking.
            </p>

            <ol class="artifact-index">
              <li class="artifact-item">
                <span class="index-num">01</span>
                <Stack gap="4xs">
                  <h3 class="index-title">Proof you were there</h3>
                  <p class="index-desc">
                    Anyone can browse an archive issue, but only fans who scan the QR at the gig earn the Stamped stub and "Was there" mark on the Wall.
                  </p>
                </Stack>
              </li>
              <li class="artifact-item">
                <span class="index-num">02</span>
                <Stack gap="4xs">
                  <h3 class="index-title">A capsule of that exact night</h3>
                  <p class="index-desc">
                    Soundcheck polaroids you can toss and flip for notes, tonight's printed setlist, rough voice memos, and vertical stage clips.
                  </p>
                </Stack>
              </li>
              <li class="artifact-item">
                <span class="index-num">03</span>
                <Stack gap="4xs">
                  <h3 class="index-title">Tips built in, never in the way</h3>
                  <p class="index-desc">
                    Want to drop $5 in the jar? Tip buttons open your Venmo prefilled with the artist's handle. Quire takes no cut and never touches the money.
                  </p>
                </Stack>
              </li>
            </ol>
          </Stack>

          <!-- Real Dark-Stock Stub Showcase -->
          <Stack gap="md" class="stub-showcase-col">
            <article class="preview-stub">
              <div class="stub-main">
                <Cluster justify="between" align="center" gap="xs">
                  <span class="stub-serial">STUB NO. 0142 · ADMIT ONE</span>
                  <span class="stub-stamp-seal">STAMPED</span>
                </Cluster>
                <Stack gap="3xs" class="stub-title-block">
                  <span class="stub-artist">THE NEON VELVET</span>
                  <h3 class="stub-venue">Baby's All Right</h3>
                  <span class="stub-city">Brooklyn, NY · Oct 12, 2026</span>
                </Stack>
                <Cluster justify="between" align="center" gap="xs" class="stub-foot-meta">
                  <span class="stub-meta-detail">SETLIST · 3 POLAROIDS · 1 DEMO</span>
                  <a href="/i/neon-velvet-brooklyn-2026-10-12" class="stub-open-link">Open Issue →</a>
                </Cluster>
              </div>
              <div class="stub-perf" aria-hidden="true"></div>
              <div class="stub-tear">
                <span class="stub-tear-code">OCT 12</span>
                <span class="stub-tear-label">VERIFIED QR</span>
              </div>
            </article>

            <article class="preview-stub preview-stub-secondary">
              <div class="stub-main">
                <Cluster justify="between" align="center" gap="xs">
                  <span class="stub-serial">STUB NO. 0089 · ADMIT ONE</span>
                  <span class="stub-stamp-seal">STAMPED</span>
                </Cluster>
                <Stack gap="3xs" class="stub-title-block">
                  <span class="stub-artist">THE NEON VELVET</span>
                  <h3 class="stub-venue">Black Cat</h3>
                  <span class="stub-city">Washington, DC · Oct 18, 2026</span>
                </Stack>
                <Cluster justify="between" align="center" gap="xs" class="stub-foot-meta">
                  <span class="stub-meta-detail">SETLIST · BACKSTAGE WALL</span>
                  <a href="/i/neon-velvet-dc-2026-10-18" class="stub-open-link">Open Issue →</a>
                </Cluster>
              </div>
              <div class="stub-perf" aria-hidden="true"></div>
              <div class="stub-tear">
                <span class="stub-tear-code">OCT 18</span>
                <span class="stub-tear-label">VERIFIED QR</span>
              </div>
            </article>

            <Cluster justify="between" align="center" class="stub-collection-bar">
              <span class="mono-caption-muted">EVERY SHOW LIVES IN ONE PERSONAL ARCHIVE</span>
              <a href="/me/stubs" class="inline-highlight-link">View My Stubs →</a>
            </Cluster>
          </Stack>
        </Split>
      </Container>
    </section>

    <!-- LIVE TOUR INDEX: Resident-Advisor-style tabular rows -->
    <section class="editorial-band" id="tour-index">
      <Container width="main" padding="none">
        <Stack gap="lg">
          <Cluster justify="between" align="end" gap="md" class="band-header">
            <Stack gap="xs">
              <span class="mono-eyebrow">02 · LIVE SAMPLE TOUR</span>
              <h2 class="section-headline">The Neon Velvet — Fall Run</h2>
            </Stack>
            <a href="/a/the-neon-velvet" class="btn-editorial-outline">
              Full Artist Archive →
            </a>
          </Cluster>

          <ul class="tour-table">
            {#each TOUR_STOPS as stop (stop.href)}
              <li>
                <a href={stop.href} class="tour-row">
                  <span class="tour-date">{stop.date}</span>
                  <span class="tour-venue">{stop.venue}</span>
                  <span class="tour-city">{stop.city}</span>
                  <span class="tour-status" data-live={stop.live ? "true" : "false"}>
                    {stop.status}
                  </span>
                  <span class="tour-action">Read Issue →</span>
                </a>
              </li>
            {/each}
          </ul>
        </Stack>
      </Container>
    </section>

    <!-- FOR BANDS / FOR FANS: Clean Two-Column Hairline Split -->
    <section class="editorial-band" id="how-it-works">
      <Container width="main" padding="none">
        <Stack gap="lg">
          <Stack gap="xs">
            <span class="mono-eyebrow">03 · BUILT FOR THE ROOM</span>
            <h2 class="section-headline">Two halves of the same night.</h2>
          </Stack>

          <Split ratio="1-1" gap="none" collapse="md" class="two-sided-grid">
            <Stack gap="md" class="sided-panel">
              <span class="mono-eyebrow">FOR BANDS &amp; BUSKERS</span>
              <h3 class="sided-title">Publish from soundcheck in 60 seconds.</h3>
              <ul class="sided-list">
                <li>Save your Master Template once—cover art, accent color, links, and recurring pages clone into every new gig.</li>
                <li>Use Quick Issue on your phone to drop tonight's city, venue, setlist, and a soundcheck photo or clip.</li>
                <li>Open Full-Screen Case Display for your guitar case or print the vector QR for the merch table.</li>
                <li>Add your Venmo handle once: tips go straight to your Venmo, with no cut and no bank onboarding.</li>
              </ul>
              <div class="sided-cta-wrap">
                <a href="/login?mode=signup" class="btn-editorial-outline">Create Artist Studio</a>
              </div>
            </Stack>

            <Stack gap="md" class="sided-panel sided-panel-alt">
              <span class="mono-eyebrow">FOR FANS IN THE CROWD</span>
              <h3 class="sided-title">No app download. Just scan and keep it.</h3>
              <ul class="sided-list">
                <li>Opens straight in the mobile browser as a full-screen Stories reader—photos, setlists, video, and audio.</li>
                <li>Scanning the venue QR during the 48-hour Stamp Window unlocks your verified ticket stub permanently.</li>
                <li>Sign tonight's open guestbook Wall and get replies straight from the band—no noisy social algorithm.</li>
                <li>Revisit every stamped gig and bookmarked show anytime in My Stubs.</li>
              </ul>
              <div class="sided-cta-wrap">
                <a href="/i/neon-velvet-brooklyn-2026-10-12" class="btn-editorial-outline">Read a Sample Issue</a>
              </div>
            </Stack>
          </Split>
        </Stack>
      </Container>
    </section>

    <!-- CLOSING EDITORIAL BAND -->
    <section class="closing-band">
      <Container width="main" padding="none">
        <Stack gap="md" align="start" class="closing-inner">
          <span class="mono-eyebrow">QUIRE · READY FOR TONIGHT'S SET</span>
          <h2 class="closing-headline">
            Put a sticker on the merch crate. Give the room something worth keeping.
          </h2>
          <Cluster gap="sm" align="center">
            <a href="/login?mode=signup" class="btn-editorial-solid btn-lg">
              Claim Your Artist Handle
            </a>
            <a href="/a/the-neon-velvet" class="btn-editorial-outline btn-lg">
              Explore Sample Artist Hub
            </a>
          </Cluster>
        </Stack>
      </Container>
    </section>
  </main>
</div>

<style>
  .editorial-root {
    background-color: var(--bg-void);
    color: var(--paper);
    min-block-size: 100%;
  }

  /* Header */
  .site-header {
    position: sticky;
    inset-block-start: 0;
    z-index: 40;
    background: rgba(10, 10, 11, 0.9);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-block-end: 1px solid var(--hairline);
    padding-block: var(--space-xs);
    padding-inline: var(--layout-container-padding-md);
  }

  :global(.brand-lockup) {
    text-decoration: none;
  }

  .brand-wordmark {
    font-family: var(--font-display);
    font-size: var(--text-heading-sm);
    font-weight: var(--weight-regular);
    line-height: var(--leading-solid);
    color: var(--paper);
  }

  .brand-edition {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-wide);
    color: var(--ink-muted);
  }

  :global(.header-nav) {
    display: flex;
  }

  .header-link {
    font-size: var(--text-small);
    color: var(--ink-muted);
    text-decoration: none;
    transition: color 0.15s ease;
  }

  .header-link:hover,
  .header-link:focus-visible {
    color: var(--paper);
  }

  /* Buttons */
  .btn-quiet {
    display: inline-flex;
    align-items: center;
    padding-block: var(--space-2xs);
    padding-inline: var(--space-xs);
    font-size: var(--text-small);
    font-weight: var(--weight-medium);
    color: var(--ink-muted);
    text-decoration: none;
    transition: color 0.15s ease;
  }

  .btn-quiet:hover {
    color: var(--paper);
  }

  .btn-editorial-solid {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2xs);
    padding-block: var(--space-2xs);
    padding-inline: var(--space-s);
    border-radius: 4px;
    background: var(--paper);
    color: var(--ink);
    border: 1px solid var(--paper);
    font-size: var(--text-small);
    font-weight: var(--weight-semibold);
    text-decoration: none;
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }

  .btn-editorial-solid:visited {
    color: var(--ink);
  }

  .btn-editorial-solid:hover,
  .btn-editorial-solid:focus-visible {
    background: var(--highlight);
    border-color: var(--highlight);
    color: var(--ink);
  }

  .btn-editorial-outline {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2xs);
    padding-block: var(--space-2xs);
    padding-inline: var(--space-s);
    border-radius: 4px;
    background: transparent;
    color: var(--paper);
    border: 1px solid var(--hairline-strong);
    font-size: var(--text-small);
    font-weight: var(--weight-medium);
    text-decoration: none;
    transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
  }

  .btn-editorial-outline:hover,
  .btn-editorial-outline:focus-visible {
    border-color: var(--paper);
    background: rgba(242, 240, 236, 0.05);
  }

  .btn-lg {
    padding-block: var(--space-xs);
    padding-inline: var(--space-m);
    font-size: var(--text-ui);
  }

  .icon-arrow {
    inline-size: 1rem;
    block-size: 1rem;
  }

  /* Typography Primitives */
  .mono-eyebrow {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    font-weight: var(--weight-medium);
    letter-spacing: var(--tracking-wide);
    color: var(--highlight);
    text-transform: uppercase;
  }

  .mono-caption {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-wide);
    color: var(--paper);
  }

  .mono-caption-muted {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-label);
    color: var(--ink-muted);
  }

  /* Hero */
  .hero-band {
    padding-block-start: var(--space-xl);
    padding-block-end: var(--space-2xl);
    padding-inline: var(--layout-container-padding-md);
    border-block-end: 1px solid var(--hairline);
  }

  .hero-headline {
    font-family: var(--font-display);
    font-size: var(--text-cover);
    font-weight: var(--weight-regular);
    line-height: var(--leading-solid);
    letter-spacing: var(--tracking-tight);
    color: var(--paper);
    max-inline-size: 14ch;
  }

  .headline-italic {
    font-style: italic;
    color: var(--highlight);
  }

  .hero-lede {
    font-size: var(--text-lead);
    line-height: var(--leading-snug);
    color: var(--ink-muted);
    max-inline-size: 46ch;
  }

  .hero-secondary-link {
    font-size: var(--text-small);
    color: var(--ink-muted);
  }

  .hero-secondary-link a {
    color: var(--paper);
    text-decoration: underline;
    text-underline-offset: 0.2em;
    text-decoration-color: var(--hairline-strong);
  }

  .hero-secondary-link a:hover {
    color: var(--highlight);
    text-decoration-color: var(--highlight);
  }

  .spec-strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    gap: var(--space-s);
    padding-block-start: var(--space-m);
    border-block-start: 1px solid var(--hairline);
  }

  .spec-label {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-wide);
    color: var(--ink-muted);
  }

  .spec-value {
    font-size: var(--text-small);
    font-weight: var(--weight-medium);
    color: var(--paper);
  }

  :global(.hero-capsule-col) {
    inline-size: 100%;
  }

  :global(.capsule-caption-bar) {
    inline-size: 100%;
    max-inline-size: 24.5rem;
  }

  /* Editorial Bands */
  .editorial-band {
    padding-block: var(--space-2xl);
    padding-inline: var(--layout-container-padding-md);
    border-block-end: 1px solid var(--hairline);
  }

  .section-headline {
    font-family: var(--font-display);
    font-size: var(--text-display);
    font-weight: var(--weight-regular);
    line-height: var(--leading-tight);
    letter-spacing: var(--tracking-snug);
    color: var(--paper);
  }

  .section-body {
    font-size: var(--text-body);
    line-height: var(--leading-body);
    color: var(--ink-muted);
    max-inline-size: 52ch;
  }

  /* Numbered Artifact Index */
  .artifact-index {
    list-style: none;
    display: flex;
    flex-direction: column;
    border-block-start: 1px solid var(--hairline);
  }

  .artifact-item {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr);
    gap: var(--space-s);
    padding-block: var(--space-s);
    border-block-end: 1px solid var(--hairline);
  }

  .index-num {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--highlight);
  }

  .index-title {
    font-size: var(--text-body);
    font-weight: var(--weight-semibold);
    color: var(--paper);
  }

  .index-desc {
    font-size: var(--text-small);
    line-height: var(--leading-snug);
    color: var(--ink-muted);
  }

  /* Dark-Stock Perforated Ticket Stub Showcase */
  .preview-stub {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 1px 6.5rem;
    background: var(--bg-surface);
    border: 1px solid var(--hairline-strong);
    border-radius: 4px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s ease, transform 0.2s ease;
  }

  .preview-stub:hover {
    border-color: var(--highlight-border-strong);
    transform: translateY(-2px);
  }

  .preview-stub-secondary {
    background: #0f0f12;
  }

  .stub-main {
    padding-block: var(--space-m);
    padding-inline: var(--space-m);
    display: flex;
    flex-direction: column;
    gap: var(--space-s);
  }

  .stub-serial {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-label);
    color: var(--ink-muted);
  }

  .stub-stamp-seal {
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

  :global(.stub-foot-meta) {
    padding-block-start: var(--space-xs);
    border-block-start: 1px solid var(--hairline);
  }

  .stub-meta-detail {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--ink-muted);
  }

  .stub-open-link {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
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
    content: "";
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
    padding-inline: var(--space-xs);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    text-align: center;
    background: rgba(242, 240, 236, 0.02);
  }

  .stub-tear-code {
    font-family: var(--font-mono);
    font-size: var(--text-small);
    font-weight: var(--weight-semibold);
    color: var(--paper);
    writing-mode: vertical-rl;
    letter-spacing: var(--tracking-wide);
  }

  .stub-tear-label {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--highlight);
    letter-spacing: var(--tracking-label);
  }

  :global(.stub-collection-bar) {
    padding-block-start: var(--space-xs);
  }

  .inline-highlight-link {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--highlight);
    text-decoration: none;
  }

  .inline-highlight-link:hover {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  /* Tabular Tour Index */
  .tour-table {
    list-style: none;
    display: flex;
    flex-direction: column;
    border-block-start: 1px solid var(--hairline-strong);
  }

  .tour-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    align-items: baseline;
    gap: var(--space-xs);
    padding-block: var(--space-m);
    padding-inline: var(--space-xs);
    border-block-end: 1px solid var(--hairline);
    text-decoration: none;
    transition: background-color 0.15s ease;
  }

  .tour-row:hover,
  .tour-row:focus-visible {
    background: var(--bg-surface);
  }

  .tour-date {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-label);
    color: var(--ink-muted);
  }

  .tour-venue {
    font-family: var(--font-display);
    font-size: var(--text-heading-sm);
    color: var(--paper);
  }

  .tour-city {
    font-size: var(--text-small);
    color: var(--ink-muted);
  }

  .tour-status {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    letter-spacing: var(--tracking-label);
    color: var(--ink-muted);
  }

  .tour-status[data-live="true"] {
    color: var(--highlight);
  }

  .tour-action {
    font-family: var(--font-mono);
    font-size: var(--text-meta);
    color: var(--paper);
    justify-self: end;
  }

  .tour-row:hover .tour-action {
    color: var(--highlight);
  }

  /* Two-Sided Craft Split */
  :global(.two-sided-grid) {
    border: 1px solid var(--hairline);
    border-radius: 4px;
    overflow: hidden;
  }

  :global(.sided-panel) {
    padding-block: var(--space-l);
    padding-inline: var(--space-l);
    background: var(--bg-surface);
  }

  :global(.sided-panel-alt) {
    background: var(--bg-void);
    border-inline-start: 1px solid var(--hairline);
  }

  .sided-title {
    font-family: var(--font-display);
    font-size: var(--text-heading);
    font-weight: var(--weight-regular);
    line-height: var(--leading-tight);
    color: var(--paper);
  }

  .sided-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
  }

  .sided-list li {
    position: relative;
    padding-inline-start: var(--space-s);
    font-size: var(--text-small);
    line-height: var(--leading-body);
    color: var(--ink-muted);
  }

  .sided-list li::before {
    content: "";
    position: absolute;
    inset-inline-start: 0;
    inset-block-start: 0.65em;
    inline-size: 6px;
    block-size: 1px;
    background: var(--highlight);
  }

  .sided-cta-wrap {
    margin-block-start: auto;
    padding-block-start: var(--space-xs);
  }

  /* Closing Band */
  .closing-band {
    padding-block: var(--space-2xl);
    padding-inline: var(--layout-container-padding-md);
  }

  .closing-headline {
    font-family: var(--font-display);
    font-size: var(--text-display);
    font-weight: var(--weight-regular);
    line-height: var(--leading-tight);
    color: var(--paper);
    max-inline-size: 22ch;
  }

  @media (max-width: 54rem) {
    :global(.header-nav),
    .brand-edition {
      display: none;
    }

    .preview-stub {
      grid-template-columns: minmax(0, 1fr);
    }

    .stub-perf,
    .stub-tear {
      display: none;
    }

    :global(.sided-panel-alt) {
      border-inline-start: none;
      border-block-start: 1px solid var(--hairline);
    }
  }
</style>
