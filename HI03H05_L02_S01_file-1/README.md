# HI03H05_L02_S01 · नाम वाले शब्द (संज्ञा)
## Developer handover v3 · built to the SME's review of 2026-11-30 (with the follow-up notes)

**Skill:** कहानी या वाक्यों में आने वाले नाम वाले शब्द (संज्ञा) पहचानता है।
**Grade 3 Hindi · LO HI03H05_L02 भाषा के मोती.** 14 screens: landing + 12 lesson screens + **the platform game** + the celebration. Engine `2026.08.04b-r4-unified` with this lesson's own `engine_local`.

This is not a change request. The SME's notes are **implemented** in `3_BUILD/`, including the game. `1_SPEC/IMPLEMENTATION_STATUS.md` says, page by page, what was built, what differs and why.

**v4 (2026-12-07): the UI layer is now the reference lesson's (HI02H11_L01_S01).** That means the
same Swiftee gates and celebration, start screen, ▶ and → buttons, SFX and background music. The
content and the SME's page-by-page changes are unchanged from v3. Rebuild with
`4_SOURCE/engine_local/port_reference_ui.py`; details are in `4_SOURCE/engine_local/CHANGES.md` §4.
`5_SCREENSHOTS/` still shows v3.

**v5 (2026-12-07): the game has two new looks, from the approved design canvas.** Stages 1-3 are
«नदी किनारे» (storybook riverside: paper sky, ghat temple, river with boats and lotus, reeds, a wooden
boardwalk, brown-ink outlines, torn-paper word cards, Kalam lettering). Stage 4, where the treasure
is, is «शाम का मेला» (sunset fair: Ferris wheel and dome silhouettes, stalls, bunting, lanterns,
marigolds, a brick path, diya coins). Each background layer scrolls at its own speed (parallax).
GSAP 3.13 (`3_BUILD/assets/js/gsap.min.js`) adds squash and stretch, card and coin pops, HUD bumps,
the intro and a curtain between stages. The game's rules, VO, course and signals are unchanged.
It needs no network: the Kalam font is in `3_BUILD/assets/fonts/`. If GSAP is missing, or the
device asks for reduced motion, the game plays without the extra motion. The pre-change copy is in
`../_backup_v5_before_game_theme/Game.html`.

**v3 replaces v2.** Two changes since v2:
1. **Naming words only.** Every «… काम बताता है, नाम नहीं» explanation and «काम» chip is removed.
2. **The game is inside the lesson.** It was updated to the recommendations.

---

## Read in this order

| # | File | What it is |
|---|---|---|
| 1 | **`1_SPEC/IMPLEMENTATION_STATUS.md`** | Every SME note against the build, the game section, and the places the build differs |
| 2 | **`2_BUILT_REVIEW_DECK/HI03H05_L02_S01_Built_Review_v3.pptx`** | This build in the SME's deck format. Each slide's notes: what was BUILT, then the SME's recommendation verbatim |
| 3 | **`3_BUILD/HI03H05_L02_S01.html`** | Play it (the game is page 13) |
| 4 | `1_SPEC/HI03H05_L02_S01_SME_Review.pptx`, `_SME_RECOMMENDATIONS.md`, `recommendations/` | The SME's deck as sent, and the dictated recommendations package verbatim |
| 5 | `1_SPEC/game/` | The SME's V7 prototype as supplied, and both game briefs |

## The flow

Landing → «चलिए, शुरू करें!» → T1, T2 → «चलिए, साथ में करें!» → T3 (guided ghost-tap), G1–G8 → **«अब आपकी बारी!» → the platform game** → celebration.

## The game (`3_BUILD/Game.html`, page 13)

- **How it runs.** It opens full-screen inside the lesson in an iframe and gets its words, pictures and VO from the lesson card (slide `GM`) by postMessage. Opened on its own over http, it reads `card.json`.
- **What it is.** A Mario-style run · jump · collect · flag · treasure game.
- **Stages:** व्यक्ति → जानवर → चीज़ → जगह, each with **3 correct + 3 distractors** (12 cards in all). Every distractor is a naming word of another category.
- **Tutorial (stage 1 only):** move → jump the log and gap → the guided card दादी, which counts.
- **Hurdles:** stage-specific logs, gaps and a raised platform.
- **Mistakes and falls:**
  - A wrong card gets a soft cue, a shake and «यह … का नाम नहीं है।»; the card stays.
  - A fall returns the bird to a checkpoint and keeps its cards.
- **The flag** opens only at 3/3.
- **The end:** «12 / 12 कार्ड · 4 / 4 पड़ाव», then «आगे» opens the celebration.
- **Signals:** `game_card_correct`, `game_card_wrong`, `game_fall`, `game_stage_complete`, `game_complete`.
- **Look (v5):** river theme for stages 1-3 and mela theme for stage 4, with parallax and GSAP. See the v5 note above.
- **Optional polish for you:** a sprite-sheet Swiftee (the game draws its own bird), painted layer art in place of the canvas-drawn layers, SFX tuning.

## What is in the folder

```
1_SPEC/               the SME's deck (untouched), recommendations verbatim, status, game/ (V7 + briefs)
2_BUILT_REVIEW_DECK/  this build, in the SME's format (v3)
3_BUILD/              HI03H05_L02_S01.html + Game.html + card.json + assets/ (runnable)
4_SOURCE/             builder (content only), bhasha_moti_lib.py, notes scripts, engine_local/
                      (rope_modules.js, rope_styles.css, tapfill_snippet.js, patch_moti.py,
                      inject_train.py, CHANGES.md), art prompts, _verify_assets.py, _vo_script.json
5_SCREENSHOTS/        14 pages + _gates/ (gates + gameplay shots)
```

## Running it

```bash
cd 3_BUILD
python -m http.server 8000
```
Open `http://127.0.0.1:8000/HI03H05_L02_S01.html` over http, not as a file. Add `?slide=11` to open the game directly; `Game.html` also runs on its own.

**Rebuild (inside the factory, `FLN_Content_Factory/G3/HI03H05_L02_S01`).** Run `engine_local/patch_moti.py`, then `engine_local/inject_train.py`, then `scripts/build_skill_HI03H05_L02_S01.py`. Never hand-edit the lesson HTML.

## State of the build

| | |
|---|---|
| Voice-over | 178 clips · `_verify_assets.py` **0 FAIL / 0 WARN** |
| Images | 35 |
| JS errors | None. Cold load in a fresh Chrome profile: all 13 slides mount and every asset resolves |
| Driven in the browser | Every lesson ladder (G1, G3, G4, G5, G7), the T3 steps, the T1/T2 demos. The game played to 12/12 · 4/4 by an autopilot (falls and wrong contacts included). Page 12 → gate → game → «आगे» → celebration in the lesson |

**Ear-check (fallback voice):**
- vo_gm_tut_guide, vo_gm_wrong_1, vo_gm_ok_3_gend
- vo_t3_ask3, vo_t1_c4, vo_name_chhata, vo_name_nachna, vo_rev_g5_dadi, vo_rev_g5_kisan
