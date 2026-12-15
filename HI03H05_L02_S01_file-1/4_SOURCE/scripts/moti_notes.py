# -*- coding: utf-8 -*-
"""DRAFT speaker notes for «भाषा के मोती» review decks, in the section order the SME writes
(Heading / On Screen / VO / Hint 1-2-3 / Developer Notes). Generated from card.json; every note
opens with a DRAFT banner so generated text is never mistaken for a signed-off spec.

    python moti_notes.py <bundle_dir>      -> <bundle>/_speaker_notes.json
"""
import json
import os
import sys

DRAFT = "[DRAFT — generated from the card for the SME's first review. Not yet reviewed.]"


def _t(card, vid):
    return (card["assets"]["audio_text"] or {}).get(vid, "")


def _q(card, vid):
    t = _t(card, vid)
    return "“%s”" % t if t else "—"


def draft(card):
    out = {"01": [DRAFT, "Recommendation: Landing, %s" % card["title"]["hi"],
                  "On screen", "A string of pearls carrying " + ", ".join(c["word"] for c in card["landing_hero"]["cells"]) + ".",
                  "VO", _q(card, "vo_landing")]}
    for n, s in enumerate(card["slides"], 2):
        a, d, t = s.get("audio") or {}, s.get("data") or {}, s["type"]
        hand = "Show a hand nudge on the correct answer." if d.get("hint3_hand") else "No hand — glow and lock only."
        L = [DRAFT, "Recommendation: %s, %s, %s" % (s["id"], t, s["phase"]),
             "Heading / Question Text:", "“%s”" % s.get("prompt_hi", "")]
        if t == "NAAM_MEET":
            L += ["VO:", _q(card, a.get("prompt"))]
            for c in d["cards"]:
                L += ["%s — %s: %s" % (c["cat"], c["word"], _q(card, c["audio"]))]
            L += ["Rule (on screen): “%s”" % d.get("rule", ""), "Rule VO: " + _q(card, d.get("rule_audio")),
                  "One card lit at a time; आगे after the rule line."]
        elif t == "WORD_HUNT" and d.get("auto"):
            words = " ".join(x["w"] for x in d["tokens"] if not x.get("br"))
            L += ["On Screen:", "Scene on the left; the sentence as word chips: “%s”; an empty माला of %d pearls below."
                  % (words, sum(1 for x in d["tokens"] if x.get("t"))),
                  "VO:", _q(card, a.get("prompt")), _q(card, a.get("line"))]
            for st in d["demo"]:
                L += ["%s → %s" % (d["tokens"][st["i"]]["w"], _q(card, st["audio"]))]
            L += [_q(card, a.get("summary")),
                  "Each naming word lights, shows its kind (व्यक्ति / जानवर / चीज़ / जगह) and becomes a pearl; the verb is shown as «काम», not a name."]
        elif t == "WORD_HUNT":
            words = " ".join(x["w"] for x in d["tokens"] if not x.get("br"))
            tg = [x["w"] for x in d["tokens"] if x.get("t")]
            L += ["On Screen:", "Scene on the left; the text as word chips: “%s”; an empty माला with one pearl per naming word (%d)." % (words, len(tg)),
                  "Instruction VO:", _q(card, a.get("prompt")), "Then the sentence is read: " + _q(card, a.get("line")),
                  "Correct: every naming word — " + ", ".join(tg) + ". Each tap strings a pearl and speaks the word.",
                  "Completion VO:", _q(card, a.get("correct")),
                  "Hint 1 — 1st wrong tap: shake the chip. No highlight, no hand.", "VO:", _q(card, a.get("hint1")),
                  "Hint 2 — 2nd wrong tap: say why THAT word is not a name, then:"]
            for x in d["tokens"]:
                if x.get("why"):
                    L += ["  %s → %s" % (x["w"], _q(card, x["why"]))]
            L += ["Then: " + _q(card, a.get("hint2")),
                  "Hint 3 — 3rd wrong tap: glow the next naming word, freeze the rest, wait. " + hand]
            seen = set()
            for x in d["tokens"]:
                if x.get("reveal") and x["reveal"] not in seen:
                    seen.add(x["reveal"])
                    L += ["  " + _q(card, x["reveal"])]
            L += ["Developer Notes:", "One wrong-tap counter for the screen. Taps locked while any VO plays. After a Hint-3 finish, no praise VO."]
        elif t == "TRAIN_TAP":
            words = [c["word"] for c in d["coaches"]]
            L += ["On Screen:", "Three pearl shells: " + " · ".join(words) + ". No highlight before the answer.",
                  "Instruction VO:", _q(card, a.get("prompt")),
                  "Correct Answer: " + d["target"], "Correct Response VO:", _q(card, a.get("correct")),
                  "Hint 1:", _q(card, a.get("hint1")),
                  "Hint 2: read all three words, then:", _q(card, a.get("hint2")),
                  "Hint 3: glow %s, lock the other two, wait. %s" % (d["target"], hand), _q(card, a.get("hint3")),
                  "Developer Notes:", "One wrong-attempt counter for the screen."]
        elif t == "TRAIN_SORT":
            L += ["On Screen:", "Shells: " + " · ".join(b["label"] for b in d["bins"]) +
                  ". Cards (picture + word), in this order: " + " · ".join(c["word"] for c in d["cards"]),
                  "Instruction VO:", _q(card, a.get("prompt")),
                  "Correct Response VO — Play Only the Matching Line:"] + [_q(card, c["correct"]) for c in d["cards"]]
            L += ["Hint 1:", _q(card, a.get("hint1")),
                  "Hint 2: read only the dropped word, then:", _q(card, a.get("hint2")),
                  "Hint 3: glow the card and its shell, freeze the others. " + hand]
            L += [_q(card, c["reveal"]) for c in d["cards"]]
            L += ["Completion: no extra VO.", "Developer Notes:", "A separate wrong-attempt counter per card."]
        elif t == "SENTENCE_COMPLETE":
            L += ["On Screen:", "Scene left; “%s ___ %s” right; options: %s" % (
                  d["sentence_pre"].strip(), d["sentence_post"].strip(), " · ".join(o["word"] for o in d["options"])),
                  "Instruction VO:", _q(card, a.get("prompt")),
                  "Correct Answer: " + d["answer"], "Correct Response VO:", _q(card, a.get("correct")),
                  "Hint 1:", _q(card, a.get("hint1")),
                  "Hint 2: the sentence with each option previewed, then:", _q(card, a.get("hint2")),
                  "Hint 3: glow the answer and the blank, lock the others. " + hand, _q(card, a.get("hint3"))]
        elif t == "CELEBRATION":
            L = [DRAFT, "CELEBRATION — no text on the page. VO:", _q(card, a.get("prompt"))]
        out["%02d" % n] = L
    return out


if __name__ == "__main__":
    b = sys.argv[1]
    card = json.load(open(os.path.join(b, "card.json"), encoding="utf-8"))
    json.dump(draft(card), open(os.path.join(b, "_speaker_notes.json"), "w", encoding="utf-8"),
              ensure_ascii=False, indent=2)
    print("OK  %s/_speaker_notes.json" % b)
