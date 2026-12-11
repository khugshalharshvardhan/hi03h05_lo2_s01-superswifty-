      /* Options are live as soon as practice arrives. A child's tap can interrupt the read-in. */
      if(d.tap_fill){
        let armed = false, readingPractice = false;
        const canRead = ()=> readingPractice && wrap.isConnected;
        const whileReading = (next)=> ()=>{ if(canRead()) next(); };
        const cancelRead = ()=>{
          readingPractice = false;
          optRow.querySelectorAll(".is-reading").forEach(el => el.classList.remove("is-reading"));
          if(isPlaying) stopAudio();
        };
        state.replayAudio = ()=>{
          cancelRead();
          say(A(slide, "prompt"));
        };
        [...optRow.children].forEach(el => {
          el.classList.add("sc-tap");
          el.onclick = ()=>{
            if(!armed || state.locked || state.revealing || host.classList.contains("hint-locked")) return;
            if(hints.revealed() && el !== rightOpt()){
              el.classList.remove("sc-shake"); void el.offsetWidth; el.classList.add("sc-shake"); return; }
            cancelRead();
            hints.touch();
            if(typeof sfxTap === "function") sfxTap();
            if(el.dataset.word === d.answer){ settle(el); return; }
            hints.wrong("_", el);
          };
        });
        const readOpts = ()=> liveSeq([...optRow.children].map(el => ({ clip: clip(el.dataset.audio), el: el })),
          (it)=> it.el.classList.add("is-reading"), ()=>{ readingPractice = false; }, canRead);
        const readPractice = ()=>{
          armed = readingPractice = true;
          hints.arm();
          say(A(slide, "prompt"), whileReading(()=> say(A(slide, "line_pre"),
            whileReading(()=> setTimeout(whileReading(()=> say(A(slide, "line_post"),
              whileReading(readOpts))), 650)))));
        };
        if(d.demo){
          const demo = wrap.cloneNode(true);
          const target = [...demo.querySelectorAll(".sc-opt")].find(el => el.dataset.word === d.demo.answer);
          if(!target){ readPractice(); return; }
          const box = demo.querySelector(".sc-blank");
          demo.inert = true;
          demo.classList.add("sc-demo");
          demo.querySelector(".sc-pre").textContent = d.demo.pre;
          demo.querySelector(".sc-post").textContent = d.demo.post;
          demo.querySelector(".sc-scene").innerHTML = imgOrEmoji(d.demo.img, null, "sc-img", "sc-emoji");
          const label = document.createElement("div");
          label.className = "sc-demo-label";
          label.textContent = "देखिए";
          demo.querySelector(".sc-right").prepend(label);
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
          setTimeout(()=>{
            if(!demo.isConnected) return;
            target.classList.add("is-nudge");
            target.append(hand);
            setTimeout(()=>{
              if(!demo.isConnected) return;
              hand.remove();
              target.classList.remove("is-nudge");
              target.classList.add("is-correct");
              box.classList.add("filled");
              const word = document.createElement("span");
              word.className = "sc-fill";
              word.textContent = d.demo.answer;
              box.append(word);
              if(typeof sfxTap === "function") sfxTap();
              sayHighlighted(clip(target.dataset.audio), [word], [0], ()=> setTimeout(practice,720));
            },950);
          },900);
        } else readPractice();
        return;
      }
