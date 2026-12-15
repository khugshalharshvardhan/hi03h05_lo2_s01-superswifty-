# -*- coding: utf-8 -*-
"""Speaker notes for the built review deck (v2): for every page, what was BUILT on 2026-11-30, then the
SME's recommendation VERBATIM (recommendations/recommendations_content.json and the reviewed deck's own
notes on slides 3 and 18). Writes _speaker_notes_v2.json, _gate_notes_v2.json, _runner_notes_v2.txt.

    python _build_notes_v2.py            (run from the bundle folder)
"""
import io
import json
import os
import sys

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8")
    except Exception:
        pass
B = os.path.dirname(os.path.abspath(__file__))
rec = {x["key"]: x for x in json.load(io.open(os.path.join(B, "recommendations", "recommendations_content.json"), encoding="utf-8"))}

deck_notes = {}
try:
    from pptx import Presentation
    p = Presentation(os.path.join(B, "HI03H05_L02_S01_Built_Review.pptx"))      # the SME's reviewed deck
    for i, s in enumerate(p.slides, 1):
        deck_notes[i] = s.notes_slide.notes_text_frame.text if s.has_notes_slide else ""
except Exception as e:
    print("!! could not read the SME's deck notes:", e)

BUILT = {
 "01": ["Title «नाम वाले शब्द» only (subtitle and speech bubble removed); golden rope; the four picture cards arrive one by one from the left and settle with one small swing (about 3 s in all); round yellow-orange ▶ play button, usable at once, aria-label «पाठ शुरू करें».",
        "VO: «नमस्ते दोस्त, मैं हूँ स्विफ्टी। आज हम नाम वाले शब्दों के बारे में जानेंगे।» — the dictated «सुफ्ती» is read as the mascot's name, «स्विफ्टी».",
        "Differs: the package asks to enable start only after the greeting; the deck brief asks for the play button to be usable at once. Built as the deck brief: a browser cannot play the greeting before the child's first tap.",
        "For the developer: narrow-screen two-row reflow and the occasional character idle animation (the engine's stage is a fixed 16:9)."],
 "02": ["Built as specified: no heading, no rule/संज्ञा line, no rule VO. Each card slides in along the rope with the picture only; the word appears on «यह है मीना।», the category on «मीना एक व्यक्ति का नाम है।»; the card then moves left to its place; the current card glows. आगे after the fourth card.",
        "Differs: the focus spot is to the RIGHT of the growing row, not the screen centre, so an arriving card never crosses a placed one; when all four are up the row re-centres.",
        "Kept: the opening line «आइए, देखें कि नाम वाले शब्द क्या होते हैं।» — the heading is gone, so the VO says what the screen is. Remove if not wanted."],
 "03": ["Built as specified: heading removed; collection rope with three empty clips at the top; the sentence below; the picture under it. Each naming word lights, shows its category and a copy flies to the next clip. The summary, then आगे.",
        "Changed (SME, 2026-11-30, second note): the «पढ़ती काम बताता है» explanation and its grey chip are REMOVED — the lesson talks about naming words only. पढ़ती, में, है stay plain."],
 "04": ["Built as light GUIDED practice: «बंदर बाग़ में केला खाता है।», then «बंदर पर टैप कीजिए।» with a ghost hand on बंदर; the child taps; category + explanation + card on the clip; then बाग़, केला; then the summary.",
        "Changed (SME, second note): the «खाता काम बताता है» step is REMOVED.",
        "A tap on a later naming word: «अभी … पर टैप कीजिए।» (not called wrong). A tap on any other word: soft shake + error cue, the current request again. No 3-rung ladder; nothing selected for the child.",
        "The «चलिए, साथ में करें!» gate now plays BEFORE this page (phases: tutorial 2 · guided 9)."],
 "05": ["Built: three picture cards (दौड़ना · पतंग · लिखना) on the rope; prompt «नाम वाले शब्द पर टैप कीजिए।» then the three names; taps open after. Hint ladder as specified; Hint 3 glow + lock + hand; silent after a Hint-3 finish. New art: पतंग."],
 "06": ["Built as Page 5 with हँसना · खेलना · बाज़ार. New art: खेलना (boy playing football), बाज़ार (market picture)."],
 "07": ["Built as specified: no banner, Swiftee lower left, rope at the top drawn clip by clip as words are found, sentence then picture. Prompt «वाक्य में नाम वाले शब्दों पर टैप कीजिए।». Hint 2 explains the tapped word; Hint 3 glows the next unfound word in sentence order with the hand, others locked; praise silent only if the last word was the Hint-3 one."],
 "08": ["Built as specified: तैरना · तितली · नाचना · छाता (new art for all four); ONE rope labelled «नाम वाले शब्द» with two clips; drag only the naming words; the action words stay in the tray. Per-card counters.",
        "Hint 3 on an action word: «तैरना किसी का नाम नहीं है। इसे नीचे रहने दीजिए।» (no «काम» wording, SME second note), then the first remaining naming word glows with a free clip and the hand; only that card is accepted. Done after the two nouns; no completion VO."],
 "09": ["Built as specified: no banner; one rope with three labelled clips व्यक्ति · जगह · चीज़, two hanging points under each; every «सीपी» → «क्लिप»; per-card ladder and per-card praise; no completion VO."],
 "10": ["Built: the third line «वह लखनऊ में रहती है।»; five target occurrences, each its own token (two बिल्ली); a five-clip rope; new Hint-2 lines for वह and «… यहाँ किसी का नाम नहीं बताता।» — पीती and रहती use the same line (no «काम» wording).",
        "Not changed: the picture (सीमा, cat, milk) has no Lucknow detail. Say if a new picture is wanted."],
 "11": ["Built: options तारा · सूरज · चाँद (new art for तारा, चाँद); the scene shows only the sun. Prompt, then «आसमान में … चमक रहा है।» read with a pause at the blank, then the three names.",
        "Changed: the child now TAPS the option (the first build used drag); all «डालिए» lines replaced. Hint 2 previews all three sentences; Hint 3 glow + lock, no hand."],
 "12": ["Built: content and layout unchanged; same tap-to-fill and pause-read as Page 11; Hint 3 «… रसोई पर टैप कीजिए।»."],
 "13": ["THE PLATFORM GAME — now INSIDE the lesson: after Page 12 the «अब आपकी बारी!» gate plays (VO «अब आपकी बारी! खेल में सही नाम वाले कार्ड इकट्ठे कीजिए।»), then this game fills the screen; its «आगे» opens the celebration.",
        "Updated from the supplied V7 to the recommendations: 4 stages व्यक्ति → जानवर → चीज़ → जगह, 3 correct + 3 distractors each (12 in all) with the package's words; HUD पड़ाव n/4 · category n/3 · कार्ड n/12 · coins; tutorial (move → jump → guided दादी, which counts) in stage 1 only; stage-specific logs, gaps and a raised platform; fall → checkpoint + «फिर से कोशिश कीजिए।», cards kept; flag opens only at 3/3 («अभी कुछ सही कार्ड बाकी हैं…»); one error per contact, the card stays; recorded VO, queued, no transcripts; pause + replay; end «12 / 12 कार्ड · 4 / 4 पड़ाव» + final VO + «आगे».",
        "Mario-style flow kept (run, jump, collect, flag, treasure). The two game specs disagreed (2 vs 3 per level) — built to the later package, 3 per stage.",
        "Images: the lesson's pictures + new गाय, तोता, बिल्ली, लखनऊ. The page image shows start · stage 1 tutorial · stage 3 · end."],
 "14": ["Unchanged; now follows the game."],
}
KEYS = ["p01", "p02", "p03", "p04", "p05", "p06", "p07", "p08", "p09", "p10", "p11", "p12", "game", "p13"]

notes = {}
for n, k in enumerate(KEYS, 1):
    pg = "%02d" % n
    L = ["BUILT (2026-11-30):"] + ["• " + x for x in BUILT[pg]] + ["", "SME RECOMMENDATION — " + rec[k]["title"] + " (verbatim):", "Where: " + rec[k]["areas"]]
    L += rec[k]["body"].splitlines()
    if k == "game" and deck_notes.get(18):
        L += ["", "SME GAME DEVELOPMENT BRIEF (reviewed deck, slide 18, verbatim):"] + deck_notes[18].splitlines()
    if pg == "01" and deck_notes.get(3):
        L += ["", "SME LANDING BRIEF (reviewed deck, slide 3, verbatim):"] + deck_notes[3].splitlines()
    notes[pg] = [x for x in L]
io.open(os.path.join(B, "_speaker_notes_v3.json"), "w", encoding="utf-8").write(json.dumps(notes, ensure_ascii=False, indent=2))

tr = rec["transitions"]["body"]
def part(title_start):
    lines, on = [], False
    for ln in tr.splitlines():
        if ln.startswith(("Tutorial Gate", "Guided Gate", "Independent Gate", "Navigation", "Review Cover")):
            on = ln.startswith(title_start)
        if on:
            lines.append(ln)
    return lines
gates = {
 "tutorial": ["BUILT: «चलिए, शुरू करें!» — VO is this lesson's own clip saying exactly the title.", ""] + part("Tutorial Gate"),
 "guided": ["BUILT: moved before Page 4 (T3 is now guided); VO is the lesson's own clip «चलिए, साथ में करें!», matching the title.", ""] + part("Guided Gate"),
 "round3": ["BUILT: shown after Page 12, before the game; VO «अब आपकी बारी! खेल में सही नाम वाले कार्ड इकट्ठे कीजिए।».", ""] + part("Independent Gate"),
}
io.open(os.path.join(B, "_gate_notes_v3.json"), "w", encoding="utf-8").write(json.dumps(gates, ensure_ascii=False, indent=2))

g = ["THE PLATFORM GAME — built by the DEVELOPER from the supplied Game.html (screenshot: its start screen).",
     "!! TWO SPECS DISAGREE — the SME to confirm before development:",
     "   • the deck's Game Development Brief (slide 18): 4 levels × 2 correct + 2 distractors, 8 pearls, «मोती» collection, final VO about मोती;",
     "   • the later recommendations package: 4 stages × 3 correct + 3 distractors, 12 cards, cards not pearls (the rope look).",
     "   The handoff follows the later package and lists both.",
     "Assets made for it: _game_assets/ — obj_tota, obj_billi, obj_chhata, scn_lucknow (prompts in _prompts.json); the other words reuse the lesson's images.",
     "", "SME RECOMMENDATION — " + rec["game"]["title"] + " (verbatim):"] + rec["game"]["body"].splitlines()
if deck_notes.get(18):
    g += ["", "SME GAME DEVELOPMENT BRIEF (reviewed deck, slide 18, verbatim):"] + deck_notes[18].splitlines()
io.open(os.path.join(B, "_runner_notes_v2.txt"), "w", encoding="utf-8").write("\n".join(g))
print("OK  notes: %d pages, %d gates, runner %d lines" % (len(notes), len(gates), len(g)))
