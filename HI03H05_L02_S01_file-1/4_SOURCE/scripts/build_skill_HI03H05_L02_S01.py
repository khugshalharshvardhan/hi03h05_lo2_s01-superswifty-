# -*- coding: utf-8 -*-
"""Build HI03H05_L02_S01 — Grade 3 Hindi: नाम वाले शब्द (संज्ञा).

CONTENT ONLY — the flow, the ladder, templated lines and guards live in bhasha_moti_lib.py.

Curriculum (verbatim, `curriculum/hindi_g3_skills.json`, from Hindi_fusion master_G3.xlsx):
    HI03H05_L02_S01 · कहानी या वाक्यों में आने वाले नाम वाले शब्द (संज्ञा) पहचानता है।
    LO HI03H05_L02 भाषा के मोती (monster गुलगुल) · H05 Grammar · difficulty formative 1 / challenge 5
Carried (labelled) from the old progression file, old code HI03H11_L03_S01:
    pedagogy  ट्यूटोरियल: व्यक्ति/वस्तु/जगह के नाम उभारकर दिखाएँ · गाइडेड: वाक्य में नाम वाले शब्दों पर
              टैप · स्वतंत्र: नई कहानी में स्वयं पहचाने
    misconceptions  (1) क्रिया-शब्द को भी नाम वाला शब्द समझ लेता है ('दौड़ना')
                    (2) केवल व्यक्ति के नाम गिनता है, वस्तु/जगह छोड़ देता है ('स्कूल', 'किताब')

SME REVIEW OF 2026-11-30 (the recommendations package in <bundle>/recommendations/ + the reviewed
deck's landing and game briefs) — what this revision builds:
  * the ROPE look everywhere: rope + clips + picture-and-word cards; no pearls, shells or माला
  * no top heading on Pages 2, 3, 4, 7, 9, 10 (VO carries the instruction; Swiftee lower left)
  * Page 1: title «नाम वाले शब्द» only, four cards arrive on the rope, a round ▶ play button
  * Page 2: cards slide in, word then category revealed on cue («यह है मीना।» / «मीना एक व्यक्ति
    का नाम है।»); the संज्ञा rule and its VO REMOVED
  * Page 4 (T3) becomes light GUIDED practice: ghost-tap on each naming word; the «चलिए, साथ में
    करें!» gate therefore moves before it (phases: tutorial 2 · guided 9)
  * Pages 5, 6: picture cards on the rope; prompt «नाम वाले शब्द पर टैप कीजिए।» + the three names
  * Page 8: new words तैरना · तितली · नाचना · छाता; ONE rope «नाम वाले शब्द» with two clips;
    the action words stay in the tray
  * Page 9: three category clips holding two cards each; every «सीपी» -> «क्लिप»
  * Page 10: third story line «वह लखनऊ में रहती है।» -> five target occurrences
  * Page 11: options तारा · सूरज · चाँद (all nouns; the picture decides)
  * Pages 11, 12: tap-to-fill (no «डालिए»); the sentence is read with a pause at the blank
  * gates: each VO says its title; the round-3 gate VO is for the developer's game
  * the platform game (Game.html) is the developer's — see the handoff spec

Gesture ledger (tests): tap-one (G1, G2) · tap-many in text (G3, G6) · drag-to-clip with
distractors (G4) · drag-sort 3-way (G5) · tap-to-fill (G7, G8); guided ghost-tap (T3).

Run:  PYTHONUTF8=1 py -3.13 build_skill_HI03H05_L02_S01.py
"""
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from bhasha_moti_lib import Lesson   # noqa: E402

NAAM = "नाम वाला शब्द"
L = Lesson(
    code="HI03H05_L02_S01",
    title_hi="नाम वाले शब्द", title_en="Naming words (nouns)",
    skill_hi="कहानी या वाक्यों में आने वाले नाम वाले शब्द (संज्ञा) पहचानता है।",
    landing_vo="नमस्ते दोस्त, मैं हूँ स्विफ्टी। आज हम नाम वाले शब्दों के बारे में जानेंगे।",
    landing_cards=[("मीना", "obj_meena", "👧"), ("कुत्ता", "obj_kutta", "🐕"),
                   ("गेंद", "obj_gend", "⚽"), ("स्कूल", "obj_school", "🏫")],
    recap="बहुत बढ़िया, दोस्त! आपने नाम वाले शब्द पहचानना सीख लिया!",
    word_class=NAAM,
    # Hint-3 hand on Pages 5-10 (G1-G6); sentence pages (G7, G8) glow + lock only
    hand={"G1": True, "G2": True, "G3": True, "G4": True, "G5": True, "G6": True,
          "G7": False, "G8": False},
    gate_vo={"tutorial": "चलिए, शुरू करें!",
             "guided": "चलिए, साथ में करें!",
             "practice": "अब आपकी बारी! खेल में सही नाम वाले कार्ड इकट्ठे कीजिए।"},
)

WHY_NAHIN = "यह शब्द किसी का नाम नहीं बताता।"
WHY_YAHAN = "यह शब्द यहाँ किसी का नाम नहीं बताता।"
HUNT_H1 = "फिर से पढ़िए। व्यक्ति, जानवर, चीज़ या जगह का नाम ढूँढिए।"
HUNT_H2 = "नाम वाला शब्द बताता है कि कौन है, क्या है या कहाँ है।"

slides = [
    # ================================================================ tutorial
    L.meet("T1", "नाम वाले शब्द", "आइए, देखें कि नाम वाले शब्द क्या होते हैं।", [
        ("व्यक्ति", "मीना", "obj_meena", "👧", "यह है मीना।", "मीना एक व्यक्ति का नाम है।"),
        ("जानवर", "कुत्ता", "obj_kutta", "🐕", "यह है कुत्ता।", "कुत्ता एक जानवर का नाम है।"),
        ("चीज़", "गेंद", "obj_gend", "⚽", "यह है गेंद।", "गेंद एक चीज़ का नाम है।"),
        ("जगह", "स्कूल", "obj_school", "🏫", "यह है स्कूल।", "स्कूल एक जगह का नाम है।"),
    ]),

    L.hunt_demo("T2", "वाक्य में नाम वाले शब्द देखिए।", "आइए, इस वाक्य में नाम वाले शब्द ढूँढें।", [
        ("मीना", True, "व्यक्ति", "meena"), ("स्कूल", True, "जगह", "school"), ("में",),
        ("किताब", True, "चीज़", "kitab"), ("पढ़ती",), ("है।",),
    ], [(0, "मीना एक व्यक्ति का नाम है।"), (1, "स्कूल, एक जगह का नाम है।"),
        (3, "किताब, एक चीज़ का नाम है।")],
        "इस वाक्य में तीन नाम वाले शब्द हैं—मीना, स्कूल और किताब।",
        scene="scn_meena_school", scene_emoji="📖"),

    # ================================================================ guided
    L.hunt_guided("T3", "वाक्य में नाम वाले शब्दों पर टैप कीजिए।", [
        ("बंदर", True, "जानवर", "bandar"), ("बाग़", True, "जगह", "baag"), ("में",),
        ("केला", True, "चीज़", "kela"), ("खाता",), ("है।",),
    ], [(0, "बंदर पर टैप कीजिए।", "अभी बंदर पर टैप कीजिए।", "बंदर, एक जानवर का नाम है।"),
        (1, "बाग़ पर टैप कीजिए।", "अभी बाग़ पर टैप कीजिए।", "बाग़, एक जगह का नाम है।"),
        (3, "केला पर टैप कीजिए।", "अभी केला पर टैप कीजिए।", "केला, एक चीज़ का नाम है।")],
        [],
        "इस वाक्य में तीन नाम वाले शब्द हैं: बंदर, बाग़ और केला।",
        scene="scn_bandar_baag", scene_emoji="🐒"),

    L.tap("G1", "नाम वाले शब्द पर टैप कीजिए।", "नाम वाले शब्द पर टैप कीजिए।",
          [("दौड़ना", "daudna", "obj_daudna", "🏃"), ("पतंग", "patang", "obj_patang", "🪁"),
           ("लिखना", "likhna", "obj_likhna", "✍️")], "पतंग",
          "फिर से पढ़िए। नाम वाले शब्द पर टैप कीजिए।",
          "जो शब्द किसी व्यक्ति, जानवर, चीज़ या जगह का नाम बताए, उस पर टैप कीजिए।",
          "पतंग एक चीज़ का नाम है। पतंग पर टैप कीजिए।",
          "शाबाश! पतंग एक चीज़ का नाम है।"),

    L.tap("G2", "नाम वाले शब्द पर टैप कीजिए।", "नाम वाले शब्द पर टैप कीजिए।",
          [("हँसना", "hansna", "obj_hansna", "😄"), ("खेलना", "khelna", "obj_khelna", "🤸"),
           ("बाज़ार", "bazaar", "scn_bazaar", "🏪")], "बाज़ार",
          "फिर से पढ़िए। नाम वाले शब्द पर टैप कीजिए।",
          "जो शब्द किसी व्यक्ति, जानवर, चीज़ या जगह का नाम बताए, उस पर टैप कीजिए।",
          "बाज़ार एक जगह का नाम है। बाज़ार पर टैप कीजिए।",
          "शाबाश! बाज़ार एक जगह का नाम है।"),

    L.hunt("G3", "वाक्य में नाम वाले शब्दों पर टैप कीजिए।",
           "वाक्य में नाम वाले शब्दों पर टैप कीजिए।", [
        ("राजू", True, "व्यक्ति", "raju", None, "राजू एक व्यक्ति का नाम है। राजू पर टैप कीजिए।"),
        ("खेत", True, "जगह", "khet", None, "खेत एक जगह का नाम है। खेत पर टैप कीजिए।"),
        ("में", False, None, "mein", "में, " + WHY_NAHIN),
        ("गाय", True, "जानवर", "gaay", None, "गाय एक जानवर का नाम है। गाय पर टैप कीजिए।"),
        ("चराता", False, None, "charata", "चराता, " + WHY_NAHIN),
        ("है।", False, None, "hai", "है, " + WHY_NAHIN),
    ], HUNT_H1, HUNT_H2, "शाबाश! आपने सारे नाम वाले शब्द ढूँढ लिए।",
        scene="scn_raju_khet", scene_emoji="🐄",
        summary="इस वाक्य में तीन नाम वाले शब्द हैं—राजू, खेत और गाय।", no_heading=False),

    L.sort("G4", "नाम वाले शब्दों को रस्सी की क्लिप पर लगाइए।",
           "नाम वाले शब्दों को रस्सी की क्लिप पर लगाइए।",
           [("naam", "", 1), ("naam", "", 1)], [
        ("तैरना", None, "obj_tairna", "🏊", "tairna", None, None,
         "तैरना किसी का नाम नहीं है। इसे नीचे रहने दीजिए।"),
        ("तितली", "naam", "obj_titli", "🦋", "titli", "शाबाश! तितली एक जानवर का नाम है।",
         "तितली एक जानवर का नाम है। इसे क्लिप पर लगाइए।", None),
        ("नाचना", None, "obj_nachna", "💃", "nachna", None, None,
         "नाचना किसी का नाम नहीं है। इसे नीचे रहने दीजिए।"),
        ("छाता", "naam", "obj_chhata", "☂️", "chhata", "शाबाश! छाता एक चीज़ का नाम है।",
         "छाता एक चीज़ का नाम है। इसे क्लिप पर लगाइए।", None),
    ], "फिर से पढ़िए। केवल नाम वाले शब्दों को क्लिप पर लगाइए।",
       "सोचिए, क्या यह किसी का नाम है?"),

    L.sort("G5", "हर नाम को सही क्लिप पर लगाइए।",
           "हर नाम को सही क्लिप पर लगाइए, व्यक्ति, जगह या चीज़।",
           [("vyakti", "व्यक्ति", 2), ("jagah", "जगह", 2), ("cheez", "चीज़", 2)], [
        ("दादी", "vyakti", "obj_dadi", "👵", "dadi", "शाबाश! दादी एक व्यक्ति का नाम है।",
         "दादी एक व्यक्ति का नाम है। इसे व्यक्ति वाली क्लिप पर लगाइए।", None),
        ("कलम", "cheez", "obj_kalam", "🖊️", "kalam", "शाबाश! कलम एक चीज़ का नाम है।",
         "कलम एक चीज़ का नाम है। इसे चीज़ वाली क्लिप पर लगाइए।", None),
        ("गाँव", "jagah", "scn_gaon", "🏘️", "gaon", "शाबाश! गाँव एक जगह का नाम है।",
         "गाँव एक जगह का नाम है। इसे जगह वाली क्लिप पर लगाइए।", None),
        ("किसान", "vyakti", "obj_kisan", "👨‍🌾", "kisan", "शाबाश! किसान एक व्यक्ति का नाम है।",
         "किसान एक व्यक्ति का नाम है। इसे व्यक्ति वाली क्लिप पर लगाइए।", None),
        ("गिलास", "cheez", "obj_gilas", "🥛", "gilas", "शाबाश! गिलास एक चीज़ का नाम है।",
         "गिलास एक चीज़ का नाम है। इसे चीज़ वाली क्लिप पर लगाइए।", None),
        ("नदी", "jagah", "scn_nadi", "🏞️", "nadi", "शाबाश! नदी एक जगह का नाम है।",
         "नदी एक जगह का नाम है। इसे जगह वाली क्लिप पर लगाइए।", None),
    ], "फिर से पढ़िए। हर नाम को सही क्लिप पर लगाइए।",
       "सोचिए, यह कौन है, कहाँ है या क्या है?", no_heading=True),

    L.hunt("G6", "कहानी में नाम वाले शब्दों पर टैप कीजिए।",
           "कहानी में नाम वाले शब्दों पर टैप कीजिए।", [
        ("सीमा", True, "व्यक्ति", "seema", None, "सीमा एक व्यक्ति का नाम है। सीमा पर टैप कीजिए।"),
        ("के", False, None, "ke", "के, " + WHY_YAHAN),
        ("पास", False, None, "paas", "पास, " + WHY_YAHAN),
        ("एक", False, None, "ek", "एक, " + WHY_YAHAN),
        ("बिल्ली", True, "जानवर", "billi", None, "बिल्ली एक जानवर का नाम है। बिल्ली पर टैप कीजिए।"),
        ("है।", False, None, "hai6", "है, " + WHY_YAHAN),
        "/",
        ("बिल्ली", True, "जानवर", "billi", None, "बिल्ली एक जानवर का नाम है। बिल्ली पर टैप कीजिए।"),
        ("रोज़", False, None, "roz", "रोज़, " + WHY_YAHAN),
        ("दूध", True, "चीज़", "doodh", None, "दूध एक चीज़ का नाम है। दूध पर टैप कीजिए।"),
        ("पीती", False, None, "peeti", "पीती, " + WHY_YAHAN),
        ("है।", False, None, "hai6", "है, " + WHY_YAHAN),
        "/",
        ("वह", False, None, "vah", "वह, यहाँ सीमा की जगह आया है। यह नाम वाला शब्द नहीं है।"),
        ("लखनऊ", True, "जगह", "lucknow", None, "लखनऊ एक जगह का नाम है। लखनऊ पर टैप कीजिए।"),
        ("में", False, None, "mein6", "में, " + WHY_YAHAN),
        ("रहती", False, None, "rahti", "रहती, " + WHY_YAHAN),
        ("है।", False, None, "hai6", "है, " + WHY_YAHAN),
    ], HUNT_H1, HUNT_H2, "शाबाश! आपने कहानी के सारे नाम वाले शब्द ढूँढ लिए।",
        scene="scn_seema_billi", scene_emoji="🐈"),

    L.sentence("G7", "आसमान में ", " चमक रहा है।", "सूरज", "scn_suraj", "☀️", [
        ("तारा", "tara", "obj_tara", "⭐"),
        ("सूरज", "suraj", "obj_suraj", "☀️"),
        ("चाँद", "chand", "obj_chand", "🌙"),
    ], "चित्र में आसमान में सूरज चमक रहा है। सूरज पर टैप कीजिए।",
       "शाबाश! आसमान में सूरज चमक रहा है।",
       demo={
           "pre": "रात में ", "post": " दिखाई देता है।", "answer": "चाँद", "img": "obj_chand",
           "intro": L.vo("vo_g7_demo_intro", "आइए जानते हैं कि सही शब्द चुनकर वाक्य पूरा कैसे करना है।", ext="wav"),
           "question": L.vo("vo_g7_demo_question", "देखिए, रात में क्या दिखाई देता है?", ext="wav"),
           "recap": L.vo("vo_g7_demo_recap", "रात में चाँद दिखाई देता है।", ext="wav"),
           "instruction_hi": "सही नाम वाला शब्द चुनकर वाक्य पूरा कीजिए।",
           "nudge": L.vo("vo_g7_demo_nudge", "चाँद पर टैप कीजिए।", ext="wav"),
           "cues": [0.23, 0.65, 1.07, 1.60, 1.91, 2.22],
           "replacements": {
               "तारा": {"word": "चिड़िया", "img": L.img("obj_chidiya", "🐦"), "emoji": "🐦"},
               "सूरज": {"word": "गुब्बारा", "img": L.img("obj_gubbara", "🎈"), "emoji": "🎈"},
           },
       }),

    L.sentence("G8", "माँ ", " में खाना बनाती है।", "रसोई", "scn_maa_rasoi", "👩‍🍳", [
        ("सोती", "soti", "obj_soti", "😴"),
        ("रसोई", "rasoi", "scn_rasoi", "🍳"),
        ("हँसना", "hansna", "obj_hansna", "😄"),
    ], "चित्र में माँ रसोई में खाना बना रही है। रसोई पर टैप कीजिए।",
       "शाबाश! माँ रसोई में खाना बनाती है।"),

    # ================================================================ round 3 — the platform game
    # «अब आपकी बारी!» gate, then the game (Game.html in an iframe), then the celebration. The SME's
    # recommendations package: four stages, 3 correct + 3 distractor cards each (12 in all); every
    # distractor is a naming word of ANOTHER category. Mario-style run-and-jump flow kept.
    L.game("GM", "Game.html", [
        ("व्यक्ति", [("दादी", "obj_dadi", "👵", 1), ("गेंद", "obj_gend", "⚽", 0), ("किसान", "obj_kisan", "👨‍🌾", 1),
                     ("स्कूल", "obj_school", "🏫", 0), ("मीना", "obj_meena", "👧", 1), ("कुत्ता", "obj_kutta", "🐕", 0)]),
        ("जानवर", [("कलम", "obj_kalam", "🖊️", 0), ("कुत्ता", "obj_kutta", "🐕", 1), ("गाय", "obj_gaay", "🐄", 1),
                   ("मीना", "obj_meena", "👧", 0), ("गेंद", "obj_gend", "⚽", 0), ("तोता", "obj_tota", "🦜", 1)]),
        ("चीज़", [("गाँव", "scn_gaon", "🏘️", 0), ("गेंद", "obj_gend", "⚽", 1), ("छाता", "obj_chhata", "☂️", 1),
                  ("कुत्ता", "obj_kutta", "🐕", 0), ("कलम", "obj_kalam", "🖊️", 1), ("मीना", "obj_meena", "👧", 0)]),
        ("जगह", [("स्कूल", "obj_school", "🏫", 1), ("बिल्ली", "obj_billi", "🐈", 0), ("गाँव", "scn_gaon", "🏘️", 1),
                 ("गेंद", "obj_gend", "⚽", 0), ("मीना", "obj_meena", "👧", 0), ("लखनऊ", "scn_lucknow", "🕌", 1)]),
    ], {
        "tut_move": "दाएँ जाने के लिए दायाँ तीर दबाइए। बाएँ जाने के लिए बायाँ तीर दबाइए।",
        "tut_jump": "बाधा पार करने के लिए कूदने वाला बटन दबाइए।",
        "tut_collect": "अब व्यक्ति के नाम वाले तीन कार्ड इकट्ठे कीजिए।",
        "tut_guide": "दादी एक व्यक्ति का नाम है।",
        "tut_guide2": "कूदकर दादी वाला कार्ड लीजिए।",   # one clip stopped after the first sentence on every voice
        "fall": "फिर से कोशिश कीजिए।",
        "early": "अभी कुछ सही कार्ड बाकी हैं। वापस जाकर उन्हें ढूँढिए।",
        "stage_done": "पड़ाव पूरा हुआ!",
        "final": "शाबाश! आपने सभी तरह के नाम वाले शब्द पहचान लिए।",
    }, {
        "व्यक्ति": "व्यक्ति के नाम वाले तीन कार्ड इकट्ठे कीजिए।",
        "जानवर": "जानवरों के नाम वाले तीन कार्ड इकट्ठे कीजिए।",
        "चीज़": "चीज़ों के नाम वाले तीन कार्ड इकट्ठे कीजिए।",
        "जगह": "जगहों के नाम वाले तीन कार्ड इकट्ठे कीजिए।",
    }, {
        "व्यक्ति": "यह व्यक्ति का नाम नहीं है।",
        "जानवर": "यह जानवर का नाम नहीं है।",
        "चीज़": "यह चीज़ का नाम नहीं है।",
        "जगह": "यह जगह का नाम नहीं है।",
    }),

    L.celebration(),
]

# T2 shares the recorded Meena explanation with the introductory cards.
next(slide for slide in slides if slide["id"] == "T2")["data"]["demo"][0]["audio"] = "vo_t1_c1"

if __name__ == "__main__":
    L.emit(slides)
