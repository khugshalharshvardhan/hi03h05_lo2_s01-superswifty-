# Art brief — HI03H05_L02_S01 · नाम वाले शब्द (संज्ञा)

**35 images in use:** 24 cut-outs and 11 illustrated pictures, all generated and checked on a contact sheet. The four game-only images are obj_gaay, obj_tota, obj_billi and scn_lucknow.

**Prompts**
- `_art/_art_manifest.json`: cut-outs, made with `gen_objects.py` (magenta key).
- `_art/_scene_spec.json`: pictures with a background, made with `gen_art.py --no-key`.

**Unused images.** `obj_kitab` and `obj_ghar` are no longer used and are in `_quarantine/unused_images/`.

| Key | Word | Used on |
|---|---|---|
| obj_meena · obj_kutta · obj_gend · obj_school | मीना · कुत्ता · गेंद · स्कूल | landing + Page 2 |
| scn_meena_school | मीना स्कूल में किताब पढ़ती है | Page 3 |
| scn_bandar_baag | बंदर बाग़ में केला खाता है | Page 4 |
| obj_daudna · **obj_patang** · obj_likhna | दौड़ना · पतंग · लिखना | Page 5 |
| obj_hansna · **obj_khelna** · **scn_bazaar** | हँसना · खेलना · बाज़ार | Page 6 |
| scn_raju_khet | राजू खेत में गाय चराता है | Page 7 |
| **obj_tairna · obj_titli · obj_nachna · obj_chhata** | तैरना · तितली · नाचना · छाता | Page 8 |
| obj_dadi · obj_kalam · scn_gaon · obj_kisan · obj_gilas · scn_nadi | दादी · कलम · गाँव · किसान · गिलास · नदी | Page 9 |
| scn_seema_billi | सीमा, बिल्ली, दूध | Page 10 (no Lucknow detail; unchanged) |
| scn_suraj · **obj_tara** · obj_suraj · **obj_chand** | आसमान · तारा · सूरज · चाँद | Page 11 (the scene shows only the sun) |
| scn_maa_rasoi · obj_soti · scn_rasoi · obj_hansna | माँ · सोती · रसोई · हँसना | Page 12 |

**Bold** = new in the 2026-11-30 revision.

## The platform game

The game's cards use `assets/Images`: the lesson's pictures plus obj_gaay (cow), obj_tota (parrot), obj_billi (cat) and scn_lucknow (Lucknow gateway). Prompts are in `_game_assets/_prompts.json`; obj_gaay is the same cow style as the other cut-outs.

## Rules kept

- No text in any picture.
- Nothing pink (the magenta key).
- Every cut-out is one connected shape.
- Action cards show the action, not a portrait.
- Two cards a child must tell apart do not look alike.
- A scene shows the same object as its option card.
