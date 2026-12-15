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
          say(A(slide, "prompt"));
        };
        if(d.demo){
          const demo = wrap.cloneNode(true);
          const target = [...demo.querySelectorAll(".sc-opt")].find(el => el.dataset.word === d.demo.answer);
          if(!target){ readPractice(); return; }
          const box = demo.querySelector(".sc-blank");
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
          sayAll([clip(d.demo.intro), clip(d.demo.question)], ()=>{
            if(!demo.isConnected) return;
            target.classList.add("is-nudge");
            target.append(hand);
            setTimeout(()=>{
              if(!demo.isConnected) return;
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
                sayHighlighted(clip(d.demo.recap), [word], d.demo.cues, ()=> setTimeout(practice,720));
              });
            },1050);
          });
        } else readPractice();
        return;
      }
