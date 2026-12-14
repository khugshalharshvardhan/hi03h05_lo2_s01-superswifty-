
  /* ================================================================================================
     «नाम वाले शब्द» — THE ROPE LOOK (SME review of 2026-11-30, HI03H05_L02_S01)
     Pearls, shells and the माला are gone. Every collection is now a ROPE with CLIPS and picture-and-
     word CARDS hanging from them. Inserted by patch_moti.py inside the train-module IIFE, so it uses
     the same helpers (say, sayAll, clip, makeHints, revealHand, sayLocked, lockInput, sequence…).

       rope kit        buildRope · ropeCard · hang · flyCopy
       no_heading      slide.data.no_heading hides the top heading and puts Swiftee lower left
       NAAM_MEET       cards slide along the rope into focus, word then category revealed on cue
       WORD_HUNT       rope at the top, sentence below, picture under it; auto (tutorial demo),
                       steps (guided ghost-tap, T3) or free hunt with the 3-rung ladder
       ROPE_TAP        three picture cards on the rope, tap the naming word (G1, G2)
       ROPE_SORT       drag picture cards onto clips: G4 one labelled rope, nouns only (distractors
                       stay in the tray); G5 three category clips, two cards each
       renderRopeLanding   title + rope + four cards entering one by one + a round ▶ play button

     CAPTURE RULE (engine fact 1 in this file's header): every screen is authored SETTLED — the
     final state is the default, and the live chain hides/moves things with classes containing
     "seq-hidden", which the review capture strips. Test screens never pre-paint an answer.
     ================================================================================================ */

  const _sc = ()=> parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--scale")) || 1;
  const _glyphs = (el)=>{ if(typeof centerAllGlyphs === "function") try { centerAllGlyphs(el); } catch(e){} };
  function shakeEl(el, cls){ if(!el) return; cls = cls || "rp-shake";
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    setTimeout(()=> el.classList.remove(cls), 520); }

  /* ---------------------------------------------------------------- no heading (T1–T3, G3, G5, G6) */
  function noHeadSync(i){
    const s = CARD.slides[i], st = document.getElementById("stage");
    if(st) st.classList.toggle("no-head", !!(s && s.data && s.data.no_heading));
  }
  /* the platform game overlay belongs to ONE slide; any mount removes it */
  function gameTeardown(){
    document.querySelectorAll(".pg-box").forEach(b => b.remove());
    const st = document.getElementById("stage"); if(st) st.classList.remove("game-on");
    if(window.__pgMsg){ window.removeEventListener("message", window.__pgMsg); window.__pgMsg = null; }
    /* [v4 ref-UI] the lesson's music bed comes back after the game (it steps aside while it runs) */
    try{ if(typeof BG_MUSIC !== "undefined") BG_MUSIC.resume(); }catch(e){}
  }
  (function wrapMount(){
    try {
      if(typeof mountSlide !== "function" || mountSlide.__rope) return;
      const orig = mountSlide;
      const w = function(i){
        gameTeardown();
        noHeadSync(i);
        document.body.classList.toggle("guided-page", CARD.slides[i]?.phase === "guided");
        return orig.apply(this, arguments);
      };
      w.__rope = true;
      mountSlide = w;              // the engine's own calls resolve the global binding -> this wrapper
    } catch(e){}
  })();

  /* ---------------------------------------------------------------- rope kit */
  /* A quadratic rope across the box: y(t) = top + 4·sag·t(1−t), x(t) = t (linear for a symmetric
     control point), so a clip at x sits exactly on the drawn line. */
  const ROPE_TOP = 14;
  const ropeY = (t, sag)=> ROPE_TOP + 4 * sag * t * (1 - t);
  let ropeMaskCount = 0;
  function juteTwists(sag){
    const y = (x, offset)=> (ropeY(x / 1000, sag) + offset).toFixed(1);
    let paths = "";
    for(let x = 3; x < 987; x += 15){
      paths += `M${x} ${y(x,-4.6)} C${x+4} ${y(x+4,-4.3)} ${x+11} ${y(x+11,1.1)} ${x+12} ${y(x+12,4.5)} `;
    }
    return paths;
  }

  function buildRope(host, opts){
    const n = opts.n || 0, sag = (opts.sag != null) ? opts.sag : 22;
    const xs = opts.xs || Array.from({ length: n }, (_, i) => (i + 0.5) / n);
    const el = document.createElement("div");
    el.className = "rp-rope" + (opts.cls ? " " + opts.cls : "");
    const d = "M0 " + ROPE_TOP + " Q500 " + (ROPE_TOP + 2 * sag) + " 1000 " + ROPE_TOP;
    const mask = "rp-draw-" + (++ropeMaskCount);
    const twists = juteTwists(sag);
    // Keep the braid visible while the word hunt reveals the highlight along it.
    el.innerHTML = '<svg class="rp-svg" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><mask id="' + mask + '" maskUnits="userSpaceOnUse" x="-14" y="-14" width="1028" height="108">' +
      '<path class="rp-line" pathLength="1000" d="' + d + '"/></mask></defs>' +
      '<g class="rp-strands">' +
      '<path class="rp-rope-edge" d="' + d + '"/><path class="rp-rope-fibre" d="' + d + '"/>' +
      '<path class="rp-rope-light" d="' + d + '"/><path class="rp-rope-twist" d="' + twists + '"/>' +
      '<path class="rp-rope-twist-light" d="' + twists + '"/></g>' +
      '<g mask="url(#' + mask + ')"><path class="rp-rope-shine" d="' + d + '"/></g></svg>' +
      '<span class="rp-knot rp-knot-l"></span><span class="rp-knot rp-knot-r"></span>';
    if(opts.label){
      const lb = document.createElement("div");
      lb.className = "rp-ropelabel";
      lb.innerHTML = '<span class="ink-glyph">' + opts.label + "</span>";
      el.appendChild(lb);
    }
    const slots = xs.map((x, i) => {
      const s = document.createElement("div");
      s.className = "rp-slot" + (opts.ghost ? " rp-ghost-on" : "");
      s.style.left = (x * 100) + "%";
      s.style.top = (ropeY(x, sag) - 10) + "px";
      s.innerHTML = (opts.clipLabels && opts.clipLabels[i]
                      ? '<span class="rp-cliplabel"><span class="ink-glyph">' + opts.clipLabels[i] + "</span></span>" : "") +
                    '<span class="rp-clip" aria-hidden="true"></span>' +
                    '<div class="rp-hang"></div>';
      el.appendChild(s);
      return { el: s, hang: s.querySelector(".rp-hang"), x: x };
    });
    host.appendChild(el);
    const line = el.querySelector(".rp-line");
    /* how much of the rope is DRAWN (0..1) — hunts grow it clip by clip; others draw it in full */
    function setProgress(f){ line.style.strokeDashoffset = String(Math.round(1000 * (1 - Math.max(0, Math.min(1, f))))); }
    setProgress(opts.progress != null ? opts.progress : 1);
    return { el, slots, xs, sag, setProgress, line };
  }
  /* a picture-and-word card; any part may be missing */
  function ropeCard(o){
    const c = document.createElement("div");
    const pic = !!(o.img || o.emoji);
    c.className = "rp-card" + (pic ? " has-pic" : " no-pic") + (o.cls ? " " + o.cls : "");
    c.innerHTML = (pic ? '<span class="rp-pic">' + imgOrEmoji(o.img, o.emoji, "rp-img", "rp-emoji") + "</span>" : "") +
      '<span class="ink-box rp-wbox"><span class="rp-word ink-glyph">' + o.word + "</span></span>" +
      (o.cat ? '<span class="rp-cat rp-k-' + catKey(o.cat) + '">' + o.cat + "</span>" : "");
    return c;
  }
  const CATS = { "व्यक्ति": "p", "जानवर": "a", "चीज़": "t", "जगह": "l", "काम": "k" };
  const catKey = (c)=> CATS[c] || "x";
  function hang(slot, card, swing){
    slot.hang.appendChild(card);
    slot.el.classList.add("rp-full");
    if(swing !== false){ card.classList.remove("rp-swing"); void card.offsetWidth; card.classList.add("rp-swing"); }
    _glyphs(card);
  }
  /* fly a word copy from `fromEl` to `toEl` inside `box` (position:relative), then call done */
  function flyCopy(box, fromEl, toEl, word, done){
    try {
      const sc = _sc(), B = box.getBoundingClientRect(), a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
      const g = document.createElement("div");
      g.className = "rp-fly";
      g.innerHTML = '<span class="ink-glyph">' + word + "</span>";
      g.style.left = ((a.left - B.left + a.width / 2) / sc) + "px";
      g.style.top = ((a.top - B.top + a.height / 2) / sc) + "px";
      box.appendChild(g);
      void g.offsetWidth;
      g.style.left = ((b.left - B.left + b.width / 2) / sc) + "px";
      g.style.top = ((b.top - B.top + b.height / 2) / sc) + "px";
      setTimeout(()=>{ g.remove(); done(); }, 470);
    } catch(e){ done(); }
  }
  /* `sequence` bound to the slide that started it: leaving the slide stops the read-through
     (a name list must never keep talking over the next screen) */
  function sayHighlighted(src, words, cues, next){
    const anchor = words.find(Boolean);
    if(!anchor || !cues){ say(src, next); return; }

    let active, frame = 0;
    const show = (word)=>{
      if(word === active) return;
      active?.classList.remove("wh-spoken");
      word?.classList.add("wh-spoken");
      active = word;
    };
    say(src, ()=>{
      cancelAnimationFrame(frame);
      show(null);
      if(next) next();
    });
    const generation = _audioGen;
    function syncWord(){
      if(!anchor.isConnected || generation !== _audioGen || !isPlaying){
        show(null);
        return;
      }
      const audio = currentAudio;
      // Lead the audio clock slightly to account for the next screen paint.
      const time = audio && !audio.paused ? audio.currentTime + 0.025 : -1;
      const i = cues.findIndex((start, i) => start <= time && time < (cues[i + 1] ?? Infinity));
      show(words[i]);
      frame = requestAnimationFrame(syncWord);
    }
    frame = requestAnimationFrame(syncWord);
  }

  function sayCardWord(src, card, next, onset = 0){
    sayHighlighted(src, [card?.querySelector(".rp-word, .wh-txt, .sc-optlbl")], [onset], next);
  }

  function liveSeq(items, before, done, shouldContinue = ()=> true){
    const mine = state.idx, started = state.slideStart;
    let i = 0;
    const unlit = ()=> document.querySelectorAll(".is-reading").forEach(n => n.classList.remove("is-reading"));
    (function step(){
      if(state.idx !== mine || state.slideStart !== started || !shouldContinue()) return;
      unlit();
      if(i >= items.length){ if(done) done(); return; }
      const it = items[i++];
      if(before) before(it);
      const next = ()=> setTimeout(step, 220);
      sayCardWord(it.clip, it.el, ()=> it.effect ? say(it.effect, next) : next(), it.onset);
    })();
  }
  const pop = ()=>{ if(typeof sfxPopSoft === "function") sfxPopSoft(); };
  const sparkle = ()=>{ if(typeof sfxSparkle === "function") sfxSparkle(); };

  /* ================================================================ NAAM_MEET (rope) */
  /* Page 2. Zero input. One rope; each card slides in from the right along the rope into the
     FOCUS spot (picture only), the word appears as the VO names it, the category as the VO says
     it, then the card moves LEFT to its place. Placed cards stay; only the current one glows.
     When all four are up the row re-centres. The rule line was removed by the SME.
       data: { cards:[{cat, word, img, emoji, audio_word, audio}] }
     Focus spot: right of the compact row, so an arriving card never crosses a placed one. */
  SlideModules.NAAM_MEET = {
    mount(host, slide){
      noHeadSync(state.idx);
      const d = slide.data, n = d.cards.length;
      const wrap = document.createElement("div");
      wrap.className = "nm-stage";
      host.appendChild(wrap);
      const SAG = 20;
      const rope = buildRope(wrap, { n: 0, sag: SAG, cls: "rp-meet" });
      const fin = d.cards.map((_, i) => (i + 0.5) / n);
      const work = d.cards.map((_, i) => 0.09 + i * 0.165);
      const FOCUS = 0.84;
      const cards = d.cards.map((c, i) => {
        const f = document.createElement("div");
        f.className = "nm-float";
        f.style.setProperty("--fx", (fin[i] * 100) + "%");  f.style.setProperty("--fy", (ropeY(fin[i], SAG) - 10) + "px");
        f.style.setProperty("--wx", (work[i] * 100) + "%"); f.style.setProperty("--wy", (ropeY(work[i], SAG) - 10) + "px");
        f.style.setProperty("--ox", (FOCUS * 100) + "%");   f.style.setProperty("--oy", (ropeY(FOCUS, SAG) - 10) + "px");
        f.innerHTML = '<span class="rp-clip" aria-hidden="true"></span>';
        const card = ropeCard({ word: c.word, img: c.img, emoji: c.emoji, cat: c.cat, cls: "nm-card" });
        f.appendChild(card);
        rope.el.appendChild(f);
        return f;
      });
      _glyphs(wrap);

      state.ownsAudio = true; state.demoRunning = true; setNavActive(false);
      if(typeof setSwMood === "function") setSwMood("teach");
      const onsets = [.48, .72, .62, .63];
      const done = ()=>{
        state.demoRunning = false;
        cards.forEach(f => { f.className = "nm-float"; });
        state.replayAudio = ()=> liveSeq(d.cards.flatMap((c, i) => [
          { clip:clip(c.audio_word), el:cards[i], onset:onsets[i] }, { clip:clip(c.audio) }
        ]));
        $("navBtn").onclick = ()=> completeSlide(true);
        setNavActive(true);
      };
      /* live chain: everything starts off-stage; word + category hidden */
      cards.forEach(f => f.classList.add("nm-seq-hidden-off", "nm-seq-hidden-w", "nm-seq-hidden-c"));
      let k = 0;
      const mine = state.idx;
      const live = ()=> state.idx === mine;
      const next = ()=>{
        if(!live()) return;
        if(k >= n){
          cards.forEach(f => f.classList.remove("nm-seq-hidden-work", "is-on"));   // re-centre the row
          sparkle();
          setTimeout(()=>{ if(live()) done(); }, 700);
          return;
        }
        const i = k++, f = cards[i], c = d.cards[i];
        cards.forEach(x => x.classList.remove("is-on"));
        f.classList.remove("nm-seq-hidden-off"); f.classList.add("nm-seq-hidden-focus", "is-on");
        pop();
        setTimeout(()=>{
          if(!live()) return;
          f.classList.remove("nm-seq-hidden-w"); _glyphs(f);
          sayCardWord(clip(c.audio_word), f, ()=>{
            if(!live()) return;
            f.classList.remove("nm-seq-hidden-c");
            say(clip(c.audio), ()=>{
              if(!live()) return;
              f.classList.remove("nm-seq-hidden-focus"); f.classList.add("nm-seq-hidden-work");
              setTimeout(next, 650);
            });
          }, onsets[i]);
        }, 700);
      };
      say(A(slide, "prompt"), ()=> setTimeout(next, 200));
      setTimeout(()=>{ if(live() && state.demoRunning) done(); }, 60000);
    }
  };

  /* ================================================================ WORD_HUNT (rope) */
  /* Pages 3, 4, 7, 10. The collection rope is at the TOP with one empty clip per naming word;
     the sentence/story sits below it and the picture under the sentence (or beside a multi-line
     story). The rope is drawn clip by clip as words are found; a COPY of each found word flies up
     and hangs on the next clip — the word itself stays in the sentence, highlighted.

       data: { tokens:[{w, t?, cat?, audio?, why?, reveal?} | {br:true}], scene_img?, scene_emoji?,
               auto?, demo?:[{i, audio}],                       // Page 3 — the tutorial demo
               steps?:[{i, ask, early, explain}], after?:[{i, audio}],   // Page 4 — guided ghost-tap
               hint3_hand? }
       audio: prompt?, line, summary? (auto/steps), hint1, hint2, correct (free hunt) */
  // Word onsets followed by the end of speech, in seconds from the recorded clips.
  const WORD_HUNT_LINE_CUES = {
    vo_t2_line: [0.26, 0.71, 1.06, 1.43, 1.85, 2.18, 2.38],
    vo_t3_line: [0.24, 0.71, 1.04, 1.32, 1.70, 2.06, 2.22],
    vo_g3_line: [0.25, 0.53, 0.84, 1.15, 1.40, 2.10, 2.24],
    // Line breaks occupy a token slot, so the highlight clears during each pause.
    vo_g6_line: [0.10, 0.42, 0.60, 0.84, 1.10, 1.54, 1.88,
                 2.39, 2.74, 3.00, 3.50, 3.82, 4.00,
                 4.56, 4.73, 5.25, 5.41, 5.76, 6.00]
  };
  const WORD_HUNT_SUMMARY_CUES = {
    vo_t2_summary: [2.69, 3.15, 3.49, 4.01, 4.27, 4.85],
    vo_t3_summary: [2.70, 3.22, 3.48, 3.94, 4.17, 4.76],
    vo_g3_summary: [2.715, 3.178, 3.298, 3.725, 4.022, 4.418]
  };
  SlideModules.WORD_HUNT = {
    mount(host, slide){
      noHeadSync(state.idx);
      const d = slide.data, a = slide.audio || {};
      const lines = d.tokens.filter(t => t.br).length + 1;
      const wrap = document.createElement("div");
      const side = d.auto || lines > 1 || !d.no_heading || slide.id === "G3";
      wrap.className = "wh-stage" + (lines > 1 ? " wh-multi" : " wh-single") + (side ? " wh-side" : "");
      wrap.classList.toggle("wh-large", slide.id !== "G6");
      wrap.classList.toggle("wh-narrated", Boolean(d.auto || d.steps));
      host.appendChild(wrap);
      const targets = d.tokens.map((t, i) => (t.t ? i : -1)).filter(i => i >= 0);
      const nT = targets.length;
      const xs = targets.map((_, k) => (k + 0.5) / nT);
      const rope = buildRope(wrap, { n: nT, xs: xs, sag: nT > 3 ? 16 : 20, ghost: true, progress: 0, cls: "rp-hunt rp-n" + nT });

      const body = document.createElement("div");
      body.className = "wh-body";
      wrap.appendChild(body);
      const card = document.createElement("div");
      card.className = "wh-card";
      let line = document.createElement("div"); line.className = "wh-line";
      const chips = [];
      d.tokens.forEach((t, i) => {
        if(t.br){ card.appendChild(line); line = document.createElement("div"); line.className = "wh-line"; return; }
        const sp = document.createElement("span");
        sp.className = "wh-w";
        sp.dataset.i = String(i);
        sp.dataset.nudgeEdge = "1";
        sp.innerHTML = '<span class="ink-box"><span class="wh-txt ink-glyph">' + t.w + "</span></span>" +
                       (t.cat ? '<span class="wh-cat wh-cat-off rp-k-' + catKey(t.cat) + '">' + t.cat + "</span>" : "");
        line.appendChild(sp);
        chips[i] = sp;
      });
      card.appendChild(line);
      let scene = null;
      if(d.scene_img || d.scene_emoji){
        scene = document.createElement("div");
        scene.className = "wh-scene";
        scene.innerHTML = imgOrEmoji(d.scene_img, d.scene_emoji, "wh-simg", "wh-semoji");
      }
      if(side && scene){ body.appendChild(scene); body.appendChild(card); }
      else { body.appendChild(card); if(scene) body.appendChild(scene); }

      state.ownsAudio = true;
      setNavActive(false);
      const mine = state.idx;
      const live = ()=> wrap.isConnected && state.idx === mine;
      let found = 0;
      const collectedCards = [];
      const isFound = (i)=> chips[i] && chips[i].classList.contains("wh-hit");
      const ropeAt = (k)=> (k >= nT ? 1 : Math.min(1, xs[k - 1] + 0.5 / nT * 0.35));
      /* mark the word found and hang its copy on the next free clip */
      function collect(i, animate, cb){
        const c = chips[i], slot = rope.slots[found];
        c.classList.add("wh-hit");
        const cat = c.querySelector(".wh-cat"); if(cat) cat.classList.remove("wh-cat-off", "wh-seq-hidden");
        found++;
        const k = found;
        const put = ()=>{
          if(slot){
            const rc = ropeCard({ word: d.tokens[i].w.replace(/[।,?!]/g, ""), cls: "wh-rcard" });
            collectedCards[i] = rc;
            hang(slot, rc, animate !== false);
          }
          rope.setProgress(ropeAt(k));
          pop();
          if(cb) cb();
        };
        if(animate !== false && slot) flyCopy(wrap, c, slot.el, d.tokens[i].w.replace(/[।,?!]/g, ""), put);
        else put();
      }
      const markNot = (i)=>{ const c = chips[i]; if(!c) return; c.classList.add("wh-not");
        const cat = c.querySelector(".wh-cat"); if(cat) cat.classList.remove("wh-cat-off", "wh-seq-hidden"); };
      _glyphs(wrap);

      function readLine(next){
        const src = A(slide, "line") || A(slide, "prompt");
        const words = chips.map(chip => chip.querySelector(".wh-txt"));
        sayHighlighted(src, words, WORD_HUNT_LINE_CUES[a.line], next);
      }

      function readSummary(next){
        const words = targets.flatMap(i => [collectedCards[i], null]);
        sayHighlighted(A(slide, "summary"), words, WORD_HUNT_SUMMARY_CUES[a.summary], next);
      }

      /* ---------------- AUTO: the tutorial demo (Page 3) ---------------- */
      if(d.auto){
        state.demoRunning = true;
        if(typeof setSwMood === "function") setSwMood("teach");
        const steps = d.demo || [];
        /* settled for a frozen capture: the demo's end state is painted, then hidden by
           *seq-hidden* classes the live chain removes */
        steps.forEach(s => { const c = chips[s.i]; if(!c) return;
          const cat = c.querySelector(".wh-cat"); if(cat){ cat.classList.remove("wh-cat-off"); cat.classList.add("wh-seq-hidden"); }
          c.classList.add(d.tokens[s.i].t ? "wh-hit" : "wh-not", d.tokens[s.i].t ? "wh-seq-hidden-hit" : "wh-seq-hidden-not"); });
        targets.forEach((ti, k) => {
          const rc = ropeCard({ word: d.tokens[ti].w.replace(/[।,?!]/g, ""), cls: "wh-rcard rp-seq-hidden-card" });
          collectedCards[ti] = rc;
          hang(rope.slots[k], rc, false);
        });
        rope.setProgress(1); rope.el.classList.add("rp-seq-hidden-line");
        const preHung = rope.slots.map(s => s.hang.firstChild);
        const finish = ()=>{
          state.demoRunning = false;
          state.replayAudio = ()=> readLine();
          $("navBtn").onclick = ()=> completeSlide(true);
          setNavActive(true);
        };
        let k = 0, pk = 0;
        const step = ()=>{
          if(!live()) return;
          wrap.querySelectorAll(".wh-w.is-reading").forEach(x => x.classList.remove("is-reading"));
          if(k >= steps.length){ readSummary(()=> setTimeout(()=>{ if(live()) finish(); }, 300)); return; }
          const s = steps[k++], c = chips[s.i];
          if(c){
            c.classList.add("is-reading");
            c.classList.remove("wh-seq-hidden-hit", "wh-seq-hidden-not");
            const cat = c.querySelector(".wh-cat"); if(cat) cat.classList.remove("wh-seq-hidden");
            if(d.tokens[s.i].t && preHung[pk]){
              const slotEl = rope.slots[pk].el, rc = preHung[pk];
              pk++;
              const kk = pk;
              if(kk === 1){ rope.el.classList.remove("rp-seq-hidden-line"); rope.setProgress(0); }
              flyCopy(wrap, c, slotEl, d.tokens[s.i].w.replace(/[।,?!]/g, ""), ()=>{
                rc.classList.remove("rp-seq-hidden-card"); rc.classList.remove("rp-swing"); void rc.offsetWidth; rc.classList.add("rp-swing");
                rope.setProgress(ropeAt(kk)); pop(); });
            }
          }
          sayCardWord(clip(s.audio), c, ()=> setTimeout(step, 380));
        };
        say(A(slide, "prompt"), ()=> readLine(()=> setTimeout(step, 300)));
        setTimeout(()=>{ if(live() && state.demoRunning){
          wrap.querySelectorAll('[class*="seq-hidden"]').forEach(e => e.className = e.className.replace(/\S*seq-hidden\S*/g, "").trim());
          rope.setProgress(1); finish(); } }, 60000);
        return;
      }

      /* Point at each word as its guided tap instruction is spoken. */
      if(d.steps){
        state.replayAudio = ()=>{ if(cur) ask(); };
        let k = -1, cur = null, busy = true;
        const showHand = ()=>{ if(cur && live() && chips[cur.i]) { if(typeof pointNudgeAt === "function") pointNudgeAt(chips[cur.i], true); } };
        const hideHand = ()=>{ if(typeof stopNudge === "function") stopNudge(); };
        const ask = ()=>{
          busy = true;
          showHand();
          say(clip(cur.ask), ()=>{ if(live()) busy = false; });
        };
        const nextStep = ()=>{
          if(!live()) return;
          k++;
          if(k >= d.steps.length){ cur = null; afterSteps(); return; }
          cur = d.steps[k];
          ask();
        };
        const afterSteps = ()=>{
          busy = true;
          const list = (d.after || []).slice();
          (function go(){
            if(!live()) return;
            if(!list.length){
              readSummary(()=>{
                if(!live()) return;
                state.locked = true;
                if(typeof setSwMood === "function") setSwMood("celebrate");
                SwiftPAL.emit("word_hunt_complete", { slide_id: slide.id, phase: slide.phase, guided: true,
                  first_try: true, attempts: 1, latency_ms: Date.now() - state.slideStart });
                state.replayAudio = ()=> readLine();
                $("navBtn").onclick = ()=> completeSlide(true);
                setNavActive(true);
              });
              return;
            }
            const it = list.shift(), c = chips[it.i];
            if(c){ c.classList.add("is-reading"); markNot(it.i); }
            say(clip(it.audio), ()=>{ if(c) c.classList.remove("is-reading"); setTimeout(go, 250); });
          })();
        };
        chips.forEach((c, i) => { if(!c) return;
          c.onclick = ()=>{
            if(busy || !cur || state.locked || isPlaying || state.revealing) return;
            if(isFound(i)) return;
            if(typeof sfxTap === "function") sfxTap();
            if(i === cur.i){
              busy = true; hideHand();
              c.classList.add("is-reading");
              SwiftPAL.emit("word_hunt_found", { slide_id: slide.id, word: d.tokens[i].w, guided: true });
              collect(i, true);
              sparkle();
              sayCardWord(clip(cur.explain), c, ()=>{ c.classList.remove("is-reading"); setTimeout(nextStep, 300); });
            } else if(d.tokens[i].t){
              busy = true; hideHand();
              showHand();
              say(clip(cur.early), ()=>{ if(live()) busy = false; });
            } else {
              busy = true;
              shakeEl(c, "wh-shake");
              if(typeof sfxWrongSoft === "function") sfxWrongSoft();
              SwiftPAL.emit("answer_wrong", { slide_id: slide.id, phase: slide.phase, item: d.tokens[i].w, guided: true });
              setTimeout(()=>{ if(live()) ask(); }, 450);
            }
          };
        });
        readLine(()=> setTimeout(nextStep, 250));
        return;
      }

      /* ---------------- FREE HUNT with the 3-rung ladder (Pages 7, 10) ----------------
         one wrong-tap counter for the screen; Hint 2 explains why THAT word is not a name; Hint 3
         glows the next unfound target (sentence order), freezes the rest, hand, waits. */
      state.replayAudio = ()=> readLine();
      let revealFor = -1, armed = false;
      const unfreeze = ()=> chips.forEach(c => c && c.classList.remove("wh-frozen", "wh-nudge"));
      const hints = makeHints(slide, {
        host: host,
        scope: ()=> "_",
        shake: (k, i)=> shakeEl(chips[i], "wh-shake"),
        hint2: (k, i, done)=>{
          const t = d.tokens[i] || {}, c = chips[i];
          if(c) c.classList.add("is-reading");
          const after = ()=>{ if(c) c.classList.remove("is-reading"); say(A(slide, "hint2"), done); };
          if(t.why) say(clip(t.why), after); else after();
        },
        reveal: (k, i, done)=>{
          const ti = targets.find(x => !isFound(x));
          if(ti == null){ done(); return; }
          revealFor = ti;
          chips.forEach((c, n) => { if(c && n !== ti && !isFound(n)) c.classList.add("wh-frozen"); });
          chips[ti].classList.add("wh-nudge");
          revealHand(chips[ti], slide);
          say(clip(d.tokens[ti].reveal) || A(slide, "hint3") || A(slide, "hint2"), done);
        },
        idle: ()=> pulseIdle(card)
      });
      chips.forEach((c, i) => { if(!c) return;
        c.onclick = ()=>{
          if(!armed || state.locked || isPlaying || state.revealing) return;
          if(isFound(i)) return;
          if(revealFor >= 0 && i !== revealFor){ shakeEl(c, "wh-shake"); return; }
          hints.touch();
          if(typeof sfxTap === "function") sfxTap();
          if(d.tokens[i].t){
            const wasReveal = (revealFor === i);
            revealFor = -1; unfreeze();
            if(typeof stopNudge === "function") stopNudge();
            lockInput(host, true);
            collect(i, true, ()=>{});
            sparkle();
            SwiftPAL.emit("word_hunt_found", { slide_id: slide.id, word: d.tokens[i].w });
            if(found >= nT){
              state.locked = true;
              hints.stop();
              rope.el.classList.add("rp-done");
              if(typeof sfxCorrect === "function") sfxCorrect();
              if(typeof setSwMood === "function") setSwMood("celebrate");
              SwiftPAL.emit("word_hunt_complete", { slide_id: slide.id, phase: slide.phase,
                first_try: hints.total() === 0, attempts: hints.total() + 1,
                latency_ms: Date.now() - state.slideStart });
              const unlock = ()=>{ if(!live()) return; lockInput(host, false); setNavActive(true);
                $("navBtn").onclick = ()=> completeSlide(hints.total() === 0); };
              /* the found word is spoken, then the praise — silent if Hint 3 named this last word */
              sayCardWord(clip(d.tokens[i].audio), c, ()=>{ if(a.summary) readSummary(unlock);
                else if(wasReveal) setTimeout(unlock, 700);
                else say(A(slide, "correct"), unlock); });
            } else {
              sayCardWord(clip(d.tokens[i].audio), c, ()=>{ if(live()) lockInput(host, false); });
              setTimeout(()=>{ if(live()) lockInput(host, false); }, 8000);
            }
          } else {
            hints.wrong("_", i);
          }
        };
      });
      say(A(slide, "prompt"), ()=> readLine(()=>{ armed = true; hints.arm(); }));
    }
  };

  /* ================================================================ ROPE_TAP */
  /* Pages 5, 6: three picture-and-word cards on the rope; tap the naming word.
       data: { cards:[{word, img, emoji, audio, correct?}], hint3_hand }
       audio: prompt, hint1, hint2, hint3, correct
     Prompt, then the three names read in order; taps open only after that. One counter. */
  SlideModules.ROPE_TAP = {
    mount(host, slide){
      noHeadSync(state.idx);
      const d = slide.data, ci = d.cards.findIndex(c => c.correct);
      const wrap = document.createElement("div");
      wrap.className = "rt-stage";
      host.appendChild(wrap);
      const rope = buildRope(wrap, { n: d.cards.length, sag: 18, cls: "rp-tap" });
      const cards = d.cards.map((c, i) => {
        const k = ropeCard({ word: c.word, img: c.img, emoji: c.emoji, cls: "rt-card" });
        hang(rope.slots[i], k);
        return k;
      });
      state.ownsAudio = true; setNavActive(false);
      state.replayAudio = ()=> say(A(slide, "prompt"), ()=>{});
      const effects = {
        vo_name_hansna:"assets/Audio/word-giggle.mp3",
        vo_name_khelna:"assets/Audio/word-ball-bounce.wav"
      };
      const readAll = (done)=> liveSeq(d.cards.map((c, i) => ({
        clip:clip(c.audio), el:cards[i], effect:slide.id==="G2" ? effects[c.audio] : null
      })),
        (it)=> it.el.classList.add("is-reading"), done);
      let armed = false;
      const hints = makeHints(slide, {
        host: host, scope: ()=> "_",
        shake: (k, i)=> shakeEl(cards[i]),
        hint2: (k, t, done)=> readAll(()=> say(A(slide, "hint2"), done)),
        reveal: (k, t, done)=>{
          cards.forEach((c, i) => { if(i !== ci) c.classList.add("is-frozen"); });
          cards[ci].classList.add("is-nudge");
          revealHand(cards[ci], slide);
          say(A(slide, "hint3") || A(slide, "hint2"), done);
        },
        idle: ()=> pulseIdle(wrap)
      });
      cards.forEach((c, i) => {
        c.classList.add("is-tappable");
        c.dataset.nudgeEdge = "1";
        c.onclick = ()=>{
          if(!armed || state.locked || isPlaying || state.revealing) return;
          if(i !== ci && hints.revealed()){ shakeEl(c); return; }
          hints.touch();
          if(typeof sfxTap === "function") sfxTap();
          if(i === ci){
            const silent = hints.revealed();
            state.locked = true; hints.stop();
            if(typeof stopNudge === "function") stopNudge();
            c.classList.remove("is-nudge"); c.classList.add("is-correct");
            cards.forEach((x, n) => { if(n !== ci) x.classList.add("is-done-other"); });
            sparkle(); if(typeof sfxCorrect === "function") sfxCorrect();
            if(typeof setSwMood === "function") setSwMood("celebrate");
            SwiftPAL.emit("train_tap_first_try", { slide_id: slide.id, phase: slide.phase, value: true,
              first_try: hints.total() === 0, attempts: hints.total() + 1, latency_ms: Date.now() - state.slideStart });
            const mineT = state.idx;
            const unlock = ()=>{ if(state.idx !== mineT) return; setNavActive(true); $("navBtn").onclick = ()=> completeSlide(hints.total() === 0); };
            if(silent) setTimeout(unlock, 900); else say(A(slide, "correct"), unlock);
          } else {
            hints.wrong("_", i);
          }
        };
      });
      say(A(slide, "prompt"), ()=> readAll(()=>{ armed = true; hints.arm(); }));
    }
  };

  /* ================================================================ ROPE_SORT */
  /* Pages 8, 9: drag picture-and-word cards onto rope clips.
       data: { rope_label?, clips:[{key, label?, cap}], cards:[{word, img, emoji, audio, bin|null,
               correct?, reveal?, keep?}], hint3_hand }
       audio: prompt, hint1, hint2
     A card with bin:null is a distractor (Page 8: action words) — it never needs a place and stays
     in the tray; the screen is done when every card WITH a bin is clipped. One counter PER CARD.
       wrong 1  shake, back to the tray, hint1
       wrong 2  read only that word, then hint2
       wrong 3  a naming card: glow it + its clip, hand, only that card + clip accept, its reveal line
                a distractor: its «… इसे नीचे रहने दीजिए।» line, then guide the first remaining
                naming card in tray order as above
     A drop outside the clips, on a full clip, or a tap (name only) is never counted. */
  SlideModules.ROPE_SORT = {
    mount(host, slide){
      noHeadSync(state.idx);
      const d = slide.data;
      const wrap = document.createElement("div");
      wrap.className = "rs-stage rs-n" + d.clips.length;
      host.appendChild(wrap);
      const rope = buildRope(wrap, { n: d.clips.length, sag: 14, label: d.rope_label,
        clipLabels: d.clips.map(c => c.label || ""), cls: "rp-sort" + (d.rope_label ? " rp-labelled" : "") });
      const zones = rope.slots.map((s, i) => {
        const z = s.hang;
        z.classList.add("dd-zone", "rs-zone");
        z.dataset.key = d.clips[i].key; z.dataset.cap = String(d.clips[i].cap || 1);
        for(let p = 0; p < (d.clips[i].cap || 1); p++){
          const pt = document.createElement("div"); pt.className = "rs-pt"; z.appendChild(pt);
        }
        return z;
      });
      const tray = document.createElement("div");
      tray.className = "rs-tray";
      wrap.appendChild(tray);
      const tiles = d.cards.map((c, i) => {
        const cell = document.createElement("div"); cell.className = "rs-cell";
        const t = ropeCard({ word: c.word, img: c.img, emoji: c.emoji, cls: "rs-card" });
        t.dataset.idx = String(i);
        t.dataset.nudgeEdge = "1";
        cell.appendChild(t); tray.appendChild(cell);
        return t;
      });
      _glyphs(wrap);

      state.ownsAudio = true; setNavActive(false);
      state.replayAudio = ()=> say(A(slide, "prompt"), ()=>{});
      const need = d.cards.map((c, i) => (c.bin ? i : -1)).filter(i => i >= 0);
      const placed = new Set();
      let guide = -1, guideZone = null, armed = false;
      const freeZoneFor = (key)=> zones.find(z => z.dataset.key === key && !z.classList.contains("filled"));
      const unguide = ()=>{
        guide = -1; guideZone = null;
        tiles.forEach(t => t.classList.remove("is-frozen", "is-nudge"));
        zones.forEach(z => z.classList.remove("is-nudge"));
      };
      const hints = makeHints(slide, {
        host: host,
        scope: (k)=> String(k),
        shake: (k)=> shakeEl(tiles[k]),
        hint2: (k, t, done)=>{
          const el = tiles[k]; el.classList.add("is-reading");
          sayCardWord(clip(d.cards[k].audio), el, ()=>{ el.classList.remove("is-reading"); say(A(slide, "hint2"), done); });
        },
        reveal: (k, t, done)=>{
          const pre = [];
          let tgt = k;
          if(!d.cards[k].bin){
            if(d.cards[k].keep) pre.push(clip(d.cards[k].keep));
            tgt = need.find(i => !placed.has(i));
          }
          if(tgt == null){ sayAll(pre, done); return; }
          const z = freeZoneFor(d.cards[tgt].bin);
          guide = tgt; guideZone = z;
          tiles.forEach((el, i) => { if(i !== tgt && !placed.has(i)) el.classList.add("is-frozen"); });
          tiles[tgt].classList.add("is-nudge");
          if(z) z.classList.add("is-nudge");
          revealHand(tiles[tgt], slide);
          sayAll(pre.concat([clip(d.cards[tgt].reveal)]), done);
        },
        idle: ()=> pulseIdle(tray)
      });
      function place(i, zone){
        const t = tiles[i];
        const pt = [...zone.querySelectorAll(".rs-pt")].find(p => !p.firstChild);
        (pt || zone).appendChild(t);
        t.classList.add("snapped", "rs-placed");
        t.style.transform = "";
        t.classList.remove("rp-swing"); void t.offsetWidth; t.classList.add("rp-swing");
        placed.add(i);
        if(zone.querySelectorAll(".rs-placed").length >= (+zone.dataset.cap || 1)) zone.classList.add("filled");
        _glyphs(t);
      }
      function onDrop(zone, tile){
        if(!armed || state.locked || state.revealing) return;
        const i = +tile.dataset.idx, c = d.cards[i];
        if(placed.has(i)) return;
        if(guide >= 0 && (i !== guide || (guideZone && zone !== guideZone))){ shakeEl(tile); return; }
        hints.touch();
        if(c.bin && c.bin === zone.dataset.key){
          const wasGuided = (guide === i) || hints.revealed(String(i));
          unguide();
          if(typeof stopNudge === "function") stopNudge();
          place(i, zone);
          sparkle();
          SwiftPAL.emit("matra_sort_item", { slide_id: slide.id, word: c.word, first_try: hints.at(String(i)) === 0 });
          const all = need.every(n => placed.has(n));
          if(all){
            state.locked = true; hints.stop();
            if(typeof sfxCorrect === "function") sfxCorrect();
            if(typeof setSwMood === "function") setSwMood("celebrate");
            rope.el.classList.add("rp-done");
            tiles.forEach((el, n) => { if(!placed.has(n)) el.classList.add("is-done-other"); });
            SwiftPAL.emit("matra_sort_first_try", { slide_id: slide.id, phase: slide.phase, value: true,
              first_try: hints.total() === 0, attempts: hints.total() + 1, latency_ms: Date.now() - state.slideStart });
            const unlock = ()=>{ if(state.idx !== mineIdx) return; setNavActive(true); $("navBtn").onclick = ()=> completeSlide(hints.total() === 0); };
            if(wasGuided) setTimeout(unlock, 900); else say(clip(c.correct), unlock);   // no completion VO
          } else if(!wasGuided){
            sayLocked(host, clip(c.correct), ()=>{});
          }
        } else {
          hints.wrong(i, i);
        }
      }
      tiles.forEach((t, i) => {
        makeDraggable(t, onDrop, {
          onTap: ()=>{ if(armed && !state.locked && !isPlaying && !state.revealing && !placed.has(i))
                         sayLocked(host, clip(d.cards[i].audio), null, t); }
        });
      });
      /* prompt, then every card's name in tray order; no grabs until the names are read */
      const mineIdx = state.idx;
      lockInput(host, true);
      say(A(slide, "prompt"), ()=> liveSeq(d.cards.map((c, i) => ({ clip: clip(c.audio), el: tiles[i] })),
        (it)=> it.el.classList.add("is-reading"),
        ()=>{ if(state.idx !== mineIdx) return; lockInput(host, false); armed = true; hints.arm(); }));
      setTimeout(()=>{ if(state.idx === mineIdx && !armed){ lockInput(host, false); armed = true; hints.arm(); } }, 30000);
    }
  };


  /* ================================================================ PLATFORM_GAME (round 3) */
  /* After «अब आपकी बारी!»: the run-and-jump game (Game.html) fills the whole stage in an iframe.
     The lesson card is the single source of its words, pictures and VO: when the game says
     "ready" it gets slide.data by postMessage. The game reports its events (correct/wrong cards,
     falls, stages) as SwiftPAL signals; «आगे» inside the game sends "complete", which completes
     this slide and opens the celebration. */
  SlideModules.PLATFORM_GAME = {
    mount(host, slide){
      noHeadSync(state.idx);
      gameTeardown();
      const d = slide.data, mine = state.idx;
      state.ownsAudio = true; state.demoRunning = true; setNavActive(false);
      $("navBtn").style.display = "none";
      if(typeof stopAudio === "function") try { stopAudio(); } catch(e){}
      /* [v4 ref-UI] as in the reference lesson's balloon game: the game has its OWN music, so the
         lesson bed steps aside (fades and pauses) and resumes where it was afterwards */
      try{ if(typeof BG_MUSIC !== "undefined") BG_MUSIC.suspend(); }catch(e){}
      const st = document.getElementById("stage");
      st.classList.add("game-on");
      const box = document.createElement("div");
      box.className = "pg-box";
      const fr = document.createElement("iframe");
      fr.className = "pg-frame";
      fr.title = "खेल";
      fr.setAttribute("allow", "autoplay");
      fr.src = d.src + "?embed=1";
      box.appendChild(fr);
      st.appendChild(box);
      const send = ()=>{ try { fr.contentWindow.postMessage({ type: "swiftpal-game-config", config: d }, "*"); } catch(e){} };
      window.__pgMsg = (e)=>{
        const m = e.data;
        if(!m || m.type !== "swiftpal-game" || state.idx !== mine) return;
        if(m.event === "ready"){ send(); return; }
        const p = Object.assign({ slide_id: slide.id, phase: slide.phase }, m); delete p.type;
        SwiftPAL.emit("game_" + m.event, p);
        if(m.event === "complete"){
          state.demoRunning = false;
          gameTeardown();
          $("navBtn").style.display = "";
          completeSlide(true);
        }
      };
      window.addEventListener("message", window.__pgMsg);
      fr.addEventListener("load", send);
    }
  };

  /* ================================================================ the rope LANDING */
  /* SME brief (deck slide 3): one title «नाम वाले शब्द»; a golden rope; four picture cards
     (मीना → कुत्ता → गेंद → स्कूल) arrive one by one from the left, settle with one small swing;
     a round yellow-orange ▶ play button, usable at once, labelled «पाठ शुरू करें». Reduced motion:
     the cards are simply there. */
  function renderRopeLanding(){
    const hero = CARD.landing_hero, el = document.getElementById("sgHero");
    if(!hero || hero.kind !== "rope" || !el || el.dataset.rope) return;
    el.dataset.rope = "1";
    el.dataset.coverFloat = new URLSearchParams(location.search).get("coverFloat") === "always" ? "always" : "pause";
    el.innerHTML = "";
    const box = document.createElement("div");
    box.className = "lr-box";
    const cells = hero.cells || [];
    const rope = buildRope(box, { n: 0, sag: 16, cls: "rp-landing" });
    cells.forEach((c, i) => {
      const x = (i + 0.5) / cells.length;
      const f = document.createElement("div");
      f.className = "lr-float";
      f.style.left = (x * 100) + "%";
      f.style.top = (ropeY(x, 16) - 10) + "px";
      f.style.animationDelay = (0.35 + i * 0.65) + "s";
      f.innerHTML = '<span class="rp-clip" aria-hidden="true"></span>';
      f.appendChild(ropeCard({ word: c.word, img: c.img, emoji: c.emoji, cls: "lr-card" }));
      rope.el.appendChild(f);
    });
    el.appendChild(box);
    el.classList.add("show", "lr-show");
    const content = el.closest && el.closest(".sg-content");
    if(content) content.classList.add("has-hero", "lr-content");
    const t = document.getElementById("sgTitle"); if(t) t.classList.add("lr-title");
    const b = document.getElementById("sgBtn");
    if(b && !b.dataset.play){
      b.dataset.play = "1";
      b.classList.add("lr-play");
      b.setAttribute("aria-label", "पाठ शुरू करें");
      /* [v4 ref-UI] the face is the reference lesson's round art (btn-play-round.svg) drawn in CSS,
         so no inline glyph here; the engine hides it while the greeting plays (.sg-waiting) and
         pops it in with a pulse once the greeting ends. */
      b.innerHTML = "";
    }
    _glyphs(box);
  }
  if(document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", ()=> setTimeout(renderRopeLanding, 0));
  else setTimeout(renderRopeLanding, 0);
  window.addEventListener("load", renderRopeLanding);

