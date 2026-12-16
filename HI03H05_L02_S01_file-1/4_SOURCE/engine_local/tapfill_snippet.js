  /* ================================================================ 10 · SENTENCE_COMPLETE */
  /* «सही शब्द चुनकर वाक्य पूरा कीजिए» — the screen that turns decoding into MEANING.

     This is the only screen in the lesson where the right answer cannot be found from the matra
     alone: all three options are real words the child can read, and only the SENTENCE says which
     one belongs. That is the whole point — it is the step NIPUN's Grade 2 goal actually names
     (read *with comprehension*), and it is why the distractors are deliberately readable rather
     than nonsense.

     Layout follows the SME's mockup: scene illustration on the left, sentence with a dashed
     blank on the right, three picture options underneath.

     data: { scene_img, scene_emoji, sentence_pre, sentence_post, answer,
             options:[{word, img, emoji, audio}] } */
  const SENTENCE_ANSWER_CUES = {
    G7: [0.26, 0.94, 1.20, 1.81, 2.15, 2.44],
    G8: [0.29, 0.72, 1.14, 1.36, 1.69, 2.15]
  };
  function readCompletedSentence(card, src, cues, done){
    const parts = [".sc-pre", ".sc-fill", ".sc-post"].map(selector=> card.querySelector(selector));
    if(!cues || cues.length === 2){
      sayHighlighted(src, parts, cues && [0, ...cues], done);
      return;
    }
    const words = parts.flatMap(part=>{
      if(part.classList.contains("sc-fill")) return [part];
      if(!part.querySelector(".sc-word")){
        const nodes = part.textContent.split(/(\s+)/u).filter(Boolean).map(token=>{
          if(/^\s/u.test(token)) return document.createTextNode(token);
          const word = document.createElement("span");
          word.className = "sc-word";
          word.textContent = token;
          return word;
        });
        part.replaceChildren(...nodes);
      }
      return [...part.querySelectorAll(".sc-word")];
    });
    sayHighlighted(src, words, words.length === cues.length ? cues : null, done);
  }
  SlideModules.SENTENCE_COMPLETE = {
    mount(host, slide){
      const d = slide.data;
      const wrap = document.createElement("div");
      wrap.className = "sc-stage";
      wrap.innerHTML =
        '<div class="sc-scene">' + imgOrEmoji(d.scene_img, d.scene_emoji, "sc-img", "sc-emoji") + "</div>" +
        '<div class="sc-right">' +
          '<div class="sc-card">' +
            '<span class="ink-glyph sc-pre">' + d.sentence_pre + "</span>" +
            '<span class="sc-blank dd-zone"></span>' +
            '<span class="ink-glyph sc-post">' + d.sentence_post + "</span>" +
          "</div>" +
          '<div class="sc-opts"></div>' +
        "</div>";
      host.appendChild(wrap);

      const optRow = wrap.querySelector(".sc-opts");
      const blank = wrap.querySelector(".sc-blank");
      const card = wrap.querySelector(".sc-card");
      const scene = wrap.querySelector(".sc-scene");

      d.options.forEach(o => {
        const b = document.createElement("div");
        b.className = "sc-opt";
        b.dataset.word = o.word;
        if(o.audio) b.dataset.audio = o.audio;
        /* the WHOLE SENTENCE with this option in the blank. Hint 2 on this screen reads all
           three — the SME's stated exception, because this screen tests meaning, not the matra.
           Without it the rung plays three nulls and the child hears silence where the compare is. */
        if(o.sent) b.dataset.sent = o.sent;
        b.innerHTML = imgOrEmoji(o.img, o.emoji, "sc-optpic", "sc-optemoji") +
                      '<span class="sc-optlbl">' + o.word + "</span>";
        optRow.appendChild(b);
      });

      state.ownsAudio = true;
      state.replayAudio = ()=> say(A(slide, "prompt"), ()=>{});
      setNavActive(false);
      const rightOpt = ()=> [...optRow.children].find(x => x.dataset.word === d.answer);
      const hints = makeHints(slide, {
        host:  host,
        /* SME: "Use ONE wrong-attempt counter for this sentence blank. Switching between बैल and
           पैन must not reset the counter." */
        scope: ()=> "_",
        shake: (k, el)=>{ if(!el) return;
          el.classList.remove("sc-shake"); void el.offsetWidth; el.classList.add("sc-shake");
          setTimeout(()=> el.classList.remove("sc-shake"), 520); },

        /* HINT 2 — the sentence-completion EXCEPTION, and the notes say why: this screen tests
           meaning, so the hint reads the whole sentence with each option PREVIEWED in the blank,
           and highlights the matching detail in the scene. The preview is neutral — no success
           feedback — and the blank is emptied again afterwards. */
        hint2: (k, t, done)=> {
          scene.classList.add("sc-scenehl");
          sequence([...optRow.children].map(el => ({ clip: clip(el.dataset.sent), el: el })),
            (it)=>{
              blank.innerHTML = '<span class="ink-glyph sc-preview">' + it.el.dataset.word + "</span>";
              it.el.classList.add("is-reading");
            },
            ()=>{
              blank.innerHTML = "";                       // "restore the empty blank"
              scene.classList.remove("sc-scenehl");
              say(A(slide, "hint2"), done);
            });
        },

        /* HINT 3 — glow the answer and the blank, lock the other two, and wait.
           "Do not fill the blank automatically." */
        reveal: (k, t, done)=> {
          const r = rightOpt();
          [...optRow.children].forEach(x => x.classList.toggle("is-frozen", x !== r));
          if(r) r.classList.add("is-nudge");
          blank.classList.add("is-nudge");
          if(r) revealHand(r, slide);
          say(A(slide, "hint3") || A(slide, "hint2"), done);
        },
        idle:  ()=> pulseIdle(optRow)
      });

      const settle = (el)=>{
        state.locked = true;
        blank.classList.remove("is-nudge");
        blank.classList.add("filled");
        blank.innerHTML = '<span class="sc-fill">' + d.answer + "</span>";
        hlWord(blank.querySelector(".sc-fill"), d.matra, { glow:true });
        el.classList.remove("is-nudge", "is-reading");
        el.classList.add("is-correct");
        /* the right word is chosen: the other options are greyed out and can no longer be tapped */
        [...optRow.children].forEach(x => { if(x !== el){ x.classList.remove("is-nudge", "is-reading"); x.classList.add("is-frozen"); x.setAttribute("aria-disabled", "true"); } });
        card.classList.add("sc-done");
        if(typeof sfxCorrect === "function") sfxCorrect();
        if(typeof confettiCannon === "function") confettiCannon();
        if(typeof setSwMood === "function") setSwMood("celebrate");
        if(typeof stopNudge === "function") stopNudge();
        SwiftPAL.emit("sentence_complete", {
          slide_id: slide.id, phase: slide.phase, value: true,
          first_try: hints.total() === 0, attempts: hints.total() + 1,
          latency_ms: Date.now() - state.slideStart
        });
        hints.stop();
        const unlock = ()=>{ setNavActive(true);
          $("navBtn").onclick = ()=> completeSlide(hints.total() === 0); };
        const sentence = clip(el.dataset.sent);
        const praise = hints.revealed() ? null : A(slide, "correct");
        if(sentence){
          const read = done=> readCompletedSentence(card, sentence, SENTENCE_ANSWER_CUES[slide.id], done);
          state.replayAudio = ()=> read(unlock);
          if(praise) say(praise, ()=> read(unlock));
          else read(unlock);
        } else if(praise) say(praise, unlock);
        else setTimeout(unlock, 900);
      };

      /* DRAG, NOT TAP. The SME's note is explicit in two places — «the option card SNAPS INTO
         the blank space» and, on a miss, «option RETURNS TO ITS ORIGINAL POSITION». Neither
         sentence means anything for a tap. It also keeps the gesture consistent with every
         other card in the lesson. Tapping a card still SPEAKS it, which is how a child who
         cannot yet read `पैन` tells the options apart. */
      /* A picture can be tapped or dragged into the sentence as soon as practice opens. */
      if(d.tap_fill){
        wrap.classList.add("sc-tapfill");
        let armed = false;
        state.replayAudio = ()=> say(A(slide, "prompt"));
        const canAnswer = ()=> armed && wrap.isConnected && !state.locked &&
          !state.revealing && !host.classList.contains("hint-locked");
        const dropOnSentence = (x,y,tile)=>{
          if(!canAnswer()) return null;
          const r = card.getBoundingClientRect();
          if(x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return blank;
          const b = blank.getBoundingClientRect();
          const centerX = (b.left + b.right) / 2, centerY = (b.top + b.bottom) / 2;
          return centerX >= tile.left && centerX <= tile.right &&
            centerY >= tile.top && centerY <= tile.bottom ? blank : null;
        };
        [...optRow.children].forEach(el => {
          el.classList.add("sc-tap");
          el.querySelectorAll("img").forEach(img=>{ img.draggable = false; });
          el.dataset.nudgeEdge = "1";
          el.tabIndex = 0;
          el.setAttribute("role", "button");
          const choose = ()=>{
            if(!canAnswer()) return;
            if(hints.revealed() && el !== rightOpt()){
              el.classList.remove("sc-shake"); void el.offsetWidth; el.classList.add("sc-shake"); return; }
            if(isPlaying) stopAudio();
            hints.touch();
            if(typeof sfxTap === "function") sfxTap();
            if(el.dataset.word === d.answer){ settle(el); return; }
            hints.wrong("_", el);
          };
          makeDraggable(el, zone=>{ if(zone === blank) choose(); }, {
            pointer: true,
            hitTest: dropOnSentence,
            canPick: e=> canAnswer() && e.isPrimary !== false &&
              (e.pointerType === "touch" || e.button === undefined || e.button === 0),
            onPick: ()=>{ if(isPlaying) stopAudio(); },
            onTap: choose
          });
          // The pointer gesture handles taps as well as drops. A semantic click still works.
          el.onclick = e=>{ if(e.detail === 0) choose(); };
          el.onkeydown = e=>{
            if(e.key === "Enter" || e.key === " "){
              e.preventDefault();
              if(!e.repeat) choose();
            }
          };
        });
        const readPractice = ()=>{
          armed = true;
          hints.arm();
          if($("promptText")) $("promptText").textContent = slide.prompt_hi || "";   // [S01r9m] back from the demo's instruction
          state.replayAudio = ()=> say(A(slide, "prompt"));
          say(A(slide, "prompt"));
        };
        if(d.demo){
          const demo = wrap.cloneNode(true);
          const target = [...demo.querySelectorAll(".sc-opt")].find(el => el.dataset.word === d.demo.answer);
          if(!target){ readPractice(); return; }
          const box = demo.querySelector(".sc-blank");
          const demoCard = demo.querySelector(".sc-card");
          demo.inert = true;
          demo.classList.add("sc-demo");
          demo.querySelectorAll(".sc-opt").forEach(option=>{
            const replacement = d.demo.replacements?.[option.dataset.word];
            if(!replacement) return;
            option.dataset.word = replacement.word;
            option.innerHTML = imgOrEmoji(replacement.img, replacement.emoji, "sc-optpic", "sc-optemoji") +
              '<span class="sc-optlbl">' + replacement.word + "</span>";
          });
          demo.querySelector(".sc-pre").textContent = d.demo.pre;
          demo.querySelector(".sc-post").textContent = d.demo.post;
          demo.querySelector(".sc-scene").innerHTML = imgOrEmoji(d.demo.img, null, "sc-img", "sc-emoji");
          wrap.hidden = true;
          wrap.before(demo);
          state.demoRunning = true;
          const glide = (el, frames)=> matchMedia("(prefers-reduced-motion: reduce)").matches
            ? Promise.resolve() : el.animate(frames,{duration:380,easing:"ease-in-out"}).finished.catch(()=>{});
          const practice = async ()=>{
            if(!demo.isConnected) return;
            await glide(demo,[{transform:"translateX(0)",opacity:1},{transform:"translateX(-70%)",opacity:0}]);
            if(!demo.isConnected) return;
            demo.remove();
            wrap.hidden = false;
            await glide(wrap,[{transform:"translateX(70%)",opacity:0},{transform:"translateX(0)",opacity:1}]);
            if(!wrap.isConnected) return;
            state.demoRunning = false;
            readPractice();
          };
          const hand = document.createElement("span");
          hand.className = "sc-demo-ghost";
          hand.setAttribute("aria-hidden","true");
          /* [S01r9m] G7 DEMO: THE CHILD DOES IT (SME 15 Dec). "Don't do it automatically for the child. Only
             show a hand nudge for the click; the child does it themselves." The demo still plays its
             intro and question, then the hand points at चाँद and waits for the child's tap - no auto-fill.
             The header carries the demo's own instruction until the practice sentence takes over. */
          if(d.demo.instruction_hi && $("promptText")) $("promptText").textContent = d.demo.instruction_hi;
          sayAll([clip(d.demo.intro), clip(d.demo.question)], ()=>{
            if(!demo.isConnected) return;
            target.classList.add("is-nudge");
            target.append(hand);
            demo.inert = false;
            demo.querySelectorAll(".sc-opt").forEach(o=>{ if(o !== target) o.style.pointerEvents = "none"; });
            target.style.cursor = "pointer";
            /* demoRunning off while it waits: the speaker, the idle reminder and the "VO busy" input lock
               all key off it, and a waiting demo is not busy. */
            state.demoRunning = false;
            const nudge = clip(d.demo.nudge);
            state.replayAudio = ()=> sayAll([clip(d.demo.question), nudge].filter(Boolean));
            let tapped = false;
            const onDemoTap = (e)=>{
              if(tapped || !demo.isConnected || isPlaying) return;
              tapped = true; if(e) e.preventDefault();
              target.removeEventListener("click", onDemoTap);
              target.style.cursor = "";
              state.demoRunning = true;
              demo.inert = true;
              hand.remove();
              target.classList.remove("is-nudge");
              target.classList.add("is-correct");
              demo.querySelectorAll(".sc-opt").forEach(option=>{
                if(option === target) return;
                option.classList.add("is-frozen");
                option.setAttribute("aria-disabled", "true");
              });
              if(typeof sfxTap === "function") sfxTap();
              flyCopy(demo, target.querySelector(".sc-optlbl"), box, d.demo.answer, ()=>{
                if(!demo.isConnected) return;
                box.classList.add("filled");
                const word = document.createElement("span");
                word.className = "sc-fill";
                word.textContent = d.demo.answer;
                box.append(word);
                readCompletedSentence(demoCard, clip(d.demo.recap), d.demo.cues, ()=> setTimeout(practice,720));
              });
            };
            target.addEventListener("click", onDemoTap);
            target.onkeydown = e=>{
              if((e.key === "Enter" || e.key === " ") && !e.repeat) onDemoTap(e);
            };
            if(nudge) say(nudge);
          });
        } else readPractice();
        return;
      }
      [...optRow.children].forEach(el => {
        el.onclick = ()=>{ hints.touch();
          if(!state.locked && !isPlaying && !state.revealing && el.dataset.audio)
            say(clip(el.dataset.audio), ()=>{}); };

        makeDraggable(el, (zone)=>{
          if(state.locked || state.revealing) return;
          if(!zone.classList.contains("sc-blank")) return;
          if(typeof sfxTap === "function") sfxTap();
          el.style.transform = "";
          if(el.dataset.word === d.answer){ settle(el); return; }
          if(hints.revealed()) return;                   // locked by Hint 3

          hints.wrong("_", el);
        });
      });

      say(A(slide, "prompt"), ()=> hints.arm());
    }
  };


