/* OCW self-paced reader 1.0 | Hao Fang
   Shared controls, visual and note pairing, and step links. One reader per course page. */
(() => {
  "use strict";
  const anchor = (hash=location.hash) => {
    const parts = hash.replace(/^#/,"").split("/");
    return {key:parts[0], step:/^\d+$/.test(parts[1]) ? Math.max(1, Number(parts[1])) : 1};
  };
  function mount(host, {onBoundary, onChange, onExpand}={}) {
    if (typeof host==="string") host=document.querySelector(host);
    if(!host || document.getElementById("ocw-reader")) throw Error("OCW reader needs a unique host.");
    host.innerHTML = `
<section id="ocw-reader" tabindex="-1" aria-label="Step-by-step lecture" hidden>
  <div class="step-top">
    <span id="step-tag"></span>
    <select id="step-section" aria-label="Jump to a section"></select>
    <button id="expand-board" type="button" aria-pressed="false">Expand</button>
  </div>
  <div id="step-canvas"><img width="1920" height="1080" id="board" alt=""></div>
  <div id="step-warning" role="alert" hidden>Couldn’t load this step. <button type="button" id="retry-board">Retry</button> <span id="step-or">or</span> <a id="fallback-board" href="#">open the PDF</a>.</div>
  <div class="step-controls">
    <button id="step-prev" type="button" aria-keyshortcuts="ArrowLeft">← Back</button>
    <div class="step-position">
      <span id="step-count"></span>
      <input id="step-range" type="range" min="1" value="1" step="1" aria-label="Go to step">
    </div>
    <button id="step-next" type="button" aria-keyshortcuts="ArrowRight">Next →</button>
  </div>
  <div class="step-copy">
    <p id="step-note" aria-live="polite" aria-atomic="true"></p>
    <div class="step-extras">
      <span id="step-hint">Use the ← and → keys to move between steps.</span>
      <a id="step-link" href="#">Copy step link</a>
    </div>
  </div>
</section>
    `;
    const get = id => host.querySelector("#" + id);
    const reader = get("ocw-reader"), picker = get("step-section"), slider = get("step-range");
    const prev = get("step-prev"), next = get("step-next"), wide = get("expand-board");
    const jump = get("step-link"), copy = get("step-note"), error = get("step-warning");
    let row = null, step = 0, visible = 0, ticket = 0, expanded = false;
    let preload = [];
    function focusBoard(){
      reader.focus({preventScroll:true});
      reader.scrollIntoView({block:"start",behavior:"instant"});
    }
    function zoom(on){
      expanded=on;
      document.body.classList.toggle("ocw-reader-wide",on);
      wide.setAttribute("aria-pressed",String(on));
      wide.textContent=on ? "Restore" : "Expand";
      if(onExpand)onExpand(on);
    }
    function show(n){
      if(!row)return;
      const all=row.notes.length;
      n=Math.max(1,Math.min(all,Math.floor(Number(n))||1));
      step=n;
      const id=++ticket;
      const section = row.chapters.reduce((i,c,k)=>c.step<=n?k:i,0);
      const path = "#" + row.key + "/" + n;
      slider.value=String(n);
      slider.setAttribute("aria-valuetext","Step "+n+" of "+all);
      picker.value=String(row.chapters[section].step);
      error.hidden=true;
      reader.setAttribute("aria-busy","true");
      prev.disabled=n===1 && !row.previous;
      prev.textContent=n===1 && row.previous ? "← "+row.previous : "← Back";
      next.textContent=n!==all ? "Next →" : row.next ? row.next+" →" : row.end || "Practice";
      const img = new Image();
      function commit(ok){
        if (id!==ticket || !row)return;
        if(ok){
          img.id="board";
          img.alt=row.title+", step "+n+". "+row.chapters[section].label;
          img.width=1920;img.height=1080;
          get("board").replaceWith(img);
        }else{
          get("board").style.visibility="hidden";
          const fb=get("fallback-board");
          fb.hidden=!row.pdf;
          get("step-or").hidden=!row.pdf;
          if(row.pdf)fb.href=row.pdf.split("#")[0]+"#page="+n;
          error.hidden=false;
        }
        visible=n;
        get("step-count").textContent="Step "+n+" / "+all;
        copy.textContent=row.notes[n-1];
        jump.href=path;
        jump.textContent="Copy step link";
        get("step-hint").textContent=n<all ? "Use the ← and → keys to move between steps." : row.hint || "Try the practice questions below before moving on.";
        try { history.replaceState(history.state,"",path); } catch {}
        reader.setAttribute("aria-busy","false");
        if(onChange)onChange({key:row.key,step:n,section,ok});
        preload=[];
        for(const i of [n+1,n-1]) if(i>=1 && i<=all) {
          const cache=new Image();cache.src=row.image(i);preload.push(cache);
        }
      }
      img.onload=async()=>{
        if(id!==ticket)return;
        try {await img.decode();}catch{if(!img.naturalWidth)return commit(false);}
        commit(true);
      };
      img.onerror=()=>commit(false);
      img.src=row.image(n);
    }
    function open(lesson,n=1){
      if(!lesson?.notes?.length || lesson.chapters?.[0]?.step!==1 || typeof lesson.image!=="function" ||
         !/^[\w.-]+$/.test(lesson.key)) throw Error("Check lesson data for OCW reader.");
      if(row?.key===lesson.key){show(n);return;}
      row=lesson;
      visible=0;
      get("board").style.visibility="hidden";
      get("step-count").textContent="";
      copy.textContent="";
      get("step-tag").textContent=row.label;
      picker.replaceChildren(...row.chapters.map(c=>new Option(c.label,String(c.step))));
      slider.max=String(row.notes.length);
      get("step-canvas").scrollLeft=0;
      reader.hidden=false;
      show(n);
    }
    function close(){
      ticket++;row=null;step=visible=0;preload=[];
      reader.hidden=true;
      if(expanded)zoom(false);
    }
    function move(delta){
      if(!row)return;
      const dest=step+delta;
      if(dest>=1 && dest<=row.notes.length)show(dest);
      else if(onBoundary && visible===step && (delta>0 || row.previous))onBoundary(delta,row.key);
    }
    wide.addEventListener("click",()=>{zoom(!expanded);focusBoard();});
    get("retry-board").addEventListener("click",()=>show(step));
    prev.addEventListener("click",()=>move(-1));
    next.addEventListener("click",()=>move(1));
    picker.addEventListener("change",()=>{show(picker.value);reader.focus({preventScroll:true});});
    slider.addEventListener("input",()=>show(slider.value));
    slider.addEventListener("change",()=>{if(slider.matches(":focus-visible"))return;slider.blur();});
    jump.addEventListener("click",async e=>{
      if(e.altKey || e.ctrlKey || e.metaKey || e.shiftKey)return;
      e.preventDefault();
      const url=jump.href;
      try {
        await navigator.clipboard.writeText(url);
        if(jump.href===url)jump.textContent="Link copied";
        setTimeout(()=>{if(jump.href===url)jump.textContent="Copy step link";},1800);
      } catch {
        if(jump.href===url)jump.textContent="Copy the address above";
      }
    });
    document.addEventListener("keydown",e=>{
      if(!row || reader.hidden || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.isComposing)return;
      if(e.target.closest('input,textarea,select,video,audio,[contenteditable],form,#practice,.practice,[role="textbox"],[role="slider"],[role="dialog"]'))return;
      if(e.key==="Escape" && expanded){zoom(false);focusBoard();return;}
      if(e.key!=="ArrowLeft" && e.key!=="ArrowRight")return;
      if(window.getSelection()?.isCollapsed===false)return;
      e.preventDefault();
      if(!e.repeat || (step>1 && step<row.notes.length))move(e.key==="ArrowRight"?1:-1);
    });
    return Object.freeze({open,close,show,focus:focusBoard,get step(){return visible;}});
  }
  window.OCWReader=Object.freeze({mount,anchor,version:"1.0"});
})();
