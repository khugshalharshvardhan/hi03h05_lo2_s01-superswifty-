# HI03H05_L02_S01 — the SME's recommendations, verbatim

Two sources, both reproduced below exactly as received (2026-11-30):

1. **The dictated recommendations package** (`recommendations/HI03H05_L02_S01_Recommendations_Copy_Paste.txt`, with an HTML version and page photos alongside).
2. **The reviewed deck's own notes** — slide 3 (landing brief) and slide 18 (game development brief). The deck's other slides still carry the first build's DRAFT notes and are not repeated here.

---

## 1 · The recommendations package

```text
﻿नाम वाले शब्द Developer Recommendations
HI03H05_L02_S01
30 November 2026

यह फ़ाइल डेवलपर को देने के लिए slide-wise recommendations का पूरा draft है। लिखने का ढाँचा आपके sample जैसा रखा गया है: developer instructions English में और learner-facing text/VO हिन्दी में। हर section की तस्वीर supplied PPT से निकाली गई है; यह current screen है, revised design mockup नहीं।

पेज नंबर आपके lesson pages हैं; “PPT slide” वास्तविक PowerPoint position है। किसी recommendation को PPT में डालते समय उसी mapped slide के Notes pane में पूरा block डालें। “कहाँ बदलाव करना है” में screen के संबंधित हिस्से दिए हैं। आपकी पहली numbering correction के अनुसार व्यक्ति/जगह/चीज़ वाला पेज Page 9 और सीमा की कहानी Page 10 है।

Suggested content: Page 8 = तितली, तैरना, छाता, नाचना; Page 10 = लखनऊ वाली तीसरी पंक्ति, कुल 5 target occurrences; Page 11 = सूरज के साथ चाँद/तारा distractors; game = हर category के 3 सही cards, कुल 12। मूल PPT और lesson/game files में बदलाव नहीं किए गए हैं।

PAGE MAPPING

Page 1 · Landing · नाम वाले शब्द → PPT slide 3
Page 2 · Meet the four kinds of names · T1 → PPT slide 5
Page 3 · Sentence tutorial · T2 → PPT slide 6
Page 4 · Guided sentence practice · T3 → PPT slide 7
Page 5 · Pick a naming word · G1 → PPT slide 9
Page 6 · Pick a naming word · G2 → PPT slide 10
Page 7 · Find naming words in a sentence · G3 → PPT slide 11
Page 8 · Select and drag only naming words · G4 → PPT slide 12
Page 9 · Sort names by category · G5 → PPT slide 13
Page 10 · Naming words in a story · G6 → PPT slide 14
Page 11 · Complete the sentence · G7 → PPT slide 15
Page 12 · Complete the sentence · G8 → PPT slide 16
Game · Platform collection · Three names per category → PPT slide 18
Page 13 · Final celebration · CEL → PPT slide 19
Review cover and phase transitions → PPT slide 1, 2, 4, 8, 17

Recommendation — Overall Developer Notes

Use the rope, clips and hanging cards consistently wherever specified. Preserve the existing lesson colour family and child-friendly style; final typeface/colour choices may follow the design. Do not retain shell, pearl or box destinations on pages explicitly converted to clips. Keep sentence-completion Pages 11 and 12 in their existing interaction style.

Use the same mascot throughout. The dictated new VO name is “सुफ्ती”; existing sources use “स्विफ्टी”. Apply the dictated spoken form to new copy, and align all new recordings before production so the name does not alternate. Use “आप/कीजिए” consistently in learner instructions.

All VO in quotation marks is intended spoken copy. English implementation labels and notes are for the developer, not on-screen child text. Use exact Hindi words and full matras, with text separate from illustrations. New content suggested in this recommendation is identified as suggested; it replaces only the listed examples/options.

Keep answer taps/drags locked while required VO, reveals or answer-placement animations play. Audio replay preserves found answers and error counters; a deliberate full activity restart resets them. Do not let rapid repeated input add multiple cards, count duplicate errors or start overlapping audio. Handle audio load failure with an accessible retry and no hidden early auto-completion.

Hint ladder on guided scored pages: first error = clarify, second = stronger spoken clue, third = reveal with restricted interaction. Hand guidance appears at Hint 3 on Pages 5–10 only; Page 4 is the explicitly guided ghost-tap exception. Pages 11–12 use glow/lock without a hand. Page 8 has its own distractor-to-next-noun recovery. Page 3 is an automatic tutorial. The platform game uses its separate control-tutorial/independent-practice logic.

No automatic answer placement after Hint 3. Wait for the child's tap/drag. After that placement, use visual/SFX success without repeated praise VO. On Pages 7 and 10, suppress completion praise when the final target was just completed through Hint 3. Correct answers reached earlier stop their pending hint sequence.

Wrong-attempt scopes: one per screen on Pages 5, 6, 7, 10, 11 and 12; one per source card on Pages 8 and 9. Correct partial responses do not reset a screen's cumulative counter. Background taps, audio-locked input, name-only taps on draggable cards, and outside drops do not count. Keep completed items locked through all later hints. Idle prompts do not increment error counters; do not show an early answer-revealing hand on an otherwise independent guided question.

Keep आगे disabled until the activity-specific completion condition and final feedback finish. Page 2 must no longer wait for the deleted संज्ञा rule; Page 8 must wait for two nouns, not all four cards; Page 10 must wait for five target occurrences; the game must require three correct cards in every category. Derive counts from target data rather than hardcoded artwork.

Developer may select suitable SFX: rope reveal/slide, clip-click, card pickup/drop, light error, success sparkle, game jump/coin/landing and celebration. Use brief effects, always below VO. No unsolicited new explanatory text in the child's play area.

Update written content, images, recorded VO, hint/reveal audio, token/card IDs, answer mappings, progress counters and completion checks together. Remove stale सीपी/माला directions from rewritten pages. Cancel timers, animation callbacks and speech on page exit. Verify touch and keyboard paths, audio replay, Hindi line wrapping, card capacity, every hint level, no duplicate scoring and the complete lesson → game → celebration flow.


========================================================================
Page 1 · Landing · नाम वाले शब्द
PPT slide: 3
कहाँ बदलाव करना है: Top title and subtitle; centre rope and four cards; mascot speech bubble; start button.

Recommendation

Heading / On Screen:
Keep only “नाम वाले शब्द” as the lesson title. Remove the subtitle “हर किसी का एक नाम है!” and the mascot speech-bubble text. Keep the start and audio controls. The title font, treatment and colour may change to suit the design; preserve clear Hindi letterforms and contrast.

Entry Animation:
Show the title and mascot, then reveal the rope. Attach the picture-and-word cards with clips one at a time: मीना → कुत्ता → गेंद → स्कूल. Each new clip should close visibly, followed by a small card settle/sway. Keep previous cards visible; do not reveal all four at once. Use clear pictures matching the four names. Retain the supplied character identity consistently across the lesson; use “सुफ्ती” in the new VO as dictated.

Instruction VO:
“नमस्ते दोस्त, मैं हूँ सुफ्ती। आज हम नाम वाले शब्दों के बारे में जानेंगे।”
Play this greeting during the entrance sequence without competing spoken card names. This page introduces the lesson; category explanations belong to Page 2.

Interaction / Completion:
This is a watch-and-start screen. Do not score taps on the decorative cards. Enable “शुरू करें” only after the greeting and all four card entrances finish. A start tap proceeds to the tutorial transition. Audio replay repeats the greeting without duplicating cards or changing completion state.

SFX:
Developer may select suitable soft rope movement, light card whoosh and clip-click sounds. Keep SFX below the VO and avoid four loud overlapping effects.

Developer Notes:
Use separate title, rope, clip, image and text assets so the sequence can animate. The PPT landing artwork contains baked-in text; do not use it as one flattened final interactive screen. Remove old landing copy/audio from this route. Cancel pending audio and animations when leaving the page.

========================================================================
Page 2 · Meet the four kinds of names · T1
PPT slide: 5
कहाँ बदलाव करना है: Remove top heading and bottom rule strip; replace centre static card row with the rope sequence; keep mascot lower left.

Recommendation

Heading / Rule Changes:
Remove the heading “नाम वाले शब्द”. Remove the complete bottom definition/rule, including “संज्ञा”, and its rule VO. Do not leave a blank rule panel or wait for the deleted rule audio before enabling आगे.

On Screen / Entry Animation:
Show one rope. Slide the मीना picture card along the rope into the centre focus position. Initially show its image only. Reveal “मीना” when the VO names her; reveal the category “व्यक्ति” when the VO says व्यक्ति. Apply the existing active-card highlight during its explanation. Once finished, move this card left into its completed position, still clipped to the rope.
Repeat for कुत्ता → गेंद → स्कूल. Retain earlier completed cards, with only the current card highlighted. Plan final card spacing so all four remain legible and inside the screen. Do not show a category or word before its spoken cue.

VO and Text Reveal — In This Order:
1. “यह है मीना। मीना एक व्यक्ति का नाम है।” Image → मीना → व्यक्ति.
2. “यह है कुत्ता। कुत्ता एक जानवर का नाम है।” Image → कुत्ता → जानवर.
3. “यह है गेंद। गेंद एक चीज़ का नाम है।” Image → गेंद → चीज़.
4. “यह है स्कूल। स्कूल एक जगह का नाम है।” Image → स्कूल → जगह.

Image Requirements:
मीना: a clear, recognisable girl, consistent with the landing card. कुत्ता: a clear dog. गेंद: one recognisable ball. स्कूल: a recognisable school building. Use a consistent child-friendly style, minimal background detail and sufficiently large images. Use readable live text for all eight labels.

Completion / Next Button:
This remains a tutorial. No answer attempts or hints. After the school explanation and final positioning finish, enable आगे. Do not add another definition or summary screen here.

SFX / Developer Notes:
Use light rope-slide and clip sounds below VO. Retain the existing one-card-at-a-time highlight logic, replacing fixed tiles with clipped cards. Time label reveals to the recorded VO cues, rather than an unrelated fixed timer. Keep the mascot at lower left and the replay control accessible. Replay must not create extra cards.

========================================================================
Page 3 · Sentence tutorial · T2
PPT slide: 6
कहाँ बदलाव करना है: Remove top heading; move collection rope to top; place sentence below rope and scene beneath the sentence; mascot lower left.

Recommendation

Heading / Layout:
Remove the visible heading “वाक्य में नाम वाले शब्द देखिए।” Give this direction through VO. Move the rope from below the sentence to the top of the activity. Reserve three clips for the three naming words. Place “मीना स्कूल में किताब पढ़ती है।” below the rope, with the matching school-reading scene underneath. Keep सुफ्ती at lower left without covering text or art.

Entry / Instruction VO:
Show the scene and the complete sentence in regular text colour, with no preselected answers. Start with an empty collection rope.
“आइए, इस वाक्य में नाम वाले शब्द ढूँढें।”
Then read: “मीना स्कूल में किताब पढ़ती है।”

Automatic Tutorial — Preserve the Full Explanation:
1. Highlight मीना as its explanation plays: “मीना, एक लड़की का नाम है।” Show व्यक्ति associated with that word. Animate a copy onto the first clip.
2. Highlight स्कूल: “स्कूल, एक जगह का नाम है।” Show जगह; attach a copy to the second clip.
3. Highlight किताब: “किताब, एक चीज़ का नाम है।” Show चीज़; attach a copy to the third clip.
4. Indicate पढ़ती with the existing neutral/grey काम treatment: “पढ़ती, यह काम बताता है, नाम नहीं।” Do not attach पढ़ती to the rope.
Keep में and है। unselected. Preserve the complete sentence in place; moving a copy must not remove its original word.

Summary VO:
“इस वाक्य में तीन नाम वाले शब्द हैं: मीना, स्कूल और किताब।”

Interaction / Completion:
This page is fully demonstrated by the system. Do not require the child to tap. Keep आगे disabled until all demonstrations, three card attachments and summary VO finish. No wrong-attempt counters or Hint 1/2/3 are required here.

SFX / Developer Notes:
Keep the current sequential word-highlighting and category explanation logic. Change the collection visual from pearls to cards hanging from clips. Use soft highlight/clip sounds. Replay should restart the demonstration in a controlled way, resetting only this page's visual sequence. On exit, cancel all callbacks and audio so आगे cannot unlock on the next page.

========================================================================
Page 4 · Guided sentence practice · T3
PPT slide: 7
कहाँ बदलाव करना है: Remove heading; top rope with three clips; sentence and scene below; ghost tap on current word; mascot lower left.

Recommendation

Mode / Layout:
Convert the current automatic tutorial into light guided practice. Use the same top-rope layout, sentence preservation, category labels and card-attachment behaviour specified for Page 3. Remove the visible heading. Keep the sentence “बंदर बाग़ में केला खाता है।” and matching scene. Use बाग़ consistently: the dictated “बाघ पर टैप” refers here to the garden word बाग़, not a tiger.

Entry / Instruction VO:
“बंदर बाग़ में केला खाता है।”
Then: “बंदर पर टैप कीजिए।” Show a ghost hand tapping बंदर. After VO, wait for the child’s actual tap; the ghost must not submit an answer.

Guided Sequence and Correct Feedback:
1. Child taps बंदर → remove the current ghost; highlight the original word and show जानवर. Play “बंदर, एक जानवर का नाम है।” Attach its copy to clip 1.
2. Play “बाग़ पर टैप कीजिए।” Show a ghost tap on बाग़. Child taps → highlight, show जगह and play “बाग़, एक जगह का नाम है।” Attach its copy to clip 2.
3. Play “केला पर टैप कीजिए।” Show a ghost tap on केला. Child taps → highlight, show चीज़ and play “केला, एक चीज़ का नाम है।” Attach its copy to clip 3.
4. Preserve the action-word explanation: indicate खाता with the neutral काम treatment and play “खाता, यह काम बताता है, नाम नहीं।” Never collect खाता. Keep में and है। uncollected.
5. Summary: “इस वाक्य में तीन नाम वाले शब्द हैं: बंदर, बाग़ और केला।”

Wrong Tap / Guided Recovery:
Only the currently requested word completes the current step. An early tap on a later naming word is not a conceptual error: say “अभी बंदर पर टैप कीजिए।” / “अभी बाग़ पर टैप कीजिए।” / “अभी केला पर टैप कीजिए।” as applicable; do not call the later noun incorrect.
For a non-name tap, lightly shake that word and repeat the current instruction after a soft error cue. Keep the ghost on the current target and wait again. Do not auto-select or advance. This page provides guidance from the start, so do not add a separate three-error reveal ladder.

Next Button / Developer Notes:
Lock answer taps during VO and card animation. Already completed words cannot add duplicate cards. Retain the whole sentence and all three successful highlights. Enable आगे only after all three child taps, खाता explanation and summary finish. Keep SFX soft. Replace the old auto:true demonstration path with step-driven interaction; update phase metadata so this page is reported as guided. The ghost is an explicit exception to the later pages' Hint-3-only hand rule.

========================================================================
Page 5 · Pick a naming word · G1
PPT slide: 9
कहाँ बदलाव करना है: Keep instruction at top; replace centre shells with three picture cards clipped to a rope; remove inner screen/panel.

Recommendation

Heading / Question Text:
“नाम वाले शब्द पर टैप कीजिए।” Keep this single instruction at the top. Use the rope-and-card visual style established earlier. Remove the shell/pearl tiles and any inner screen/monitor frame; cards hang directly in the activity area. Keep the established mascot and navigation style.

Entry Animation / On Screen:
Reveal the rope, then three equally styled clipped picture-and-word cards in this order: दौड़ना · पतंग · लिखना. Each card has a large picture and the word beneath it. Initially keep all cards neutral; no correct-answer colour, glow or size advantage.

Image Requirements:
दौड़ना: a child visibly running; पतंग: a clear kite with string; लिखना: a hand or child writing with a pencil on paper. Show the actions clearly, not only a person portrait.
Use consistent child-friendly artwork with minimal background detail. Do not place category labels on the choices before selection.

Instruction and Card-name VO:
“नाम वाले शब्द पर टैप कीजिए।”
Then read the three card names in displayed order: “दौड़ना।” / “पतंग।” / “लिखना।” Enable answer taps only after these clips finish. Once answering begins, a card tap is an answer attempt, not a name-only tap.

Correct Answer / Placement:
पतंग. On a correct tap, highlight and lock this card, show a small sparkle and play a soft success chime.
Correct Response VO: “शाबाश! पतंग एक चीज़ का नाम है।”

Hint 1 — After the 1st Wrong Tap:
Lightly shake only the tapped card. Keep all choices neutral; do not show a hand.
VO: “फिर से पढ़िए। नाम वाले शब्द पर टैप कीजिए।” Allow another attempt after VO.

Hint 2 — After the 2nd Wrong Tap:
Read all three words in their displayed order, then say: “जो शब्द किसी व्यक्ति, जानवर, चीज़ या जगह का नाम बताए, उस पर टैप कीजिए।” Do not highlight the answer or show a hand. Allow another attempt after VO.

Hint 3 — After the 3rd Wrong Tap:
Give पतंग a soft glow, disable the other two choices and show a ghost-hand tap on पतंग.
VO: “पतंग एक चीज़ का नाम है। पतंग पर टैप कीजिए।” Wait for the child to tap; do not select automatically.

Completion / Next Button:
After a normal correct answer, enable आगे when feedback finishes. After a Hint-3 correct tap, remove the hand, show visual success and lock the answer; do not replay praise VO. Enable आगे when the feedback animation finishes.

SFX / Developer Notes:
Use a soft rope/card entrance, light error cue and success chime below VO. Maintain one wrong-attempt counter for this screen. Ignore background taps, taps during VO and repeated taps after completion. Preserve this counter across audio replay; reset on a fresh activity restart. Remove all references to “सीपी” from prompts and hints. Ensure new picture assets and word VO are mapped to the correct displayed cards.

========================================================================
Page 6 · Pick a naming word · G2
PPT slide: 10
कहाँ बदलाव करना है: Keep instruction at top; replace centre shells with three picture cards clipped to a rope; remove inner screen/panel.

Recommendation

Heading / Question Text:
“नाम वाले शब्द पर टैप कीजिए।” Keep this single instruction at the top. Use the rope-and-card visual style established earlier. Remove the shell/pearl tiles and any inner screen/monitor frame; cards hang directly in the activity area. Keep the established mascot and navigation style.

Entry Animation / On Screen:
Reveal the rope, then three equally styled clipped picture-and-word cards in this order: हँसना · खेलना · बाज़ार. Each card has a large picture and the word beneath it. Initially keep all cards neutral; no correct-answer colour, glow or size advantage.

Image Requirements:
हँसना: a child visibly laughing; खेलना: a child visibly playing; बाज़ार: a clear market scene with recognisable stalls/shops. Keep the action cards focused on the activity.
Use consistent child-friendly artwork with minimal background detail. Do not place category labels on the choices before selection.

Instruction and Card-name VO:
“नाम वाले शब्द पर टैप कीजिए।”
Then read the three card names in displayed order: “हँसना।” / “खेलना।” / “बाज़ार।” Enable answer taps only after these clips finish. Once answering begins, a card tap is an answer attempt, not a name-only tap.

Correct Answer / Placement:
बाज़ार. On a correct tap, highlight and lock this card, show a small sparkle and play a soft success chime.
Correct Response VO: “शाबाश! बाज़ार एक जगह का नाम है।”

Hint 1 — After the 1st Wrong Tap:
Lightly shake only the tapped card. Keep all choices neutral; do not show a hand.
VO: “फिर से पढ़िए। नाम वाले शब्द पर टैप कीजिए।” Allow another attempt after VO.

Hint 2 — After the 2nd Wrong Tap:
Read all three words in their displayed order, then say: “जो शब्द किसी व्यक्ति, जानवर, चीज़ या जगह का नाम बताए, उस पर टैप कीजिए।” Do not highlight the answer or show a hand. Allow another attempt after VO.

Hint 3 — After the 3rd Wrong Tap:
Give बाज़ार a soft glow, disable the other two choices and show a ghost-hand tap on बाज़ार.
VO: “बाज़ार एक जगह का नाम है। बाज़ार पर टैप कीजिए।” Wait for the child to tap; do not select automatically.

Completion / Next Button:
After a normal correct answer, enable आगे when feedback finishes. After a Hint-3 correct tap, remove the hand, show visual success and lock the answer; do not replay praise VO. Enable आगे when the feedback animation finishes.

SFX / Developer Notes:
Use a soft rope/card entrance, light error cue and success chime below VO. Maintain one wrong-attempt counter for this screen. Ignore background taps, taps during VO and repeated taps after completion. Preserve this counter across audio replay; reset on a fresh activity restart. Remove all references to “सीपी” from prompts and hints. Ensure new picture assets and word VO are mapped to the correct displayed cards.

========================================================================
Page 7 · Find naming words in a sentence · G3
PPT slide: 11
कहाँ बदलाव करना है: Remove top instruction banner; collection rope at top; sentence then scene beneath; relocate mascot to lower left.

Recommendation

Heading / On Screen:
Remove the top heading/banner and move सुफ्ती to lower left. Give the direction through VO: “वाक्य में नाम वाले शब्दों पर टैप कीजिए।” Keep the full sentence “राजू खेत में गाय चराता है।” below the rope and the matching scene underneath. Keep all word tokens individually tappable and initially neutral.

Rope Entry / Collection:
Reserve a top area for three clipped cards. Start with a faint rope guide and no collected cards. Each correct tap extends/draws the rope towards the next clip and attaches a copy of the selected word. The original word remains highlighted in its sentence. By completion, show three attached cards and the complete rope. Do not use a lower collection row or pearl shells.

VO:
“वाक्य में नाम वाले शब्दों पर टैप कीजिए।”
Then read “राजू खेत में गाय चराता है।” Enable taps after reading.

Correct Answers / Feedback:
राजू → व्यक्ति; खेत → जगह; गाय → जानवर. Accept any order. Each first correct tap highlights the word, shows its category, plays only its word name, and attaches one card with a soft success cue. Lock the found token against duplicate scoring. Do not collect में, चराता or है।

Hint 1 — 1st Wrong Tap on This Screen:
Shake the tapped word softly. No answer highlight or hand.
“फिर से पढ़िए। व्यक्ति, जानवर, चीज़ या जगह का नाम ढूँढिए।”

Hint 2 — 2nd Wrong Tap:
Play only the explanation matching the tapped word:
में: “में, यह शब्द किसी का नाम नहीं बताता।”
चराता: “चराता, यह काम बताता है, नाम नहीं।”
है।: “है, यह शब्द किसी का नाम नहीं बताता।”
Then: “नाम वाला शब्द बताता है कि कौन है, क्या है या कहाँ है।” No answer glow or hand yet.

Hint 3 — 3rd Wrong Tap:
Choose the first still-unfound answer in sentence order. Glow that token, freeze other unfinished tokens, and show a ghost-hand tap.
Play only its matching line: “राजू एक व्यक्ति का नाम है। राजू पर टैप कीजिए।” / “खेत एक जगह का नाम है। खेत पर टैप कीजिए।” / “गाय एक जानवर का नाम है। गाय पर टैप कीजिए।”
After VO, wait for the child’s tap. Attach its card, remove the hand, retain previous cards and re-enable the remaining tokens. Do not auto-answer.

Completion / Developer Notes:
Normal completion VO: “शाबाश! आपने सारे नाम वाले शब्द ढूँढ लिए।” If the final answer is placed through Hint 3, omit praise VO and use visual completion only. Enable आगे only after all three unique targets and final feedback finish.
Maintain one cumulative wrong-tap counter for this screen; successful taps do not reset it. After Hint 3, each later wrong tap guides the next unfound target. Background and duplicate-found taps do not count. Lock taps during VO/attachment and preserve the rope state across replay. Keep SFX below VO.

========================================================================
Page 8 · Select and drag only naming words · G4
PPT slide: 12
कहाँ बदलाव करना है: Delete both boxes and काम वाले शब्द destination; replace with one labelled rope and two clips; replace four bottom cards.

Recommendation

Word Changes — Suggested New Set:
Replace किताब, दौड़ना, घर, लिखना with तितली, तैरना, छाता, नाचना.
Naming words: तितली (जानवर), छाता (चीज़).
Action words: तैरना, नाचना.
Display mixed order: तैरना · तितली · नाचना · छाता. These words provide two names and two actions without repeating the earlier choices.

Heading / Layout:
Use “नाम वाले शब्दों को रस्सी की क्लिप पर लगाइए।” as the single visible instruction and instruction VO. Delete both current drop boxes and the entire काम वाले शब्द destination. Show only one collection rope labelled “नाम वाले शब्द”, with two large empty clips. Keep four picture-and-word cards below; do not preclassify them visually. Keep the mascot unobstructed at lower left.

Entry / Image and Name VO:
Show rope and clips, then reveal the cards. Read “तैरना।” / “तितली।” / “नाचना।” / “छाता।” before enabling drag.
Use a clear swimming action, a recognisable butterfly with visible wings, a visible dancing action, and a single open umbrella. Match each image, label and audio.
An optional name-only card tap plays its name and is not an answer attempt; disable drag during that VO.

Drag and Drop / Correct Mapping:
The child drags only तितली and छाता to either free clip. Enlarge the picked card slightly. Give both clips the same neutral hover treatment. On a correct drop, snap the card to the clip, show a small sparkle, play success SFX and lock the card.
VO: “शाबाश! तितली एक जानवर का नाम है।” / “शाबाश! छाता एक चीज़ का नाम है।” Play only the matching line.
Keep तैरना and नाचना in the tray. They are distractors, not items that need a destination. Complete after the two naming cards are attached; never wait for all four cards to be placed.

Hint 1 — 1st Wrong Drop for That Card:
Shake the dragged card and return it to its original tray position. No hand or answer glow.
“फिर से पढ़िए। केवल नाम वाले शब्दों को क्लिप पर लगाइए।”

Hint 2 — 2nd Wrong Drop for That Card:
Read only the dragged word, then: “सोचिए, यह किसी का नाम है या कोई काम?” Keep the rope neutral and allow another attempt after VO.

Hint 3 — 3rd Wrong Drop for That Card:
For an action distractor, explain the matching word: “तैरना काम बताता है। इसे नीचे रहने दीजिए।” / “नाचना काम बताता है। इसे नीचे रहने दीजिए।”
Then guide the first remaining noun in tray order: “तितली एक जानवर का नाम है। इसे क्लिप पर लगाइए।” / “छाता एक चीज़ का नाम है। इसे क्लिप पर लगाइए।” Glow only that noun and a free clip; show a hand drag from noun to clip. Temporarily disable other unfinished cards and accept only this guided noun at the highlighted free clip. Do not drag the action word to the rope or place anything automatically.
On child placement, remove the hand, snap/lock the card, show success animation without additional praise VO, and re-enable unfinished cards. Preserve counters for the two distractors. A further wrong drop on a distractor already at Hint 3 repeats the guidance for the remaining noun.

Counting / Completion / Developer Notes:
Use a separate wrong-drop counter per source card. Count an action card dropped on a clip as wrong. A release outside the clips, over an occupied clip, or a name-only tap returns/reads the card without an error count. A naming card dropped on either free clip is correct.
Enable आगे once both nouns are attached and feedback finishes. No extra completion VO. Replace the old two-bin all-cards-complete condition with a two-noun target condition. Remove old सीपी and काम-वाले-destination VO. Keep SFX below VO and lock drag during all audio.

========================================================================
Page 9 · Sort names by category · G5
PPT slide: 13
कहाँ बदलाव करना है: Remove top banner and three boxes; one rope with three category clips; retain bottom six cards; mascot lower left.

Recommendation

Layout / Instruction VO:
Remove the top heading/banner and the three shell/box containers. Place सुफ्ती at lower left. Show a rope across the upper activity area with three large clips labelled व्यक्ति, जगह, चीज़.
VO: “हर नाम को सही क्लिप पर लगाइए—व्यक्ति, जगह या चीज़।”
Retain the six clear picture-and-word cards in mixed order: दादी · कलम · गाँव · किसान · गिलास · नदी. Read the six names before enabling interaction.

Clip Capacity / Mapping:
व्यक्ति → दादी, किसान.
जगह → गाँव, नदी.
चीज़ → कलम, गिलास.
Retain the existing curriculum mapping of नदी to जगह. Each category clip must hold two clearly separated hanging cards. Use two attachment points beneath the same large category clip; do not replace the rope with a box or stack cards on top of each other. Accept either order within a category.

Drag and Drop:
Slightly enlarge the picked card. All three clips use the same neutral hover highlight. A correct drop snaps to the next free attachment point under the matching category, plays a soft success sound/sparkle and locks the card. Preserve any already placed card during later attempts.

Correct Response VO — Play Only the Matching Line:
“शाबाश! दादी एक व्यक्ति का नाम है।”
“शाबाश! किसान एक व्यक्ति का नाम है।”
“शाबाश! गाँव एक जगह का नाम है।”
“शाबाश! नदी एक जगह का नाम है।”
“शाबाश! कलम एक चीज़ का नाम है।”
“शाबाश! गिलास एक चीज़ का नाम है।”

Hint 1 — 1st Wrong Drop for That Card:
Shake the card softly; return it to its original position. Do not highlight the answer or show a hand.
“फिर से पढ़िए। हर नाम को सही क्लिप पर लगाइए।”

Hint 2 — 2nd Wrong Drop for That Card:
Read only that card’s word, then say “सोचिए, यह कौन है, कहाँ है या क्या है?” Do not reveal the correct clip. Allow another attempt after VO.

Hint 3 — 3rd Wrong Drop for That Card:
Glow the current card and its correct category clip. Show a hand drag towards that clip. Disable other unfinished cards and lock the wrong destinations for the current card. Wait for the child’s drag after the matching VO:
“दादी एक व्यक्ति का नाम है। इसे व्यक्ति वाली क्लिप पर लगाइए।”
“किसान एक व्यक्ति का नाम है। इसे व्यक्ति वाली क्लिप पर लगाइए।”
“गाँव एक जगह का नाम है। इसे जगह वाली क्लिप पर लगाइए।”
“नदी एक जगह का नाम है। इसे जगह वाली क्लिप पर लगाइए।”
“कलम एक चीज़ का नाम है। इसे चीज़ वाली क्लिप पर लगाइए।”
“गिलास एक चीज़ का नाम है। इसे चीज़ वाली क्लिप पर लगाइए।”
Play only the current card’s line. On guided placement, snap and lock it, remove the hand, play visual/SFX success without extra praise VO, then restore the remaining unfinished cards.

Completion / Developer Notes:
Keep आगे disabled until all six cards are placed and feedback finishes. No extra completion VO. Maintain a separate wrong-drop counter per card and preserve counters when switching cards. Count only drops onto a wrong category. Outside releases, name-only taps and occupied attachment-point releases do not count; return the card safely. A correct category drop should use its available second point automatically. Lock drag during VO. Update every reference to सीपी/box to क्लिप in audio, labels and mappings.

========================================================================
Page 10 · Naming words in a story · G6
PPT slide: 14
कहाँ बदलाव करना है: Remove top banner; top rope grows to five collected cards; add third story line; mascot lower left.

Recommendation

Story Changes — Suggested Final Text:
“सीमा के पास एक बिल्ली है।
बिल्ली रोज़ दूध पीती है।
वह लखनऊ में रहती है।”
Use वह to refer to सीमा in the illustration/reading context. Add लखनऊ as the place name. This creates five target occurrences: सीमा, बिल्ली in line 1, बिल्ली in line 2, दूध, लखनऊ. There are four distinct written nouns but five tappable target occurrences. Do not add a sixth empty clip unless a sixth noun occurrence is actually added to the story.

Layout / Entry:
Remove the visible top instruction/banner. Move सुफ्ती to lower left. Put the collection rope at the top, with capacity for five non-overlapping clipped cards. Place the three-line story below it, with matching art underneath or alongside where space permits. Keep all Hindi text comfortably readable; increase the usable text area rather than shrinking it to fit.
Begin with no collected cards. Extend the rope/attach a card after each correct tap, following Page 7's collection behaviour. Keep the original story words in place.

Instruction / Reading VO:
“कहानी में नाम वाले शब्दों पर टैप कीजिए।”
Then read the complete three-line story exactly as displayed. Enable answer taps only after reading. Use the replay control to repeat the instruction and story without clearing found words.

Correct Answers / Feedback:
सीमा → व्यक्ति; both occurrences of बिल्ली → जानवर; दूध → चीज़; लखनऊ → जगह.
Accept targets in any order. Give each occurrence its own token ID. Tapping the first बिल्ली must not auto-select the second बिल्ली. Each new correct tap highlights that occurrence, shows its category, plays its word name and attaches one card. Duplicate taps on an already found occurrence do not count or create cards.

Hint 1 — 1st Wrong Tap on This Screen:
Shake only the tapped token. No hand or answer highlight.
“फिर से पढ़िए। व्यक्ति, जानवर, चीज़ या जगह का नाम ढूँढिए।”

Hint 2 — 2nd Wrong Tap:
Explain only the tapped token, then say “नाम वाला शब्द बताता है कि कौन है, क्या है या कहाँ है।”
के / पास / एक / है / रोज़ / में: “[tapped word], यह शब्द यहाँ किसी का नाम नहीं बताता।” Use only the actual tapped word, not the bracketed placeholder.
पीती: “पीती, यह काम बताता है, नाम नहीं।”
रहती: “रहती, यह काम बताता है, नाम नहीं।”
वह: “वह, यहाँ सीमा की जगह आया है। यह नाम वाला शब्द नहीं है।”
Keep answers neutral; do not show a hand yet.

Hint 3 — 3rd Wrong Tap:
Choose the first unfound target occurrence in story order. Glow it, freeze other unfinished tokens and show a hand tap. Play only the matching line:
“सीमा एक व्यक्ति का नाम है। सीमा पर टैप कीजिए।”
“बिल्ली एक जानवर का नाम है। बिल्ली पर टैप कीजिए।” For बिल्ली, point to only the selected occurrence.
“दूध एक चीज़ का नाम है। दूध पर टैप कीजिए।”
“लखनऊ एक जगह का नाम है। लखनऊ पर टैप कीजिए।”
Wait for the child’s tap. Then collect the card, remove the hand and re-enable remaining tokens. Do not place the answer automatically or repeat praise after the guided answer.

Completion / Developer Notes:
Normal completion VO: “शाबाश! आपने कहानी के सारे नाम वाले शब्द ढूँढ लिए।” Omit praise if the final answer is completed through Hint 3. Enable आगे only after five unique occurrences and final feedback finish.
Maintain one cumulative wrong-tap counter for the screen, with later errors after Hint 3 guiding the next remaining target. Background and duplicate-found taps do not count. Update story text, token IDs, target count, rope capacity, लखनऊ word audio, full-story audio, reveals, new wrong-token explanations and art. Keep taps locked during VO/attachment. Punctuation belongs to its word token and must not create another target. Keep SFX below VO.

========================================================================
Page 11 · Complete the sentence · G7
PPT slide: 15
कहाँ बदलाव करना है: Keep heading, sentence and scene; replace repetitive option cards and their images/audio; preserve tap-to-fill logic.

Recommendation

Content Changes — Suggested Options:
Retain “आसमान में ___ चमक रहा है।” and the sun scene. Retain the correct answer सूरज. Replace the repeated action distractors दौड़ता and लिखना with चाँद and तारा. Display mixed order: तारा · सूरज · चाँद. All three are naming words, so the child must use the picture/context rather than reject two obvious action words.
The scene must clearly show a bright daytime sun and no visible moon/star, making सूरज the single intended answer. चाँद and तारा are grammatically possible completions in a different picture; their error feedback must refer to this picture, not claim that these are not nouns.

Heading / On Screen:
Keep “सही शब्द चुनकर वाक्य पूरा कीजिए।” and the existing sentence-completion layout. Keep a clear picture and the written word on every option card. Do not add a rope here; the current tap-to-fill mechanic remains.

Entry / Instruction VO:
Show the scene, blank sentence and three neutral choices. Play “चित्र देखकर सही शब्द चुनकर वाक्य पूरा कीजिए।” Read “आसमान में [pause] चमक रहा है।” with a pause at the blank, then the option words. Do not say “डालिए” or require drag when the actual input is a tap.

Correct Answer / Feedback:
Child taps सूरज. Animate a copy into the blank, show a small sparkle and lock the completed sentence. The original option can show selected state; do not create a second blank.
“शाबाश! आसमान में सूरज चमक रहा है।”

Hint 1 — 1st Wrong Tap:
Shake the tapped option softly, keep the blank empty and return it to neutral. No answer highlight or hand.
“फिर से देखिए। चित्र देखकर सही शब्द चुनकर वाक्य पूरा कीजिए।”

Hint 2 — 2nd Wrong Tap:
Preserve the existing option-preview logic. Read the sentence with each choice in displayed order, without filling or locking the actual blank:
“आसमान में तारा चमक रहा है।”
“आसमान में सूरज चमक रहा है।”
“आसमान में चाँद चमक रहा है।”
Then: “चित्र देखकर सही शब्द चुनकर वाक्य पूरा कीजिए।” Do not label all three sentences correct or praise the preview. Allow another attempt after VO.

Hint 3 — 3rd Wrong Tap:
Glow सूरज and the blank; disable the other options. No ghost hand on this sentence-completion page.
“चित्र में आसमान में सूरज चमक रहा है। सूरज पर टैप कीजिए।”
Wait for the child's tap; do not auto-fill. After guided completion, retain the filled sentence and visual success without additional praise VO.

Completion / Developer Notes:
Use one wrong-tap counter for the screen. Background taps and VO-locked taps do not count. Keep आगे disabled until the correct child tap and feedback finish. Update option images, name audio, sentence-preview audio, mappings and hint wording together. Preserve the established layout and tap-to-fill logic. Keep SFX below VO.

========================================================================
Page 12 · Complete the sentence · G8
PPT slide: 16
कहाँ बदलाव करना है: Retain heading, माँ sentence, cooking scene, all three choices and existing tap-to-fill behaviour.

Recommendation

Content / Layout:
Keep the page as it is: “माँ ___ में खाना बनाती है।” Options: सोती · रसोई · हँसना. Correct answer: रसोई. Retain the cooking scene, picture-and-word options, heading and current layout. No content or difficulty change is required on this page.

Heading / Entry VO:
“सही शब्द चुनकर वाक्य पूरा कीजिए।”
Play “चित्र देखकर सही शब्द चुनकर वाक्य पूरा कीजिए।” Read the sentence with a pause at the blank and read the option words before enabling taps. Align spoken instructions with the actual tap-to-fill input; do not introduce a drag requirement.

Correct Answer / Feedback:
On रसोई tap, animate a copy into the blank. Show a sparkle/success sound and lock the completed sentence.
“शाबाश! माँ रसोई में खाना बनाती है।”

Hint 1 — 1st Wrong Tap:
Softly shake only the selected wrong option. Keep the blank empty. No answer glow or hand.
“फिर से देखिए। चित्र देखकर सही शब्द चुनकर वाक्य पूरा कीजिए।”

Hint 2 — 2nd Wrong Tap:
Preserve the current sentence-with-each-option preview logic:
“माँ सोती में खाना बनाती है।”
“माँ रसोई में खाना बनाती है।”
“माँ हँसना में खाना बनाती है।”
These are comparison previews, not models to affirm. Keep the actual answer blank and give no success state during previews. End with “चित्र देखकर सही शब्द चुनकर वाक्य पूरा कीजिए।” Re-enable choices after VO.

Hint 3 — 3rd Wrong Tap:
Glow रसोई and the blank. Lock the other two choices. No hand animation.
“चित्र में माँ रसोई में खाना बना रही है। रसोई पर टैप कीजिए।”
Wait for the child to tap. Then fill and lock the answer; use visual/SFX success without another praise VO.

Next Button / Developer Notes:
One wrong-tap counter for this screen. Keep all answer input locked during VO and feedback; ignore background and repeated completed taps. Enable आगे after the correct tap and feedback. Preserve the existing artwork, options and hint progression. Only update inconsistent “डालिए” audio/copy to the implemented tap action. Keep SFX below VO. The next learning activity is the platform game; do not mark the whole lesson complete at this point.

========================================================================
Game · Platform collection · Three names per category
PPT slide: 18
कहाँ बदलाव करना है: HUD category and progress; floating cards; left/right/jump controls; obstacles and gaps; finish flag and end panel.

Recommendation

Placement / Goal:
After lesson Page 12, show the “अब आपकी बारी!” transition (PPT slide 17), then launch the supplied Game.html activity (PPT slide 18). After all game stages finish, proceed to the existing celebration Page 13 (PPT slide 19). Keep the established platform movement, camera, coins, flag and treasure idea.

Category Sequence / New Targets — Suggested Final Card Sets:
Keep four stages: व्यक्ति → जानवर → चीज़ → जगह. Increase from two correct cards to three correct cards per stage; total target count becomes 12. Use three distractors per stage, six cards total, with mixed spacing/order.
Stage 1 व्यक्ति — दादी ✓, गेंद ×, किसान ✓, स्कूल ×, मीना ✓, कुत्ता ×.
Stage 2 जानवर — कलम ×, कुत्ता ✓, गाय ✓, मीना ×, गेंद ×, तोता ✓.
Stage 3 चीज़ — गाँव ×, गेंद ✓, छाता ✓, कुत्ता ×, कलम ✓, मीना ×.
Stage 4 जगह — स्कूल ✓, बिल्ली ×, गाँव ✓, गेंद ×, मीना ×, लखनऊ ✓.
Every distractor is a noun from another category. The child must select names belonging to the CURRENT category. Do not treat every noun as correct in every stage. Provide a clear image and written word for all cards, including new assets for तोता, छाता, बिल्ली and लखनऊ.

Control Tutorial / Entry:
Show the current category and “0/3” before the child reaches the cards. Retain the introductory movement tutorial in Stage 1 only. Teach right movement, then jumping over a low log/gap, then collecting one person card. Keep left/right buttons at lower left and jump at lower right; retain keyboard equivalents. Clear held keys on pause, loss of focus, respawn and stage changes.
Suggested tutorial VO:
“दाएँ जाने के लिए दायाँ तीर दबाइए। बाएँ जाने के लिए बायाँ तीर दबाइए।”
“बाधा पार करने के लिए कूदने वाला बटन दबाइए।”
“अब व्यक्ति के नाम वाले तीन कार्ड इकट्ठे कीजिए।”
For the first example, point to दादी and play “दादी एक व्यक्ति का नाम है। कूदकर दादी वाला कार्ड लीजिए।” This guided first card counts as one of the three, leaving two for the child. Record it as guided, not an independent first-try answer.

Stage Instruction VO:
“व्यक्ति के नाम वाले तीन कार्ड इकट्ठे कीजिए।”
“जानवरों के नाम वाले तीन कार्ड इकट्ठे कीजिए।”
“चीज़ों के नाम वाले तीन कार्ड इकट्ठे कीजिए।”
“जगहों के नाम वाले तीन कार्ड इकट्ठे कीजिए।”
Play only the current stage instruction. Keep its category visible throughout.

Collection Logic:
Collect a card through the existing jump/contact gesture. Correct category contact collects and locks that unique card, increments stage progress once, and adds it to the collected-card record. Play only “[word]—[category] का नाम।” with a light success sound. Resolve jump physics to a safe landing before instructional VO pause; while that VO plays, pause gameplay/input so another collision cannot cancel it or score accidentally. Coins remain optional and use a separate counter; they cannot fulfil name targets or unlock the flag.
Wrong-category contact: soft error cue, brief card shake, no target increment and no card removal. Explain “यह व्यक्ति का नाम नहीं है।” / “यह जानवर का नाम नहीं है।” / “यह चीज़ का नाम नहीं है।” / “यह जगह का नाम नहीं है।” as applicable. Say this about category membership, not whether the word is a noun. Count one error per distinct jump/contact entry; do not count continuous overlap again after a timer. Require contact exit before rearming the same card.

Hurdles / Difficulty — Suggested Progression:
Stage 1: one low log and one narrow gap, with safe flat ground around each learning card. Teach each movement before combining it with collection.
Stage 2: two low logs and one narrow gap, separated by safe landing areas; vary card heights within comfortable jump reach.
Stage 3: two logs and two short gaps, with one short raised platform and clear landing space. Mix target/distractor order more closely.
Stage 4: combine the familiar logs, two gaps and platforms into a slightly longer route. Require backtracking for missed cards, but avoid blind jumps or mandatory precision timing.
Keep all required jumps within the actual movement arc on touch and keyboard. Never place a required card above an unrecoverable pit or hide a target behind an impassable obstacle. Increase route decisions and category discrimination before increasing speed. Coins may suggest a safe route without pointing only to correct answers.

Fall / Retry / Movement Support:
On a fall, return to the latest safe checkpoint with a brief recovery cue: “फिर से कोशिश कीजिए।” Preserve already collected naming cards and coins; do not count a fall as a language error. Repeated falls at the same hurdle may pulse the jump control or replay a movement cue; this must not reveal category answers. Pause and replay controls must stop gameplay safely. Do not impose a game-over timer or erase learning progress because of one missed jump.

Independent Practice Feedback:
After the control tutorial, let the child choose category cards independently. Do not apply the guided slides' three-error answer-reveal hand to this game by default. Wrong-category feedback can repeat the category goal, with no automatic collection. Log tutorial-assisted and independent collections separately. Keep movement assistance separate from language-answer hints.

Stage Completion / Backtracking:
The flag opens only after all three correct cards in the current stage have been collected. If reached early, keep the child on the current route, allow moving left/back, and say “अभी कुछ सही कार्ड बाकी हैं। वापस जाकर उन्हें ढूँढिए।” Do not reset previously collected cards.
After 3/3, reaching the flag plays the stage-success animation and “पड़ाव पूरा हुआ!” Show the next category, reset only its stage counter, retain total progress and coins, and start the next stage after audio finishes.

HUD / Final Completion:
Show stage 1/4…4/4, current category, per-stage cards 0/3…3/3, total cards 0/12…12/12 and separate coins. Replace the old eight circles with a readable 12-card total or a compact current-stage display plus total. Travel distance can remain a separate route bar; reaching 100% travel is not lesson completion.
After Stage 4 reaches 3/3 and the final flag, open the treasure and show “12/12 कार्ड · 4/4 पड़ाव”. Play “शाबाश! आपने सभी तरह के नाम वाले शब्द पहचान लिए।” Then enable a continuation to Page 13. Keep replay/restart distinct: a full replay resets all stages, counts, tutorial state, keys and cards; a local fall retry does not.

Source Review / Required Developer Changes:
The supplied Game.html defines two correct entries in each stages[] set and uses length:8 plus a static “8 / 8 मोती · 3 / 4 पड़ाव” end label. Replace these with data-derived three-per-stage/12-total counts and the actual completed stage count.
Its Stage-1 tutorial is hardcoded to मीना and a fixed x limit (805); update the example, target lookup and tutorial gating to match the new first card दादी without trapping the player.
init() currently resets the same one-log/one-gap course every stage, and render() draws only pits[0]. Build stage-specific hurdle arrays and render/collide with every pit/platform. Update finishX and camera limits for six cards and the longer routes.
The category currently appears only after x>675. Show it at stage entry. #hint and #stageToast are hidden by CSS; use a deliberate readable feedback area instead of relying on invisible status text. The current speech function cancels previous speech; sequence/queue required clips and drive transitions from audio completion, not just a fixed 2300 ms timer. Avoid repeated frame-triggered instructions at the flag.
Use one consistent mascot appearance and recorded Hindi VO where available. Keep coin, language-success, landing and error SFX distinct and below VO. Add an explicit lesson continuation event/button; the current end panel offers only reload. This section is a source-based development recommendation, not a claim that the revised game has been implemented or play-tested.

========================================================================
Page 13 · Final celebration · CEL
PPT slide: 19
कहाँ बदलाव करना है: Retain full-page mascot celebration and completion control; place this after the platform game.

Recommendation

Flow / Layout:
Retain the existing celebration artwork, mascot animation, light confetti and final action control. Show this page after all four game categories are completed, not immediately after Page 12. No new lesson heading, definition or extra exercise is needed here.

VO:
“बहुत बढ़िया, दोस्त! आपने नाम वाले शब्द पहचानना सीख लिया!”
Play the celebration VO once. Use a short success flourish below the narration volume. Do not overlap it with the game's final completion line; finish the game feedback first, then enter this page.

Completion / Next Button:
Keep the final action disabled until the celebration VO/animation finishes. Retain the product's established next destination for “आगे बढ़ें”; if this is the end of the module, wire it to the existing lesson-complete route. Fire lesson_completed once after the required lesson and game progress is complete. Replay audio must not fire completion again.

Developer Notes:
This page has no correct-answer choices, wrong attempts or hints. Preserve progress if the audio is replayed. Cancel celebration callbacks on exit and prevent duplicate navigation from repeated taps. Keep the learner-facing UI consistent with the rope/card lesson, without adding a new score requirement.

========================================================================
Review cover and phase transitions
PPT slide: 1, 2, 4, 8, 17
कहाँ बदलाव करना है: Review-deck cover/overview and the three phase gate screenshots; these are not extra numbered lesson pages.

Recommendation

Review Cover / Overview — PPT Slides 1 and 2:
These are reviewer-facing slides, not lesson activities. Update the cover/overview description to the rope-and-clipped-card theme and the final flow. Remove the outdated statement that the independent round is absent: Game.html is supplied and its screenshot is on PPT slide 18. Keep the subject name “नाम वाले शब्द”. Replace old default pearl/shell language in implementation instructions where the visual is now a rope/card.

Tutorial Gate — PPT Slide 4:
Retain the “चलिए, शुरू करें!” transition between the landing and Page 2. Keep it brief, with matching VO and accessible start/replay controls. It has no scored interaction and does not count as lesson Page 2.

Guided Gate — PPT Slide 8:
The current gate appears after Page 4, but Page 4 is now the first guided interaction. Recommended flow: move this same “चलिए, साथ में करें!” gate before Page 4, between Pages 3 and 4, and remove the duplicate pause after Page 4. Match the spoken phase line to the visible title. Update phase distribution from three tutorial activities/eight guided activities to two tutorial activities/nine guided activities; landing and gates are separate.

Independent Gate — PPT Slide 17:
Keep “अब आपकी बारी!” immediately after Page 12 and before the game. VO: “अब आपकी बारी! खेल में सही नाम वाले कार्ड इकट्ठे कीजिए।” Proceed to Game.html. The game teaches movement briefly, then provides independent category selection. Celebration follows its completion.

Navigation / Developer Notes:
Preserve existing page identities T1, T2, T3, G1–G8 for traceability even if T3's phase changes to guided. Use stable page IDs rather than relying only on displayed PPT indices, since moving a gate changes later slide numbers. The mapping in this document refers to the supplied PPT before any reordering. No answer-attempt counters are needed on transition screens. Cancel gate timers/audio on navigation and never allow a prior gate to unlock आगे on an activity.
```

---

## 2a · Reviewed deck, slide 3 — landing brief

```text
VO
“नमस्ते दोस्त! मैं हूँ स्विफ्टी। आज हम नाम वाले शब्द पहचानेंगे।”Developer ko ye prompt dein:
Redesign our Hindi lesson introduction screen using the attached selected design as the visual reference. Adapt it to our existing app’s UI/UX, screen container, spacing, controls, and responsive behaviour.
Title and text
Display the main title exactly: “नाम वाले शब्द”.
Remove the subtitle and mascot speech bubble.
Retain the four card labels: मीना, कुत्ता, गेंद, स्कूल.
Use a distinctive, playful title treatment: bold, readable Devanagari lettering in deep blue, a subtle layered shadow, and small star or pencil accents around it. Keep every word easy to read.
Render the title and labels as real text.
Layout and visual style
Keep the reference’s soft sky-blue background, rounded main panel, golden curved rope, pastel picture cards, and friendly bird mascot.
Refine the composition with balanced spacing, consistent illustration styles, soft shadows, and fewer decorative elements.
Each card should contain a large illustration above its Hindi label: Meena waving, a friendly puppy, a colourful ball, and a school building.
Keep the rope and clips visually connected to the cards.
Sequential card entrance
Show the title and rope first.
Introduce the cards one by one in this order: मीना → कुत्ता → गेंद → स्कूल.
Each card enters from the left, moves smoothly towards the right, and settles into its assigned position on the rope.
Design the motion paths so arriving cards do not pass over or hide cards already placed. The final left-to-right order must remain मीना, कुत्ता, गेंद, स्कूल.
Suggested timing: approximately 500–650 ms per entrance, with staggered starts. Complete the full introduction within about 3 seconds.
As each card settles, add one gentle hanging swing of approximately 2–3 degrees, then let it rest.
Play the entrance once when the screen opens.
Play button and audio
Replace the large text button with a prominent yellow-orange rounded play button containing a clear ▶ icon at the bottom centre.
Connect it to the existing lesson-start action and give it an accessible label: “पाठ शुरू करें”.
Keep the button available immediately so children can start without waiting for the animation.
Keep the existing audio control separate from the mascot, with a clear on/off state. Preserve the current audio behaviour.
Character animation
Add occasional subtle movement: the mascot blinks or waves, Meena waves, or the puppy wags its tail.
Animate one character at a time with pauses between movements.
Prefer lightweight transparent animated assets where appropriate. Use the app’s animation system for card movement and rope swing so timing and responsiveness remain controllable.
Responsive behaviour and accessibility
Build the screen from separate background, illustration, text, card, and control elements so it fits our existing UI.
Scale and reflow the layout for supported screen sizes without cropping Hindi text or overlapping controls. On narrow screens, use two rows of cards with a rope for each row.
Respect reduced-motion preferences by showing cards directly in their final positions.
Keep touch targets comfortable, text contrast clear, and Hindi characters fully visible.
Expected result: A polished, playful introduction screen with one clear title, four illustrated naming cards that arrive sequentially along the rope, a friendly mascot, and an immediately usable play button.
```

## 2b · Reviewed deck, slide 18 — game development brief

```text
Game Development Brief —1. Role and objective
Act as a senior 2D game developer, UI/UX designer and educational game designer with over 10 years of experience in developing high-quality, child-centric educational games.
Review the attached HTML prototype (V7) and learning module PPT. Transform the existing prototype into a visually polished, engaging and production-ready 2D side-scrolling platformer inspired by the gameplay experience of Super Mario.
Do not replicate Mario's copyrighted characters or visual assets. Create an original game world featuring our mascot, Swiftee.
Do not change the existing core gameplay logic or pedagogical progression. Improve the execution, visual quality, responsiveness, animations, game physics and overall user experience.
2. Game specifications
Game title: स्विफ्टी और भाषा के मोती
Grade: 3
Subject: Hindi
Topic: नाम वाले शब्द (संज्ञा)
Target audience: Indian government-school students
Platform: Classroom smart panels, tablets and desktops
Aspect ratio: 16:9
Language: Hindi
Game type: 2D side-scrolling platformer
Estimated gameplay duration: 5–7 minutes
Maximum package size: 10 MB
Offline-compatible HTML5 game
3. Core design philosophy
The game must feel like a real adventure game in which learning happens naturally.
The student should not feel that they are answering worksheet questions inside a decorative game environment.
Follow this experience:
Explore → Run → Jump → Discover → Identify → Collect → Celebrate → Continue
Prioritise:
One clear learning objective at a time.
Minimal visual distractions.
Large and readable learning elements.
Smooth, responsive character movement.
Meaningful rewards.
Consistent visual language.
Learning through gameplay rather than lengthy explanations.
Every element on the screen must serve a gameplay, learning or navigation purpose. Remove any element that does not contribute to these objectives.
4. Opening experience
Do not begin with an academic introduction, definition of संज्ञा or a collection of learning cards.
Create an attractive opening screen showing:
Swiftee standing on a grassy platform.
A beautiful outdoor adventure environment.
A distant treasure chest or magical destination.
Game title.
One prominent play button at the bottom centre.
On tapping Play, transition seamlessly into the actual gameplay environment.
Avoid unnecessary loading screens, lengthy introductions, multiple pop-ups or story panels.
Opening VO:
“नमस्ते दोस्त! मेरे साथ आइए और भाषा के जादुई मोती ढूँढिए!”
The VO should play without displaying its transcript on the screen.
5. Interactive gameplay tutorial
The tutorial must happen within the actual game environment. Do not create separate instructional slides.
Tutorial 1 — Moving forward
Swiftee stands on the left side of a safe platform.
The right-arrow control gently glows.
A subtle animated hand indicates the control.
Place a few golden coins ahead to encourage movement.
Wait for the student to move before continuing.
VO:
“आगे बढ़ने के लिए दाएँ तीर को दबाकर रखिए।”
Tutorial 2 — Jumping
Introduce one small wooden log.
Stop camera progression naturally near the obstacle.
Highlight the jump button.
Let the student jump over the obstacle.
VO:
“लकड़ी के ऊपर से कूदने के लिए ऊपर वाले तीर को दबाइए।”
If the student struggles, show a short animated hand hint.
Tutorial 3 — Collecting a naming word
Introduce the first illustrated word block containing मीना.
Position it at an easily reachable jumping height.
Let the student jump and touch the word block.
The block releases a magical pearl.
The pearl travels smoothly towards the collection indicator.
VO:
“मीना एक व्यक्ति का नाम है। कूदकर मीना वाला मोती लीजिए।”
Once the student successfully collects the word, remove all tutorial hints.
Do not repeat the complete tutorial in subsequent levels.
6. Core gameplay mechanics
Preserve the existing jump-and-choose gameplay.
Swiftee must be able to:
Move left and right.
Run smoothly.
Jump over obstacles.
Collect golden coins.
Jump towards illustrated word blocks.
Collect correct naming words.
Receive corrective feedback for incorrect selections.
Reach a flagpole after completing each level.
Unlock the final treasure after completing all levels.
The child must remain in control of the character.
Do not convert the word-selection mechanic into conventional MCQ screens or separate tap-based question panels.
Character movement
Implement:
Smooth acceleration and deceleration.
Idle animation.
Running animation.
Jump animation.
Landing animation.
Correct-answer celebration.
Gentle incorrect-answer reaction.
Character direction changes.
Jumping should feel responsive and forgiving for young children.
Use techniques such as jump-input buffering and a small coyote-time allowance to reduce frustration.
Avoid difficult precision jumps, sudden speed changes or complicated combinations of controls.
7. Level structure
There must be four independent levels. Do not merge learning categories within a level.
Each level should have its own environment variation while maintaining the same visual style, gameplay mechanics and UI.
Level 1 — व्यक्ति
Environment: Indian village pathway.
Correct words:
मीना
किसान
Distractors:
कुत्ता
गेंद
Instruction VO:
“व्यक्ति के नाम वाले शब्द इकट्ठा कीजिए।”
Introduce only the category व्यक्ति as the learning objective.
Level 2 — जानवर
Environment: Green garden and countryside.
Correct words:
कुत्ता
गाय
Distractors:
कलम
स्कूल
Instruction VO:
“जानवरों के नाम वाले शब्द इकट्ठा कीजिए।”
Level 3 — चीज़
Environment: Village playground.
Correct words:
गेंद
कलम
Distractors:
किसान
गाय
Instruction VO:
“चीज़ों के नाम वाले शब्द इकट्ठा कीजिए।”
Level 4 — जगह
Environment: Riverside village pathway.
Correct words:
स्कूल
नदी
Distractors:
मीना
कुत्ता
Instruction VO:
“जगहों के नाम वाले शब्द इकट्ठा कीजिए।”
Keep the distractors pedagogically meaningful. They must be familiar naming words belonging to other categories.
Never highlight the correct answer through colour, size, position or animation before the student attempts the question.
8. Level design and pacing
Design each level as a continuous side-scrolling journey.
Suggested sequence:
Safe starting area.
Short exploration section.
Golden coin trail.
One simple obstacle.
First word-selection challenge.
Short exploration section.
Another manageable obstacle.
Second word-selection challenge.
Flagpole destination.
Do not place multiple obstacles and learning challenges together.
Maintain sufficient distance between gameplay elements so that the child has time to observe, read and respond.
When the student approaches a learning challenge, allow them to stop and think without time pressure.
Do not force the player to make an academic decision while crossing an obstacle.
Allowed hurdles
Small wooden logs.
Shallow water gaps.
Low stone platforms.
Small raised grassy platforms.
Use a maximum of two or three simple hurdles per level.
Avoid:
Enemies.
Moving traps.
Sharp spikes.
Dangerous-looking objects.
Complicated moving platforms.
Countdown timers.
Permanent life loss.
Excessive obstacle density.
If Swiftee falls into a gap, return the character to the nearest safe checkpoint without losing collected pearls.
9. Word block design
Word blocks are the main learning elements and must receive the highest visual priority.
Each block should contain:
One clear, high-quality illustration.
One large Hindi word.
A clean, rounded frame.
A subtle shadow.
Sufficient internal spacing.
Position illustrations above their corresponding words.
Ensure that:
Hindi matras are fully visible.
Words are not cropped.
Illustrations do not overlap the labels.
All answer blocks are equally prominent.
All blocks are comfortably reachable.
The jump collision area is forgiving.
Use a subtle floating animation to communicate interactivity, but do not move the blocks so much that reading becomes difficult.
Use illustrations from the supplied learning module wherever suitable. Extract individual illustrations cleanly rather than using complete slide screenshots as gameplay assets.
Do not use emojis as substitutes for educational illustrations.
10. Correct-answer experience
When Swiftee touches a correct word block:
The block reacts with a gentle bounce.
A soft golden or purple glow appears.
The word remains visible briefly.
A magical pearl emerges.
The pearl flies towards the collection indicator.
A short rewarding sound plays.
A concise Hindi feedback VO plays.
Examples:
“शाबाश! मीना एक व्यक्ति का नाम है।”
“गाय एक जानवर का नाम है।”
“गेंद एक चीज़ का नाम है।”
“स्कूल एक जगह का नाम है।”
Prevent duplicate rewards from the same word block.
Keep the entire feedback experience smooth and brief.
Do not open a separate success screen after every correct answer.
11. Incorrect-answer experience
When the student selects an incorrect word:
Apply a gentle shake animation to the selected block.
Play a soft corrective sound.
Keep the correct options available.
Provide a short explanatory VO.
Allow the student to try again.
Example:
“कुत्ता एक जानवर का नाम है। किसी व्यक्ति का नाम ढूँढिए।”
Hint progression:
First incorrect attempt: gentle visual feedback.
Second incorrect attempt: short conceptual VO explaining the category.
Third incorrect attempt: highlight the correct block and provide a subtle hand hint.
Do not deduct coins, pearls or lives for academic mistakes.
Do not display large red crosses, failure screens or lengthy explanations.
12. Visual art direction
Create a professional-quality, original 2D adventure world.
The visual style should combine:
Beautiful hand-crafted cartoon environments.
Soft, natural lighting.
Rounded and friendly shapes.
Vibrant but controlled colours.
Clean silhouettes.
Consistent illustration quality.
Subtle depth through layered backgrounds.
The environment must look like a coherent game world rather than a collection of unrelated SVG shapes.
Background layers
Use lightweight parallax scrolling with three main layers:
Far background: sky and distant hills.
Middle background: trees, fields and village houses.
Foreground: playable terrain and essential interactive objects.
Background colours should be slightly softer than gameplay elements.
Maintain strong visual separation between decorative scenery and interactive objects.
Indian context
Use familiar surroundings such as:
Modest village houses.
Local trees.
Grassy pathways.
Agricultural fields.
Government-school buildings.
Small gardens.
Rivers and countryside.
Avoid luxurious houses, futuristic environments, excessive fantasy architecture and irrelevant decorative objects.
13. Swiftee character design
Use the existing official Swiftee mascot as the primary character.
Do not unnecessarily redesign the mascot.
Maintain the original:
Facial features.
Body proportions.
Colour palette.
Clothing and accessories.
Friendly personality.
Create a consistent animation sprite sheet for:
Idle.
Running.
Jumping.
Landing.
Collecting a pearl.
Celebrating.
The character should always remain fully visible.
Ensure that the mascot is large enough to be clearly recognised from the back of a classroom.
Avoid excessive squash-and-stretch effects that distort the mascot's identity.
14. UI/UX design
The gameplay environment should occupy approximately 80–85% of the screen.
Do not fill the screen with cards, borders, floating panels or decorative interfaces.
Top-left
Small level indicator.
Current category label: व्यक्ति, जानवर, चीज़ or जगह.
Top-centre
Compact magical pearl collection indicator.
Show empty pearl slots and collected pearls.
Animate the pearl entering its slot.
Top-right
Audio control.
Pause button.
Avoid displaying unnecessary scores, multiple progress bars, health indicators, large logos or redundant counters.
Bottom-left
Two large controls:
Left arrow.
Right arrow.
Bottom-right
One prominent jump control.
The jump button should be slightly larger than the movement buttons.
Use:
Rounded controls.
Clear directional icons.
Subtle shadows.
Visible pressed states.
Sufficient spacing.
Comfortable touch targets.
Keep the controls away from important word blocks and character movement areas.
Support simultaneous movement and jumping on touchscreens.
15. Text and typography
The game must contain minimal on-screen text.
Retain only essential text:
Game title on the opening screen.
Current naming-word category.
Hindi words on learning blocks.
Level number.
Essential navigation labels where icons alone are insufficient.
Remove all VO transcripts, instruction sentences, feedback sentences and unnecessary mascot speech bubbles from the gameplay screen.
Instructions and explanations must be delivered through Hindi VO.
Use a highly readable Devanagari font with appropriate font weight, line height and character spacing.
Maintain readability on large classroom displays.
Do not use decorative fonts for educational words.
16. Audio experience
Use clear, natural Hindi voice-overs with a friendly conversational delivery.
Address the student respectfully using “आप”.
Audio requirements:
Short and essential instructions.
No overlapping voice-overs.
Replay button for the current instruction.
Distinct coin collection sound.
Magical pearl collection sound.
Gentle jump and landing sounds.
Soft incorrect-answer sound.
Flagpole completion sound.
Final celebration music.
Background music, if used, must remain subtle and decrease in volume during VO playback.
For production, use pre-recorded Hindi audio files instead of relying on browser-generated speech.
Do not display VO text on the screen.
17. Flagpole — end of each level
Every level must end with a recognisable destination inspired by the classic platformer flagpole mechanic.
Create an original magical flagpole with Swiftee-themed artwork.
Behaviour:
The flagpole remains locked until all required pearls are collected.
Once all pearls are collected, the flagpole begins glowing gently.
Swiftee approaches and touches or jumps towards the flagpole.
The flag slides down smoothly.
Swiftee performs a short celebration animation.
A brief particle celebration appears.
The next level unlocks.
VO:
“बहुत बढ़िया! आपने सभी सही नाम ढूँढ लिए।”
Do not show a detailed scorecard or unnecessary reward screen between levels.
Transition directly to the next environment with a short, smooth animation.
If the student reaches the flagpole before collecting all required words, provide a short audio reminder and allow them to return to the missing word.
18. Final treasure experience
After the fourth level, Swiftee reaches the final treasure chest.
The eight collected pearls travel towards the chest and activate its magical lock.
The chest opens with:
Golden light.
Gentle particle effects.
A completed magical necklace.
Swiftee's celebration animation.
Present a brief learning recap using four illustrations representing:
व्यक्ति
जानवर
चीज़
जगह
Final VO:
“शाबाश! आपने व्यक्ति, जानवर, चीज़ और जगह के नाम पहचान लिए। इन्हें नाम वाले शब्द या संज्ञा कहते हैं।”
Keep the celebration visually rewarding but concise.
Provide one clear replay button at the bottom centre.
19. Camera and animation quality
Implement smooth side-scrolling camera movement.
The camera should:
Follow Swiftee naturally.
Provide sufficient visibility of upcoming obstacles.
Avoid sudden horizontal movement.
Keep the character visible during jumps.
Avoid excessive vertical camera motion.
Allow the student to revisit missed words.
Use easing and interpolation for smooth transitions.
Keep animations purposeful.
Do not apply continuous bouncing, flashing or rotating animations to multiple elements simultaneously.
20. Technical and performance requirements
Use HTML5, CSS and JavaScript or a lightweight 2D game framework.
Target smooth 60 FPS gameplay on supported devices.
Use delta-time-based movement.
Maintain a consistent 16:9 gameplay viewport.
Prevent horizontal and vertical webpage scrolling.
Support different screen resolutions without stretching assets.
Use letterboxing when necessary.
Support keyboard and multi-touch controls.
Prevent accidental page scrolling during gameplay.
Handle pointer release and window-focus loss correctly.
Use optimised WebP, PNG or SVG assets where appropriate.
Use lightweight sprite sheets for character animations.
Preload essential assets.
Avoid unnecessary external libraries.
Do not depend on internet connectivity during gameplay.
Keep the complete production package under 10 MB.
Avoid console errors, broken assets and memory leaks.
21. Remove unnecessary elements
Strictly avoid the following:
Excessive text.
VO transcripts.
Multiple instruction banners.
Repeated academic introduction screens.
Large score panels.
Unnecessary HUD components.
Excessive background decoration.
Overlapping elements.
Generic emoji assets.
Unnecessary borders around the gameplay area.
Excessive gradients and shadows.
Unrelated collectibles.
Multiple competing animations.
Complicated obstacle mechanics.
Frequent interruption of gameplay.
Unnecessary buttons.
Screen clutter.
Do not introduce additional features simply to make the game appear more advanced.
Polish the existing mechanics instead.
22. Quality assurance and acceptance criteria
Before delivery, verify:
The student enters actual gameplay immediately after pressing Play.
The interactive tutorial works without written instruction paragraphs.
All four categories are presented independently.
Correct and incorrect words are accurately classified.
All word blocks are reachable.
No essential word or image is cropped.
The child can move backwards to collect missed words.
The child can move and jump simultaneously.
Incorrect selections do not cause academic penalties.
Falling into a gap does not remove collected pearls.
The flagpole cannot complete the level prematurely.
All four levels can be completed successfully.
The final treasure chest opens only after collecting all eight pearls.
Hindi VO does not overlap.
No VO transcript appears during gameplay.
Pause and resume work correctly.
Keyboard and touch controls function correctly.
Gameplay is smooth on low-end supported devices.
The interface remains readable on a classroom smart panel.
The game works offline.
The final package remains within the size limit.
23. Final deliverables
Deliver:
A complete, fully playable HTML5 game.
Organised source code.
Optimised visual assets.
Character animation sprite sheets.
Hindi VO and sound assets.
A separate configurable level-data file.
A short QA report containing tested devices, gameplay issues and resolved bugs.
Do not deliver only a static mock-up, storyboard or visual concept.
Implement the complete functional game and test the gameplay from the opening screen through the final treasure celebration.
Final instruction
Review the existing prototype before making changes. Preserve its successful core gameplay.
Do not consider adding more elements as an improvement.
The final output should demonstrate professional game development quality through excellent visual composition, smooth controls, meaningful interactions, clear pedagogy, high-quality assets and minimal cognitive load.
The experience should be simple enough for a Grade 3 child to understand independently, yet polished enough to feel like a professionally developed adventure game.
Less clutter. Better assets. Better gameplay. Better learning.
```
