/* ME 3345 • Local-only practice state and a timed question-only mode. */
(()=>{
  "use strict";
  const $=id=>document.getElementById(id), qs=window.heatQuestions, all=Object.keys(qs);
  const groups=Array.from({length:6},(_,i)=>all.filter(k=>qs[k].slot===i));
  const keys=groups.map(g=>g[0]),slot=k=>qs[k].slot;
  const topic=["Concepts","External flow","Internal flow","Radiation","Conduction","Mixed modes"];
  const max=k=>qs[k].points.reduce((a,b)=>a+b,0), tag=k=>"M"+(slot(k)+1)+String.fromCharCode(65+qs[k].variant);
  const path=k=>"#"+k+"/1", current=()=>keys.find(k=>k===OCWReader.anchor().key)||keys[0];
  const el=(t,s)=>{const n=document.createElement(t);if(s!==undefined)n.textContent=s;return n;};
  const link=(title,url)=>{const a=el("a",title);a.href=url;return a;};
  const action=(t,fn)=>{const b=el("button",t);b.type="button";b.onclick=fn;return b;};
  
  const storage="ocw.me3345.mock.1",fresh=()=>({answers:{},checked:{},end:0,finished:false});
  let state=fresh(),active="",stage=0,formMode=null;
  function ephemeral(){$("saved").textContent="Storage unavailable. This attempt lasts until you leave the page.";}
  try{const saved=JSON.parse(localStorage.getItem(storage));if(saved?.answers&&saved?.checked)state=saved;}catch{ephemeral();}
  function save(){try{localStorage.setItem(storage,JSON.stringify(state));}catch{ephemeral();}}
  const questionKey=()=>OCWReader.anchor().key;
  const variantName=k=>tag(k)+" · "+qs[k].short;
  function selectOptions(i,selected){
    const b=el("select");b.setAttribute("aria-label","M"+(i+1)+" "+topic[i]+" variant");
    groups[i].forEach(k=>b.add(new Option(variantName(k),k)));
    b.value=selected;
    b.onchange=()=>{if(!state.end)jump(b.value);};
    return b;
  }
  // Older six-question attempts have no selection array. Restore their original keys.
  keys.forEach((k,i)=>{if(groups[i].includes(state.paper?.[i]))keys[i]=state.paper[i];});
  function sync(){
    const k=questionKey();
    if(!state.end && all.includes(k))keys[slot(k)]=k;
    state.paper=keys.slice(); save();
    const menu=$("jump"), list=$("paper-list");
    menu.replaceChildren();list.replaceChildren();
    keys.forEach((id,i)=>{
      const a=link(tag(id),path(id));a.append(el("small",max(id)+" pts"));
      a.setAttribute("aria-label",variantName(id)+", "+max(id)+" points");
      if(id===(all.includes(k)?k:keys[0]))a.setAttribute("aria-current","page");
      menu.append(a);
      const row=el("label",topic[i]);row.append(selectOptions(i,id));list.append(row);
    });
    $("paper-title").textContent="Choose questions · "+keys.filter(k=>qs[k].variant>0).length+" of 6 changed";
  }
  function shortcuts(k){
    const header=$("attempt").querySelector(".q-title");
    if(!header)return;
    header.querySelector(".active-variant")?.remove();
    const head=$("question-heading");head.textContent=variantName(k);
    if(!state.end){
      const pick=selectOptions(slot(k),k);pick.className="active-variant";
      head.after(pick);
    }
  }
  function entries(k){return state.answers[k]||(state.answers[k]={});}
  function filled(k,i){const v=entries(k)[i];return v!==undefined&&v!=="";}
  function correct(k,i){
    if(!filled(k,i))return false;
    const v=Number(entries(k)[i]), n=qs[k].checks[i][2];
    return slot(k)===0?v===n:Math.abs(v-n)<=Math.abs(n)*.01;
  }
  function progress(){
    const box=$("progress");box.replaceChildren();
    let count=0,got=0,checked=0;
    keys.forEach((k,j)=>{
      const q=qs[k],row=el("div");row.className="mrow";
      const n=q.checks.filter((_,i)=>filled(k,i)).length,total=q.checks.length;
      if(n===total)count++;
      row.append(link(tag(k)+" · "+max(k)+" pts",path(k)),el("span",n+" / "+total+" entered"),el("small",q.short));
      if(state.checked[k]&&!state.end){
        const right=q.checks.filter((_,i)=>correct(k,i)).length;
        got+=right;checked+=total;
        const msg=el("small",right+" / "+total+" checks correct");
        if(right<total)msg.append(" · ",link("Try a variant",path(groups[j][(q.variant+1)%groups[j].length])));
        row.append(msg);
      }
      box.append(row);
    });
    $("status").textContent=checked?got+" / "+checked+" checked results correct. These checks are separate from method marks.":state.finished?"Time stopped. Check results or open each step to review your working.":count?count+" of 6 questions filled.":"Study at your own pace, or start a question-only run. Save 5 minutes for checks.";
  }
  function changed(k,i,value){
    entries(k)[i]=value;delete state.checked[k];save();
    for(const o of document.querySelectorAll("#attempt output,#answers output"))o.textContent="";
    progress();
  }
  function assess(k){
    if(state.end)return;
    state.checked[k]=true;save();feedback(k);progress();
  }
  function feedback(k){
    if(!state.checked[k]||state.end)return;
    qs[k].checks.forEach((c,i)=>{
      const out=$("result-"+i);if(!out)return;
      out.textContent=correct(k,i)?"Correct":filled(k,i)?"Recheck · see worked steps":"Unanswered";
    });
  }
  function choices(k){
    const list=document.querySelectorAll("#attempt li");
    qs[k].checks.forEach(([letter,options],i)=>{
      const group=el("div");group.className="options";group.setAttribute("role","radiogroup");
      group.setAttribute("aria-label","Part "+letter);
      options.forEach((s,j)=>{
        const opt=el("label"),r=el("input");r.type="radio";r.name="part"+i;r.value=j;
        r.checked=String(entries(k)[i])===String(j);
        r.onchange=()=>changed(k,i,r.value);
        const body=el("span");OCWReader.text(body,String.fromCharCode(65+j)+". "+s);
        opt.append(r,body);group.append(opt);
      });
      const out=el("output");out.id="result-"+i;list[i].append(group,out);
    });
  }
  function confirmAction(title,body,label,fn){
    const d=$("confirm");$("confirm-title").textContent=title;$("confirm-copy").textContent=body;$("accept").textContent=label;
    d.returnValue="";d.onclose=()=>{if(d.returnValue==="ok")fn();};d.showModal();
  }
  function finish(){
    if(!state.end)return;
    state.end=0;state.finished=true;save();mode();
    if($("confirm").open)$("confirm").close("cancel");
    if(active)render(active,stage);
    $("status").textContent="Mock finished. Your answers are saved. Use Check answers and the worked steps to review.";
  }
  const askFinish=()=>confirmAction("Finish the mock?","This stops the timer and unlocks the solutions. Your entries will be kept.","Finish",finish);
  function tick(){
    if(!state.end)return;
    const n=Math.ceil((state.end-Date.now())/1000);
    if(n<=0){finish();return;}
    $("clock").textContent=String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");
  }
  function mode(){
    const timed=!!state.end;
    document.body.classList.toggle("timed",timed);
    if(timed){
      $("attempt")?.querySelector(".active-task")?.classList.remove("active-task");
      if($("problem-pane")){$("problem-pane").removeAttribute("data-part");$("problem-pane").scrollTop=0;}
    }
    $("mode").textContent=timed?"Timed mock":"Practice final";
    $("start").hidden=timed;$("running").hidden=!timed;
    tick();progress();
  }
  function first(){
    if(state.end&&(!keys.includes(OCWReader.anchor().key)||OCWReader.anchor().step!==1))
      history.replaceState(history.state,"",path(keys[qs[questionKey()]?.slot??0]));
    sync();
  }
  function jump(k){
    if(location.hash!==path(k))location.hash=path(k);
    else window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
  function start(){
    formMode=null;
    for(const k of keys){delete state.answers[k];delete state.checked[k];}
    state.paper=keys.slice();state.finished=false;state.end=Date.now()+90*60*1000;
    $("paper-picker").open=false;save();mode();jump(keys[0]);
  }
  $("start").onclick=()=>confirmAction("Start a 90-minute mock?","Clear entries for the six selected variants and start at M1. Other variants keep their answers. Selections lock until you finish. Work on paper. Arrows move between questions. The timer continues if you leave this page.","Start timer",start);
  $("finish").onclick=askFinish;
  $("reset").onclick=()=>confirmAction("Clear your entries?","This clears every variant’s answers and restores the original six questions.","Clear attempt",()=>{formMode=null;state=fresh();groups.forEach((g,i)=>keys[i]=g[0]);save();mode();jump(keys[0]);});
  function render(k,step){
    stage=step;
    if(!state.end)window.heatAtStep?.(k,step);
    if(active===k&&formMode===!!state.end&&$("answers").dataset.key===k&&
      $("attempt").dataset.key===k)return;
    active=k;formMode=!!state.end;shortcuts(k);
    $("answers").dataset.key=k;$("attempt").dataset.key=k;
    const q=qs[k],i=slot(k),box=$("answers");box.replaceChildren();
    for(const a of $("jump").children){if(a.hash===path(k))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");}
    box.hidden=false;
    box.append(el("h3",i===0?"Concept check":"Key results"));
    if(i===0){
      document.querySelectorAll("#attempt .options,#attempt output").forEach(n=>n.remove());
      choices(k);
      box.append(el("p","Choose one response per part above. Keep a sketch of each curve on paper."));
    }else{
      box.append(el("p","Enter results in the displayed units. Keep the full solution on paper. Checks accept 1% relative error."));
      const fields=el("div");fields.className="fields";
      q.checks.forEach(([label,units],j)=>{
        const l=el("label",label+" ("+units+")"),b=el("input");
        b.type="number";b.step="any";b.inputMode="decimal";b.value=entries(k)[j]??"";
        b.setAttribute("aria-label",label+" in "+units);
        b.oninput=()=>changed(k,j,b.value);
        const out=el("output");out.id="result-"+j;l.append(b,out);fields.append(l);
      });box.append(fields);
    }
    const actions=el("div");actions.className="actions";
    if(state.end){
      if(i>0)actions.append(link("← Prior question",path(keys[i-1])));
      const next=i===keys.length-1?action("Finish mock",askFinish):link("Next question →",path(keys[i+1]));
      next.className="primary";actions.append(next);
    }else{
      const check=action("Check answers",()=>{assess(k);if(!i)$("attempt").querySelector("li").scrollIntoView({block:"start"});});check.className="primary";
      actions.append(check);
      if(i<keys.length-1)actions.append(link("Next question →",path(keys[i+1])));
      q.hints.forEach((s,j)=>{const hint=el("details");hint.append(el("summary",j?"Hint 2 · Setup":"Hint 1 · Starting point"),OCWReader.text(el("p"),s));box.append(hint);});
    }
    box.append(actions);feedback(k);progress();
  }
  $("originals").onclick=()=>{
    if(state.end)return;
    groups.forEach((g,i)=>keys[i]=g[0]);jump(keys[0]);
  };
  $("mix").onclick=()=>{
    if(state.end)return;
    groups.forEach((g,i)=>keys[i]=g[(qs[keys[i]].variant+1)%g.length]);
    jump(keys[0]);
  };
  window.addEventListener("keydown",e=>{
    if(!state.end||!["ArrowLeft","ArrowRight"].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.isComposing||e.target.closest('input,select,textarea,form,dialog,[contenteditable]')||!window.getSelection().isCollapsed)return;
    e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
    const n=keys.indexOf(current())+(e.key==="ArrowRight"?1:-1);
    if(keys[n])jump(keys[n]);
  },true);
  window.addEventListener("hashchange",first,true);
  window.addEventListener("pageshow",tick);
  setInterval(tick,1000);
  window.finalReview={render,isTimed:()=>!!state.end,adjacent:(k,d)=>keys[slot(k)+d]};
  if(!location.hash&&keys[0]!==groups[0][0])history.replaceState(history.state,"",path(keys[0]));
  first();mode();
})();
