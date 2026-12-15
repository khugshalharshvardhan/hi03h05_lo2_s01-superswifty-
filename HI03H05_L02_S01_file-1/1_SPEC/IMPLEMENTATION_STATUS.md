# HI03H05_L02_S01 · नाम वाले शब्द (संज्ञा) — implementation status

**Built to the SME's review of 2026-11-30.** This revision is **dev-ready**.

**Follow-up notes (same day), both applied:**
1. **Naming words only.** «पढ़ती काम बताता है / नाम नहीं, काम» and every similar explanation and «काम» chip is removed from the whole lesson (Pages 3, 4, 7, 8, 10). A build guard now rejects «काम» in any VO line or chip.
2. **The platform game is inside the lesson.** It was updated to the recommendations and plays after the «अब आपकी बारी!» gate, before the celebration. The Mario-style flow is kept.

**Sources of the review**
- `recommendations/` — the dictated, page-by-page package. It is the fullest and latest source, and it is the spec this build follows.
- The reviewed deck `HI03H05_L02_S01_Built_Review.pptx`. Its slide 3 holds the landing brief and slide 18 the game brief. Slides 4–16 and 19 still carry the first build's DRAFT notes, unedited.

**Built deck:** `HI03H05_L02_S01_Built_Review_v3.pptx`. Each slide's notes give what was BUILT, then the SME's recommendation verbatim.

**Phases:** landing · gate · tutorial 2 · gate · guided 9 · gate «अब आपकी बारी!» · the game · celebration (13 screens).

## Page by page

| Page | id | Mechanic | What the SME asked | Built | Notes |
|---|---|---|---|---|---|
| 1 | landing | rope landing | Title only; cards arrive on a rope; ▶ play button | ✅ | See differences 1–2 |
| 2 | T1 | NAAM_MEET | No heading; rule removed; image → word → category on cue | ✅ | See difference 3 |
| 3 | T2 | WORD_HUNT auto | Rope on top; sentence; picture below; copies hang on clips | ✅ | «पढ़ती काम…» step removed |
| 4 | T3 | WORD_HUNT steps | Guided ghost-tap; «अभी … पर टैप कीजिए।» | ✅ | Gate moved before it; «खाता काम…» step removed |
| 5 | G1 | ROPE_TAP | Picture cards on the rope; names read; ladder | ✅ | New art: पतंग |
| 6 | G2 | ROPE_TAP | as G1 | ✅ | New art: खेलना, बाज़ार |
| 7 | G3 | WORD_HUNT | No banner; rope grows; ladder | ✅ | |
| 8 | G4 | ROPE_SORT | तैरना · तितली · नाचना · छाता; one rope, 2 clips; distractor Hint 3 | ✅ | New art ×4 |
| 9 | G5 | ROPE_SORT | 3 category clips × 2; «सीपी» → «क्लिप» | ✅ | |
| 10 | G6 | WORD_HUNT | 3rd line «वह लखनऊ में रहती है।», 5 targets | ✅ | Picture unchanged (difference 6) |
| 11 | G7 | SENTENCE_COMPLETE | तारा · सूरज · चाँद; tap; read with a pause | ✅ | Now tap, not drag |
| 12 | G8 | SENTENCE_COMPLETE | Unchanged except tap wording | ✅ | |
| 13 | GM | PLATFORM_GAME | The game per the package: 4 stages × (3 correct + 3 distractors) | ✅ | Game.html in an iframe; config from the card |
| 14 | CEL | CELEBRATION | Unchanged; shown after the game | ✅ | |

**Gates**
- **Tutorial gate.** Own VO: «चलिए, शुरू करें!».
- **Guided gate.** Moved before Page 4, with its own VO «चलिए, साथ में करें!».
- **Round-3 gate.** Shown after Page 12, with VO `vo_pt_practice.ogg`: «अब आपकी बारी! खेल में सही नाम वाले कार्ड इकट्ठे कीजिए।». The game slide is phase `practice`; the celebration is `independent`, the same round, so there is no second gate.

## Where the build differs from the text, and why

1. **Start button on the landing.**
   - The package says to enable it only after the greeting; the deck brief says to keep it usable at once.
   - Built (v3): usable at once. A browser cannot play the greeting before the child's first tap.
   - **v4:** now follows the package. The ▶ stays hidden while the greeting plays, then pops in and pulses.
     - The greeting autoplays where the browser allows it.
     - Otherwise the first tap starts it.
     - A watchdog releases the button if the clip stalls.
2. **Mascot name.** The package spells the dictated name «सुफ्ती». The mascot is «स्विफ्टी» (Swiftee) everywhere, including the deck's own landing VO and the game brief, so all new VO says «स्विफ्टी».
3. **Page 2 focus spot.**
   - The focus spot is to the right of the growing row, not at screen centre, so an arriving card never passes over a placed one. When all four cards are up, the row re-centres.
   - The opening line «आइए, देखें कि नाम वाले शब्द क्या होते हैं।» is kept, because the heading is gone.
4. **Pages 11–12 input.**
   - The first build used drag. The review describes and voices a tap («… पर टैप कीजिए»), so both pages are now tap-to-fill (`data.tap_fill`).
   - The sentence is read as two clips with a 650 ms pause at the blank.
5. **Page 4 prompt.** The SME's entry VO is the sentence itself, so `vo_t3_line` is also the slide's prompt. This lets the asset checker see a spoken prompt.
6. **Page 10 picture.** It is unchanged (सीमा, cat, milk) and has no Lucknow detail. A new picture can be made if wanted.
7. **The platform game — the two specs disagreed.**
   - The deck brief: 2 per level, 8 pearls.
   - The package: 3 per stage, 12 cards.
   - Built to the package, which is later and is the one the follow-up note points to («रिकमेंडेशन के अकॉर्डिंग»). The opening VO about «जादुई मोती» from the deck brief is not used, because cards replace pearls.
   - The title «स्विफ्टी और भाषा के मोती» is kept as the SME's own.
8. **«काम».** Removed everywhere on the SME's follow-up note, including the package's own «पढ़ती … काम treatment» and «तैरना काम बताता है». Wrong taps on verbs now hear «… यह शब्द किसी का नाम नहीं बताता।». On Page 8 the action words remain as distractors («… किसी का नाम नहीं है। इसे नीचे रहने दीजिए।»).

## Engine (per-game `engine_local/`; the shared engine is untouched)
- **New module code.** `rope_modules.js` and `rope_styles.css` hold the rope kit, NAAM_MEET, WORD_HUNT (auto / steps / free hunt), ROPE_TAP, ROPE_SORT and the rope landing. `tapfill_snippet.js` adds tap-to-fill to SENTENCE_COMPLETE.
- **How they are applied.** `patch_moti.py` inserts all of them (it is idempotent and starts from `_pristine/`). Then run `inject_train.py`, then the builder.
- **`data.no_heading`.** Hides the top heading and moves Swiftee to the lower left. It works by wrapping `mountSlide`, so the class is set for every slide.
- **Stale callbacks are blocked.** Every chain and safety timer is bound to its own slide (`state.idx`). A read-through stops when the slide changes. This was found while testing.

## Verification (2026-11-30)
- **Build guards:**
  - engine;
  - flow (tutorial 2 · guided 9 · independent 1);
  - register (आप);
  - theme guard (no सीपी, माला, मोती, डालिए or सुफ्ती in any line);
  - hint completeness;
  - clip capacity;
  - audio.
- **`_verify_assets.py`: 0 FAIL / 0 WARN.** 178 clips, 35 images, none truncated.
- **Cold load in a fresh Chrome profile:** all 13 slides mount, 0 JS errors, every asset resolves.
- **Driven in the browser, with voice order logged:**
  - **G5:** Hint 1 → name + Hint 2 → reveal, with glow, frozen cards and the hand. Other cards are refused during Hint 3, the guided placement is silent, per-card praise plays, there is no completion VO, and आगे opens.
  - **G4:** distractor Hint 3 says «तैरना काम बताता है…», then guides तितली. Only तितली is accepted, and the distractors stay in the tray.
  - **T3:** ghost hand on every step; an early tap on a later noun plays «अभी … पर टैप कीजिए।»; a non-name tap repeats the request. After the three cards, खाता is shown as «काम» and the summary plays.
  - **G3:** Hint 2 «why» line; Hint 3 glow with the other words locked; praise at the end.
  - **G1:** names read after the prompt; ladder; silent after Hint 3; the hand goes away.
  - **G7:** prompt → pause-read → names; tap-to-fill; Hint 2 previews; no hand; silent after Hint 3.
  - **T1 and T2:** the full demos run, with voice order as specified; आगे opens at 24 s and 25 s.

## Ear-check (clips voiced by a fallback voice or a wrapper)
- **This revision:**
  - vo_t3_ask3 (Kore), vo_t1_c4 (Kore), vo_name_chhata (danda), vo_name_nachna (Aoede)
  - vo_rev_g5_dadi and vo_rev_g5_kisan (wrapped)
  - game: vo_gm_tut_guide (danda), vo_gm_wrong_1 (Aoede), vo_gm_ok_3_gend (Kore)
- **Earlier, still in use:**
  - vo_name_daudna, vo_name_hansna, vo_name_khet, vo_name_gaay
  - vo_name_dadi, vo_name_kalam, vo_name_nadi, vo_name_raju

## The game (Game.html)
- Updated from the SME's V7 prototype (kept in `_quarantine/game_v7_supplied/`) to the package's game section. Mario-style run · jump · collect · flag · treasure.
- **Stages:** व्यक्ति → जानवर → चीज़ → जगह, each with 3 correct + 3 distractors (12 in all), using the package's words. Every distractor is a naming word of another category.
- **HUD:** पड़ाव n/4 · category n/3 · कार्ड n/12 · coins (coins are separate and never count as names); audio replay and pause buttons.
- **Stage 1 tutorial only:** move → jump the log and gap → the guided first card दादी, which counts.
- **Hurdles:** stage-specific logs, gaps and a raised platform, all drawn and collided; no blind jumps, no card over a gap.
- **Correct card:** speaks «दादी, व्यक्ति का नाम।»; input pauses while it speaks, but the landing still resolves.
- **Wrong card:** soft cue + shake + «यह व्यक्ति का नाम नहीं है।»; one error per contact, and the card stays.
- **Falls:** back to the safe checkpoint with «फिर से कोशिश कीजिए।», cards kept; a second fall at the same gap pulses the jump button.
- **Flag:** opens only at 3/3; early → «अभी कुछ सही कार्ड बाकी हैं। वापस जाकर उन्हें ढूँढिए।».
- **End:** treasure, «12 / 12 कार्ड · 4 / 4 पड़ाव», the final VO, then «आगे» returns to the lesson.
- **Voice:** recorded VO (`vo_gm_*`), queued, never cut off; no on-screen transcripts.
- **Single source:** words, pictures and VO come from the lesson card (slide `GM`) by postMessage, or from `card.json` when Game.html is opened alone.
- **Verified:** played through 4/4 stages by an autopilot (12/12, falls and wrong contacts included). In the lesson: Page 12 → gate «अब आपकी बारी!» → game (config received) → «आगे» → celebration.

## For the developer
- The landing's narrow-screen two-row reflow and the occasional character idle animation (the engine stage is a fixed 16:9).
- Optional polish from the deck brief: a sprite-sheet Swiftee (the game draws its own bird), parallax art and SFX tuning.
