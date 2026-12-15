/* ---------- 2b. xAPI OUTBOUND — XAPI_EVENTS.md, 7 verbs ----------
   ADDITIVE ONLY. Nothing below changes game logic, content, audio, CSS or timings, and the old
   `swiftpal:signal` firehose and `swiftpal:proceed` message are left exactly as they were.

   Every analytics event is ONE statement { verb, object, result, context }, dispatched through the
   platform bridge — SwiftPAL.sendEvent(statement) — with the standalone
   postMessage({type:"swiftpal:xapi", statement}) fallback when no bridge is loaded.

   WHY IT HANGS OFF emit() AND NOT ~77 CALL SITES: emit() is the single choke point every one of this
   engine's internal signals already passes through, so the whole mapping is one function and no
   existing hook point has to be invented, renamed or moved. completeSlide(success) already emits
   `slide_completed` carrying success + attempts, which IS question_answered's result block; the
   ~15 per-mechanic `*_first_try` / `*_correct` signals stay analytics detail, not answer events.

   NOTE (deliberate): this game's internal bus keeps its existing name `SwiftPAL`, so
   `window.SwiftPAL.sendEvent` will normally not resolve and statements go out on the documented
   swiftpal:xapi fallback. The bridge branch is kept first so a host that does provide a real
   sendEvent is used the moment the name is free. */
function _devMode(){
  try{ return new URLSearchParams(location.search).has("dev"); }catch(e){ return false; }
}
function _urlParam(k){
  try{ return new URLSearchParams(location.search).get(k) || null; }catch(e){ return null; }
}
/* PASSIVE = a screen with nothing to answer (teach / story / celebration): it reports screen_viewed.
   Everything else mounts an answerable screen and reports question_started. Read off this engine's
   own SlideModules: the types below are the ones whose mount() has no isCorrect and no wrong path
   and only ever calls completeSlide(true). A prefix fallback covers any type not named here. */
var _XAPI_PASSIVE = {
  CELEBRATION:1, INTRO:1, STORY_SCENE:1, SENTENCE_READ:1,
  MEET_LETTER:1, MEET_NUMBER:1, MEET_GENDER:1, MEET_SHAPE:1, MEET_ORDER:1,
  MEET_SEQUENCE:1, MEET_PATTERN:1, MEET_COMPARE:1,
  GENDER_INTRO:1, NUMBER_INTRO:1, SHAPE_INTRO:1, GENDER_EXPLAIN:1,
  PHASE_TRANSITION:1, DEMO_COUNT:1
};
function _isPassive(slide){
  if(!slide) return true;
  var t = slide.type || "";
  if(_XAPI_PASSIVE[t]) return true;
  return /^(MEET_|PHASE_TRANSITION|DEMO_)/.test(t) || /_INTRO$|_EXPLAIN$/.test(t);
}
/* question_format buckets from the spec: mcq | timed_mcq | build | drag | tap_count.
   `template` carries the exact module name for finer analysis, so this is deliberately coarse. */
function _xapiFormat(slide){
  var t = (slide && slide.type) || "";
  if(_isPassive(slide))                            return null;   // a passive screen has no format
  if(/DRAG|MATCH/.test(t))                         return "drag";
  if(/BUILD|PATTERN|SEQUENCE|TRACE|SORT/.test(t))  return "build";
  if(/COUNT|TAP_ALL/.test(t))                      return "tap_count";
  return "mcq";
}
/* the 11 context keys, on EVERY statement. skill_code / lo_code are this book's own stable content
   ids, read from its own CARD — never hardcoded. The journey binding is the HOST's: it launches the
   game with ?context_id=...&journey_id=...&medium=... and those values are echoed straight back out. */
function _xapiContext(slide){
  var s = slide || ((typeof state !== "undefined" && CARD.slides[state.idx]) || null);
  return {
    skill_code: CARD.skill_code,
    lo_code: CARD.lo_code,
    medium: _urlParam("medium") || "hi",
    session_ms: Date.now() - SwiftPAL.startedAt,
    question_id: s ? s.id : null,
    question_index: (typeof state !== "undefined") ? state.idx : null,
    template: s ? s.type : null,
    question_format: _xapiFormat(s),
    phase: s ? s.phase : null,
    context_id: _urlParam("context_id"),
    journey_id: _urlParam("journey_id")
  };
}
function _xapiSend(verb, object, result, slide){
  var st = { verb: verb, object: object || null, context: _xapiContext(slide) };
  if(result) st.result = result;
  try{
    if(window.SwiftPAL && typeof window.SwiftPAL.sendEvent === "function"){
      window.SwiftPAL.sendEvent(st);
    } else {
      window.parent?.postMessage({ type: "swiftpal:xapi", statement: st }, "*");
    }
  }catch(e){ /* telemetry must never break the lesson */ }
  if(_devMode()){ try{ console.log("[xapi]", verb, st); }catch(e){} }
  return st;
}
/* first-try accuracy across every ANSWERED question, 0-1 to 2dp — activity_completed.result.score.
   Derived from the signal buffer rather than a second counter, so it cannot drift from what fired.
   `slide_completed.attempts` counts WRONG taps on that slide, so 0 attempts == right first time. */
function _xapiScore(){
  var byId = {};
  CARD.slides.forEach(function(s){ byId[s.id] = s; });
  var done = SwiftPAL.signals.filter(function(e){
    return e.signal === "slide_completed" && !_isPassive(byId[e.slide_id]);
  });
  if(!done.length) return 0;
  var firstTry = done.filter(function(e){ return e.success && !e.attempts; }).length;
  return Math.round((firstTry / done.length) * 100) / 100;
}
/* option detail for question_answered. This engine answers through several mechanics that share no
   option array (drag, sort, trace, tap-count), and the emit() choke point cannot see the tapped
   option, so ui_index / original_index are carried as explicit nulls rather than invented. */
function _xapiOption(payload){
  return {
    type: "question",
    id: (payload && payload.option_id) || null,
    text: (payload && payload.picked) || null,
    mediaUrl: null,
    ui_index: (payload && payload.ui_index != null) ? payload.ui_index : null,
    original_index: (payload && payload.original_index != null) ? payload.original_index : null
  };
}
var _xapiLaunchedAt = null, _xapiCompleted = false;
function _xapi(name, payload){
  var idx   = (typeof state !== "undefined") ? state.idx : null;
  var slide = (idx !== null && CARD.slides[idx]) || null;
  switch(name){
    case "activity_launched":
      /* the child tapping शुरू करें. One-shot, so a mashed start cannot double-report; a game that is
         opened and abandoned reports nothing. It also starts activity_completed's duration clock. */
      if(_xapiLaunchedAt) break;
      _xapiLaunchedAt = Date.now();
      _xapiSend("activity_launched", { type:"activity", id: CARD.skill_code }, null, slide);
      break;
    case "slide_entered":
      /* ONE of the two mount verbs, decided by whether this screen can be answered. */
      _xapiSend(_isPassive(slide) ? "screen_viewed" : "question_started",
                { type: _isPassive(slide) ? "screen" : "question", id: slide ? slide.id : null },
                null, slide);
      break;
    case "answer_wrong":
      /* an intermediate WRONG tap. answer_wrong is emitted AFTER state.attempts++, so its attempts
         is already 1-based: 1 == the first wrong tap. */
      _xapiSend("question_answered", _xapiOption(payload),
                { score: 0, attempt: payload.attempts || 1, is_correct: false }, slide);
      break;
    case "slide_completed":
      /* the CORRECT tap on an answerable slide — completeSlide(true) is the one path every mechanic
         in this engine takes. Here `attempts` counts the WRONG taps that came first, so the attempt
         number is attempts+1 and score is 1 only when there were none. */
      if(!_isPassive(slide)){
        var wrongs = payload.attempts || 0;
        _xapiSend("question_answered", _xapiOption(payload),
                  { score: (payload.success && wrongs === 0) ? 1 : 0,
                    attempt: wrongs + 1, is_correct: !!payload.success }, slide);
      }
      break;
    case "hint_shown":
      /* hint_used is the BULB, per the spec. This engine emits hint_shown from the bulb's own handler
         with manual:true, and also for the automatic terminal help after two wrong tries — that one
         is not a tap and is deliberately not reported as hint_used. */
      if(payload.manual === true) _xapiSend("hint_used", { type:"hint", id:"bulb" }, null, slide);
      break;
    case "audio_replay":
      /* the header replay chip. `idle_vo_replay` (the inactivity timer repeating the prompt by
         itself) is deliberately NOT mapped — nobody tapped a chip. */
      _xapiSend("audio_replayed",
                { type:"audio", id: payload.key || payload.role || "audio_chip" }, null, slide);
      break;
    case "proceed_next":
      /* activity_completed fires ONLY here. proceed_next is emitted from the आगे बढ़ें button's own
         onclick, which is what satisfies "no longer fires when the celebration appears" —
         `lesson_completed` (which DOES fire on celebration mount) is mapped to nothing on purpose.
         One-shot, because the existing button has no mash guard. */
      if(_xapiCompleted) break;
      _xapiCompleted = true;
      _xapiSend("activity_completed", { type:"activity", id: CARD.skill_code },
                { completed: true, progress: 100, score: _xapiScore(),
                  duration_ms: Date.now() - (_xapiLaunchedAt || SwiftPAL.startedAt) }, slide);
      break;
    default: break;   /* every other internal signal stays internal detail, never a verb */
  }
}

