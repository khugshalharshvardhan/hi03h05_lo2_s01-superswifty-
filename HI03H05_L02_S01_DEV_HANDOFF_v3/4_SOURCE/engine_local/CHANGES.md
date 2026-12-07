# engine_local — HI03H05_L02_S01 changes

**Base.** The base is the G2 «मात्राओं की रेल» train-module set (engine `2026.08.04b-r4-unified`), kept in `_pristine/`. The shared `factories/*/engine` is never edited.

**Rebuild order:**
```
python patch_moti.py        # restores _pristine, then applies everything below
python inject_train.py      # writes the modules + styles into lesson_template.html
python ../../../scripts/build_skill_HI03H05_L02_S01.py
```

## 1 · First build (2026-11-26): the moti look
- **`CARD.look === "moti"`** draws the shells as pearl shells, with whole-word glow.
- **New modules:** NAAM_MEET (first form) and WORD_HUNT (pearl माला).

## 2 · SME review (2026-11-30): the rope look
Files: `rope_modules.js`, `rope_styles.css` and `tapfill_snippet.js`, all inserted by `patch_moti.py`.

- **Rope kit:** `buildRope`, `ropeCard`, `hang`, `flyCopy`, `liveSeq`.
- **`data.no_heading`.** Hides the top heading and moves Swiftee and the audio chip to the lower left. It works through a `mountSlide` wrapper, so every slide sets or clears the class.
- **NAAM_MEET.** Each card slides along the rope to a focus spot on the right; its word and category are revealed on two VO clips; it then moves to the row, and the row re-centres at the end. There is no rule line.
- **WORD_HUNT.** The rope with empty clips is at the top, the sentence below it, and the picture under that (or beside a multi-line story). Three modes:
  - `auto`: the tutorial demo;
  - `steps`: guided ghost-tap (`ask`, `early`, `explain`, plus `after`);
  - free hunt: the 3-rung ladder.

  Found words fly as copies to the next clip, and the rope is drawn clip by clip.
- **ROPE_TAP** (new). Picture cards on the rope. The prompt plays, then the names are read, then taps open. One counter for the screen.
- **ROPE_SORT** (new). Clips with a capacity, an optional rope label and clip labels.
  - `bin:null` marks a distractor: it stays in the tray and has its own Hint-3 «keep» line, then the first remaining naming card is guided.
  - Per-card counters.
  - Drops outside a clip, drops on a full clip, and taps are not counted.
- **Rope landing** (`landing_hero.kind "rope"`). Four picture cards enter with staggered timing; the round ▶ play button has aria-label «पाठ शुरू करें».
- **SENTENCE_COMPLETE `data.tap_fill`.** The tap is the answer. The VO plays: prompt → `line_pre` → 650 ms pause → `line_post` → option names.
- **Robustness.** Every callback, chain and safety timer checks that its slide is still on screen (`state.idx`), and read-throughs stop on a slide change.
- **Capture-safe.** Every screen is authored settled; live-chain states use `*seq-hidden*` classes, which the review capture strips. Test screens never pre-paint an answer. Category chips on test screens use `wh-cat-off`.
- **Stale preloads removed.** Two preload tags for another lesson's images (`pic_kaam`, `pic_naak`) were removed from `lesson_template.html`.

## 3 · Follow-up notes (2026-11-30): naming words only + the game in the lesson
- **«काम» removed.** The «काम» chip and every «… काम बताता है» line are gone. `bhasha_moti_lib.py` now fails the build on «काम» in any VO line or chip.
- **PLATFORM_GAME** (new; phase `practice`, after the «अब आपकी बारी!» gate):
  - `Game.html` opens in a full-stage iframe; the header, Swiftee and आगे are hidden while it runs.
  - When the game posts "ready", it receives `slide.data` (stages, cards, VO).
  - Game events become SwiftPAL signals (`game_card_correct`, `game_card_wrong`, `game_fall`, `game_stage_complete`, `game_complete`).
  - "complete" calls `completeSlide`, which opens the celebration.
  - Any `mountSlide` tears the overlay down (`gameTeardown`).

## 4 · v4 (2026-12-07): the reference lesson's UI layer (HI02H11_L01_S01)
The lesson now runs on the engine core of github.com/khugshalharshvardhan/HI02H11_L01_S01 (same
baseline, 2026.08.04b-r4-unified), so it has that lesson's look and feel. Built by
`port_reference_ui.py`, which replaces the old `inject_train.py` + factory-builder step:
```
python3 port_reference_ui.py     # runs patch_moti.py, then writes 3_BUILD/HI03H05_L02_S01.html + card.json
```
- **Engine core** = `reference_ui/ref_engine.js/.css` + `reference_ui/ref_shell.html`. Our module set
  (rope kit, NAAM_MEET, WORD_HUNT, ROPE_TAP, ROPE_SORT, tap-to-fill, PLATFORM_GAME) is injected
  after the last SlideModules alias, as before. Our xAPI block (`reference_ui/xapi_block.js`) is
  kept and hooked into `emit()`; `activity_launched` fires from the play button.
- **What comes with it:**
  - Start screen with drifting stars.
  - A round ▶ (`btn-play-round.svg`) that stays hidden while the greeting plays, then pops in and
    pulses. This meets the package's «enable शुरू करें only after the greeting».
  - The three-piece Swiftee gate (peek → talk → rest). The title is typed in step with the voice.
  - The arrow-only आगे pill, with an idle pulse and a tap SFX.
  - The lip-synced Swiftee celebration (`assets/UI/celebration/`), paper confetti and the star burst.
  - A background music bed (`sfx_bg_music`) that ducks under VO and SFX and pauses in a hidden tab.
  - The recorded SFX (correct / wrong / pop / tap / celebrate).
  - The rotate-your-phone gate, the no-translate guard and a favicon.
- **Card additions.** All are measured from THIS lesson's clips, in `reference_ui/measured_audio.json`:
  - `gate`: cue and voiced spans for vo_pt_*.
  - `end_anim.bits`: the lip-sync track of vo_cel_prompt.
  - `assets.audio_dur`.
  - `gate_before` on T3 and GM. The reference engine opens an in-lesson gate only where a slide asks for one.

  **Re-measure** if any of those clips is re-recorded.
- **Game.html:**
  - The lesson's round ▶ and arrow आगे.
  - Its own music loop, ducked under the game VO. The lesson bed steps aside while the game runs and
    resumes at the celebration. This is the reference's rule for its own game.
  - Pop/tap SFX on ▶ and आगे.
- **Not carried over from v3's core:**
  - The Android decoded-buffer VO path (`_voiceBuffers`): the reference's `play()` replaces it.
  - The per-chain failsafe timings based on it.
- **Backup of v3:** `../../../_backup_v3_before_ref_ui/` (html, card, Game.html, replaced assets).

## §5 · v5 (2026-12-07): game look, two themes with parallax and GSAP (`3_BUILD/Game.html` only)

- **What changed.** Only the drawing, the HUD styling and the motion. The rules, course geometry,
  collisions, VO queue, tutorial, flag logic, postMessage signals and the end panel are unchanged.
- **Themes.** `theme()` returns `river` for stages 1-3 and `mela` for the last stage.
  `main[data-theme]` switches the HUD CSS. The canvas draws `bgRiver`/`bgMela`, ground, pits,
  hurdles (crate or log), platforms, coins (ink coin or diya), cards (torn paper or glowing white)
  and the flag for each theme.
- **Parallax.** `PAR = {sky .04, far .15, mid .35, near .6}`. `tiles(k, y0, fn)` repeats each
  1280-px layer at its own share of the camera.
- **GSAP 3.13.0** is in `assets/js/gsap.min.js` (72 KB, free licence). Every use is guarded
  (`FX = gsap && !prefers-reduced-motion`):
  - `squash()` on jump and landing (`SQ`, read by `bird()`)
  - `bump()` on the HUD pills
  - `intro()` on ▶
  - coin pop (`o.pop`), card fly-up eased (`f.k`) and wrong-card elastic shake (`o.dx`)
  - `curtain()` between stages: a paper page, or a sunset sheet into the mela
  - pausing the game pauses the GSAP timeline too
- **Font.** Kalam 700 woff2 (Devanagari + Latin, 62 KB) in `assets/fonts/`. There are no network
  requests.
- **Icons.** The emoji buttons are now inline SVG icons; their aria-labels are unchanged.
- **Tested** in Chrome, standalone and inside the lesson: both themes, the curtain, a real walk
  and jump. No page errors and no 404s.
