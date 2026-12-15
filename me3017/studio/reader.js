/* OCW self-paced reader 1.3 | Hao Fang
   Shared controls, visual and note pairing, and step links. One reader per course page. */
(() => {
  "use strict";
  const anchor = (hash=location.hash) => {
    const parts = hash.replace(/^#/,"").split("/");
    return {key:parts[0], step:/^\d+$/.test(parts[1]) ? Math.max(1, Number(parts[1])) : 1};
  };
  function typeset(node) {
    if (!window.katex) return node;
    const fragments=[];
    const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const t=walker.currentNode;
      if(t.data.includes("\\(") && !t.parentElement?.closest(".katex,.ocw-math,pre,code,textarea,option,script,style")) fragments.push(t);
    }
    for(const t of fragments){
      const result=document.createDocumentFragment();
      let end=0;
      for(const m of t.data.matchAll(/\\\((.+?)\\\)/gs)){
        result.append(t.data.slice(end,m.index));
        const span=document.createElement("span");
        span.className="ocw-math";
        try{
          katex.render(m[1],span,{displayMode:false,output:"htmlAndMathml",throwOnError:true,strict:"ignore",trust:false});
          result.append(span);
        }catch{
          result.append(m[1]);
        }
        end=m.index+m[0].length;
      }
      if(end){result.append(t.data.slice(end));t.replaceWith(result);}
    }
    return node;
  }
  function text(node,value){
    node.textContent=value;
    return typeset(node);
  }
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
  <div class="step-copy" id="reader-copy">
    <p id="step-focus" aria-live="polite" aria-atomic="true" hidden></p>
    <div class="step-links"><details id="step-detail"><summary>More detail</summary>
    <p id="step-note" aria-live="polite" aria-atomic="true"></p>
    </details>
    <label id="dock-label" hidden><input id="notes-below" type="checkbox">Notes below</label></div>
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
    // Measure the actual text in the current font before accepting a paper rectangle.
    const box=get("step-focus"), detail=get("step-detail"), dock=get("notes-below");
    const shell=get("step-canvas"), copyArea=get("reader-copy");
    let showing=null, lastPos=null;
    try {dock.checked=localStorage.getItem("ocw-notes-below")==="yes";}catch{}
    const limit=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
    function arrange(){
      if(!showing || reader.hidden || !row || reader.getAttribute("aria-busy")==="true")return;
      const {at,ok,anchor}=showing;
      box.classList.remove("on-board");
      box.removeAttribute("style");
      box.removeAttribute("data-side");
      const img=get("board");
      const width=img.clientWidth, height=img.clientHeight;
      const unit=Math.min(width/160,height/90);
      const safe=ok && !dock.checked && Array.isArray(anchor) && anchor.length>2 &&
        shell.clientWidth>=535 && width<=shell.clientWidth+1 && unit*160>=525;
      reader.classList.toggle("can-place",ok && shell.clientWidth>=535 && width<=shell.clientWidth+1);
      if(!safe){lastPos=null;return;}
      const [tx,ty,...areas]=anchor;
      const nextAnchor = row.anchors[at];
      const nextAreas = nextAnchor && Math.hypot(tx-nextAnchor[0],ty-nextAnchor[1])<32 ? nextAnchor.slice(2) : [];
      const frame=img.getBoundingClientRect(), origin=reader.getBoundingClientRect();
      const originX=frame.left-origin.left-reader.clientLeft+(width-unit*160)/2;
      const originY=frame.top-origin.top-reader.clientTop+(height-unit*90)/2;
      const link=lastPos && lastPos.key===row.key && Math.abs(lastPos.at-at)<=1 && Math.abs(lastPos.unit-unit)<.03;
      const sizes=new Map();
      let best=null;
      box.classList.add("on-board");
      box.style.visibility="hidden";
      box.style.left="0px";box.style.top="0px";
      const font=parseFloat(getComputedStyle(box).fontSize);
      const ideal=limit(unit*60,15*font,23*font);
      function measure(px){
        px=Math.floor(px);
        if(!sizes.has(px)){
          box.style.width=px+"px";
          const rect=box.getBoundingClientRect();
          sizes.set(px,[rect.width/unit,rect.height/unit,box.scrollWidth>box.clientWidth+1]);
        }
        return sizes.get(px);
      }
      for(const area of areas){
        const [a,b,c,d]=area;
        if(a<0 || c>160 || b<0 || d>90 || c<=a || d<=b)continue;
        const max=(c-a)*unit-2;
        if(max<10.8*font || (d-b)*unit<2.1*font)continue;
        const widths=[Math.min(ideal,max),Math.min(max,25.5*font),Math.min(max,ideal*.79)];
        if(link && lastPos.w*unit<=max)widths.unshift(lastPos.w*unit);
        for(const px of new Set(widths.map(Math.floor))){
          if(px<10.8*font)continue;
          const [w,h,overflow]=measure(px);
          if(overflow || h>d-b-.3 || w>c-a-.25 || h>31)continue;
          const x0=a+.12,x1=c-w-.12,y0=b+.12,y1=d-h-.12;
          function consider(x,y){
            x=limit(x,x0,x1);y=limit(y,y0,y1);
            const nearX=limit(tx,x,x+w), nearY=limit(ty,y,y+h);
            const gap=Math.hypot(tx-nearX,ty-nearY);
            if(gap>47)return;
            const dx=tx-x-w/2, dy=ty-y-h/2;
            let cost=gap+Math.abs(px-ideal)/unit*.16+Math.abs(h-16)*.32+
                .20*Math.min(Math.abs(dx),Math.abs(dy))+.10*Math.hypot(dx,dy);
            if(nextAreas.length && !nextAreas.some(([u,v,r,s])=>x>=u && y>=v && x+w<=r && y+h<=s))cost+=9;
            if(link){
              const drift=Math.hypot(x-lastPos.x,y-lastPos.y);
              cost+=Math.min(18,drift*.75)+Math.abs(w-lastPos.w)*.13;
            }
            if(!best || cost<best.cost)best={cost,x,y,w,h,px,at,unit,key:row.key,dx,dy};
          }
          consider(tx-w/2,ty-h/2);
          if(link)consider(lastPos.x,lastPos.y);
        }
      }
      if(!best){
        box.classList.remove("on-board");box.removeAttribute("style");
        lastPos=null;return;
      }
      const {x,y,w,h,dx,dy,px}=best;
      box.style.width=px+"px";
      box.style.left=(originX+x*unit)+"px";
      box.style.top=(originY+y*unit)+"px";
      box.dataset.side=Math.abs(dx/w)>Math.abs(dy/h)?(dx>0?"right":"left"):(dy>0?"bottom":"top");
      box.style.visibility="visible";
      if(box.scrollWidth>box.clientWidth+1 || box.scrollHeight>box.clientHeight+1 || box.getBoundingClientRect().height>h*unit+1){
        box.classList.remove("on-board");box.removeAttribute("style");box.removeAttribute("data-side");lastPos=null;return;
      }
      lastPos=best;
    }
    function setFocus(n,ok){
      const note=row.focus?.[n-1];
      box.hidden=!note;
      copyArea.classList.toggle("has-callout",!!note);
      get("dock-label").hidden=!note;
      detail.querySelector("summary").hidden=!note;
      if(!note){
        showing=null;detail.open=true;lastPos=null;return;
      }
      if(!showing)detail.open=false;
      showing={at:n,ok,anchor:row.anchors?.[n-1]};
      text(box,note);
      arrange();
    }
    dock.addEventListener("change",()=>{
      try {localStorage.setItem("ocw-notes-below",dock.checked?"yes":"no");}catch{}
      arrange();
    });
    const refresh=()=>{if(showing)arrange();};
    new ResizeObserver(refresh).observe(shell);
    if(document.fonts){
      document.fonts.ready.then(refresh);
      // New glyphs, including radicals and large operators, can load a later font.
      document.fonts.addEventListener?.("loadingdone",refresh);
    }
    function focusBoard(){
      reader.focus({preventScroll:true});
      reader.scrollIntoView({block:"start",behavior:"instant"});
    }
    function zoom(on){
      expanded=on;
      document.body.classList.toggle("ocw-reader-wide",on);
      wide.setAttribute("aria-pressed",String(on));
      wide.textContent=on ? "Restore" : "Expand";
      if(onExpand)onExpand(on);refresh();
    }
    // Two distinct, completed taps must start on the same edge. An auto-repeat
    // or the press that lands on the last slide never arms a transfer.
    let edge=null;
    const clearEdge=()=>{edge=null;};
    window.addEventListener("blur",clearEdge);
    document.addEventListener("visibilitychange",clearEdge);
    document.addEventListener("pointerdown",clearEdge,true);
    document.addEventListener("focusin",clearEdge);
    document.addEventListener("keyup",e=>{
      if(edge && e.key===edge.key)edge.released=true;
    },true);
    function show(n){
      clearEdge();
      if(!row)return;
      const all=row.notes.length;
      n=Math.max(1,Math.min(all,Math.floor(Number(n))||1));
      step=n;
      const id=++ticket;
      const section = row.chapters.reduce((i,c,k)=>c.step<=n?k:i,0);
      const path = row.stepPath ? row.stepPath(n) : "#" + row.key + "/" + n;
      const question = n===1 && row.question;
      if (row.question) {
        shell.hidden=!!question;
        row.question.hidden=!question;
        if (question) {
          shell.before(row.question);
          copyArea.hidden=true;
        }
      }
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
        if (row.question) copyArea.hidden=!!question;
        if(question){
          get("board").style.visibility="hidden";
        }else if(ok){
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
        text(copy,row.notes[n-1]);
        jump.href=path;
        jump.textContent="Copy step link";
        get("step-hint").textContent=n<all ? "Use the ← and → keys to move between steps." : row.hint || "Try the practice questions below before moving on.";
        try { history.replaceState(history.state,"",path); } catch {}
        if(n===1 && row.previous)get("step-hint").textContent="Double-tap ← to go back. Use → for the next step.";
        if(n===all && row.next)get("step-hint").textContent="Double-tap → to continue to "+row.next+".";
        reader.setAttribute("aria-busy","false");
        setFocus(n,ok);
        if(onChange)onChange({key:row.key,step:n,section,ok});
        preload=[];
        for(const i of [n+1,n-1]) if(i>=(row.question?2:1) && i<=all) {
          const cache=new Image();cache.src=row.image(i);preload.push(cache);
        }
      }
      if(question){commit(true);return;}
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
      row?.question?.remove();
      row=lesson;lastPos=null;showing=null;box.hidden=true;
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
      clearEdge();
      row?.question?.remove();
      ticket++;row=null;showing=null;lastPos=null;step=visible=0;preload=[];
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
      const prior=edge;
      clearEdge();
      if(!row || reader.hidden || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.isComposing)return;
      if(e.target.closest('input,textarea,select,video,audio,[contenteditable],form,#practice,.practice,[role="textbox"],[role="slider"],[role="dialog"]'))return;
      if(e.key==="Escape" && expanded){zoom(false);focusBoard();return;}
      if(e.key!=="ArrowLeft" && e.key!=="ArrowRight")return;
      if(window.getSelection()?.isCollapsed===false)return;
      e.preventDefault();
      const delta=e.key==="ArrowRight" ? 1 : -1;
      const atEdge=delta<0 ? step===1 : step===row.notes.length;
      if(!atEdge){
        move(delta);
        return;
      }
      if(e.repeat || visible!==step || (delta<0 && !row.previous))return;
      const now=performance.now();
      if(prior?.released && prior.key===e.key && prior.row===row &&
          prior.step===step && now-prior.when<=400){
        move(delta);
      }else{
        edge={key:e.key,row,step,when:now,released:false};
      }
    });
    return Object.freeze({open,close,show,focus:focusBoard,get step(){return visible;}});
  }
  window.OCWReader=Object.freeze({mount,anchor,text,typeset,version:"1.3"});
})();
