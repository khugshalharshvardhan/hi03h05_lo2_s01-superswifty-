# -*- coding: utf-8 -*-
"""v4 · Put this lesson on the reference lesson's UI layer (HI02H11_L01_S01).

The reference lesson (github.com/khugshalharshvardhan/HI02H11_L01_S01) runs the same engine
baseline (2026.08.04b-r4-unified) but carries the SME-tuned UI: start screen with drifting stars,
round play button that appears after the greeting, three-piece Swiftee gate (peek -> talk -> rest)
with the title typed on its VO cue, arrow-only आगे with its idle pulse and click SFX, the
lip-synced Swiftee celebration, paper confetti, background music bed with ducking, recorded SFX,
rotate-your-phone gate, no-translate guard and favicon.

What this script builds, in order:
    engine JS  = reference_ui/ref_engine.js
                 + this lesson's xAPI block (reference_ui/xapi_block.js; the reference has none)
                 + `activity_launched` on the play button (feeds the xAPI block)
                 + this lesson's module set (train_modules.js, produced by patch_moti.py:
                   NAAM_MEET, WORD_HUNT, ROPE_TAP, ROPE_SORT, rope landing, tap-to-fill,
                   PLATFORM_GAME), injected after the last SlideModules alias exactly as
                   inject_train.py does
    engine CSS = reference_ui/ref_engine.css + train_styles.css
    shell      = reference_ui/ref_shell.html
    card       = 3_BUILD/card.json + gate / end_anim / audio_dur (reference_ui/measured_audio.json,
                 measured from THIS lesson's own clips)

Run:   python3 port_reference_ui.py          (from anywhere; idempotent)
Writes 3_BUILD/HI03H05_L02_S01.html and 3_BUILD/card.json.
"""
import io, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(HERE, "reference_ui")
BUILD = os.path.normpath(os.path.join(HERE, "..", "..", "3_BUILD"))
CODE = "HI03H05_L02_S01"


def rd(p):
    return io.open(p, encoding="utf-8").read()


def once(src, a, b, what):
    n = src.count(a)
    if n != 1:
        sys.exit("X  %s: %d matches (want 1) for %r" % (what, n, a[:70]))
    return src.replace(a, b)


# ---------------------------------------------------------------- 0 · lesson modules from source
subprocess.run([sys.executable, "-I", os.path.join(HERE, "patch_moti.py")], check=True)
train_js = rd(os.path.join(HERE, "train_modules.js"))
train_css = rd(os.path.join(HERE, "train_styles.css"))

# ---------------------------------------------------------------- 1 · engine JS
js = rd(os.path.join(REF, "ref_engine.js"))
xapi = rd(os.path.join(REF, "xapi_block.js"))
js = once(js, "const SwiftPAL = window.SwiftPAL = {", xapi + "const SwiftPAL = window.SwiftPAL = {", "xapi block")
js = once(js,
    '''    try{ window.parent?.postMessage({type:"swiftpal:signal", payload: evt}, "*"); }catch(e){}
    this.persist();''',
    '''    try{ window.parent?.postMessage({type:"swiftpal:signal", payload: evt}, "*"); }catch(e){}
    /* ADDITIVE: the same internal signal, also mapped to the 7 outbound xAPI verbs
       (XAPI_EVENTS.md). The line above is untouched — hosts on swiftpal:signal keep working. */
    try{ _xapi(name, payload || {}); }catch(e){ /* telemetry must never break the lesson */ }
    this.persist();''', "emit hook")
js = once(js,
    '''    if(_startTapped) return;
    _startTapped = true;''',
    '''    if(_startTapped) return;
    _startTapped = true;
    try{ SwiftPAL.emit("activity_launched", { skill_code: CARD.skill_code }); }catch(e){}   /* xAPI */''',
    "activity_launched")
# the reference warms its balloon-game pop too; this lesson ships no balloon page or that clip
js = once(js, '"sfx_celebrate", "sfx_bal_pop"]', '"sfx_celebrate"]', "sfx warm list")
aliases = list(re.finditer(r"SlideModules\.[A-Z_0-9]+\s*=\s*SlideModules\.[A-Z_0-9]+;", js))
if not aliases:
    sys.exit("X  no SlideModules aliases in the reference engine")
JS_BEGIN = "/* == TRAIN MODULE SET :: BEGIN (engine_local, %s) == */" % CODE
JS_END = "/* == TRAIN MODULE SET :: END == */"
at = aliases[-1].end()
js = js[:at] + "\n\n" + JS_BEGIN + "\n" + train_js + "\n" + JS_END + "\n" + js[at:]

# ---------------------------------------------------------------- 2 · engine CSS
css = rd(os.path.join(REF, "ref_engine.css"))
css += ("\n/* == TRAIN STYLES :: BEGIN (engine_local, %s) == */\n" % CODE) + train_css + \
       "\n/* == TRAIN STYLES :: END == */\n"

# ---------------------------------------------------------------- 3 · card
card_p = os.path.join(BUILD, "card.json")
card = json.loads(rd(card_p))
M = json.loads(rd(os.path.join(REF, "measured_audio.json")))
card["gate"] = {
    "img": "assets/UI/gate_peek.webp", "peek": "assets/UI/gate_peek.webp",
    "talk": "assets/UI/gate_talk.webp", "rest": "assets/UI/gate_rest.webp",
    "peek_ms": 1520, "hold_ms": 450,
    "title_cue_ms": M["gate_title_cue_ms"], "title_voice_ms": M["gate_title_voice_ms"],
}
cel = {"cols": 6, "frames": 36, "fw": 329, "fh": 440,
       "shabaash": {"src": "cel_shabaash.webp", "pre": list(range(0, 6)), "word": list(range(6, 30)),
                    "post": list(range(30, 36))},
       "talk": {"src": "cel_talk.webp",
                "open": [0, 1, 2, 4, 5, 6, 8, 9, 10, 11, 15, 16, 20, 21, 22, 23, 24, 25, 26, 28, 29, 30, 31, 32]},
       "idle": {"src": "cel_idle.webp", "loop": [0, 1, 2, 3, 4, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]},
       "bits": M["cel_bits"], "step_ms": 25}
card["end_anim"] = cel
# The reference engine shows an in-lesson gate only where the next slide asks (data.gate_before).
# This lesson's SME flow: «चलिए, साथ में करें!» before Page 4 (T3, the first guided page) and
# «अब आपकी बारी!» before the game. The landing → tutorial gate comes from the play button.
GATES = {"T3", "GM"}
for s in card["slides"]:
    if s["id"] in GATES:
        s.setdefault("data", {})["gate_before"] = True
    elif isinstance(s.get("data"), dict):
        s["data"].pop("gate_before", None)
A = card.setdefault("assets", {})
A["audio_dur"] = M["audio_dur"]
A.setdefault("audio", {})["sfx_bg_music"] = "assets/Audio/sfx_bg_music.ogg"
for k in [k for k in M["audio_dur"] if k.startswith("sfx_")]:
    A["audio"].setdefault(k, "assets/Audio/%s.ogg" % k)
card_txt = json.dumps(card, ensure_ascii=False, indent=2)
io.open(card_p, "w", encoding="utf-8").write(card_txt + "\n")

# ---------------------------------------------------------------- 4 · shell
html = rd(os.path.join(REF, "ref_shell.html"))
for k, v in (("<title>@@TITLE@@</title>", "<title>SwiftPAL · %s · %s</title>" % (CODE, card["title"]["hi"])),
             ("/*@@CSS@@*/", css), ("@@CARD@@", "\n" + card_txt + "\n"), ("/*@@JS@@*/", js)):
    html = once(html, k, v, "shell " + k[:12])
out = os.path.join(BUILD, CODE + ".html")
io.open(out, "w", encoding="utf-8").write(html)
print("OK  %s  %.0f KB  (engine: reference UI + %s modules + xAPI)" % (out, len(html.encode("utf-8")) / 1024, CODE))
