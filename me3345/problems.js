/* ME 3345 · Hao Fang · Course-specific adapter for the shared OCW reader. */
(() => {
  "use strict";
  const el=id=>document.getElementById(id);
  const {items,topics}=window.heatProblems;
  const groups=new Map(), rows=new Map(), byKey=new Map();
  const search=el("search"),sets=el("sets");
  let current, ticket=0, indexSelection;
  const typeset=target=>window.renderMathInElement?.(target,{
    delimiters:[{left:"\\(",right:"\\)",display:false},{left:"\\[",right:"\\]",display:true}],
    throwOnError:false,trust:false,strict:"ignore"
  });
  function node(tag,text){const n=document.createElement(tag);n.textContent=text;return n;}
  function link(parent,name,href){
    const a=node("a",name);a.href=href;parent.append(a);return a;
  }
  function visit(id){
    const t=el(id);t.scrollIntoView({block:"start"});
    (id==="find"&&!window.finalReview?search:t).focus({preventScroll:true});
  }
  for(const id of ["jump-index","jump-papers","jump-scope"]){
    el(id).addEventListener("click",e=>{e.preventDefault();visit(el(id).hash.slice(1));});
  }
  const simple=s=>s.replace(/\\(?:mathrm|operatorname|text|rm)\b/g,"").replace(/\\,/g," ").toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const searchable=new Map();
  function selectProblem(p,step=1){
    if(location.hash==="#"+p.key+"/"+step)open(p,step,true);
    else location.hash=p.key+"/"+step;
  }
  for(const p of items){
    byKey.set(p.key,p);
    if(!groups.has(p.group)){
      const d=document.createElement("details"),sum=node("summary",p.group);
      const count=node("span","");sum.append(count);d.append(sum);
      const list=document.createElement("div");d.append(list);el("index").append(d);
      sets.append(new Option(p.group,p.group));
      groups.set(p.group,{d,list,count,items:[]});
    }
    const g=groups.get(p.group);g.items.push(p);
    const a=link(g.list,"","#"+p.key+"/1");
    a.className="episode";a.append(node("span",p.label),node("span",p.title),node("span",String(p.cuts.length)));
    a.setAttribute("aria-label",p.label+" · "+p.title+", "+p.cuts.length+" steps");
    rows.set(p.key,a);
    searchable.set(p.key,simple([p.group,p.label,p.title,p.prompt,...p.need.map(i=>topics[i]),...p.rows.map(r=>r[0])].join(" ")));
  }
  function filter(){
    let n=0,first;
    const query=search.value.trim().replace(/^hw(?=\d)/i,"HW ");
    const terms=simple(query).split(" ").filter(Boolean);
    const exact=/^(hw\s*\d+(\.[i\d]+)*|\d+\.\d+|[crfp]\d+)$/i.test(query);
    const number=simple(query);
    for(const [name,g] of groups){
      let count=0;
      for(const p of g.items){
        const match=(!sets.value||name===sets.value)&&(exact?(" "+simple(p.label)+" ").includes(" "+number+" "):terms.every(w=>searchable.get(p.key).includes(w)));
        rows.get(p.key).hidden=!match;
        if(match){n++;count++;first??=p;}
      }
      g.count.textContent=count+" Q";
      g.d.hidden=!count;
      g.d.open=!!count&&(!!terms.length||!!sets.value||name===current?.group);
    }
    indexSelection=first;
    el("matches").textContent=n+" of "+items.length+" questions";
  }
  search.addEventListener("input",filter);
  search.addEventListener("keydown",e=>{if(e.key==="Enter"&&indexSelection){e.preventDefault();selectProblem(indexSelection);}});
  sets.addEventListener("change",filter);
  function clear(){sets.value="";search.value="";filter();}
  el("clear").addEventListener("click",()=>{clear();search.focus();});
  function details(p){
    const plain=p.key.startsWith("paper-")||p.key.startsWith("start-")||p.key.startsWith("bank-");
    el("source").textContent=p.label+" · "+(plain?"Original practice":"Analogous example · changed data");
    el("name").textContent=p.title;
    el("followup").hidden=true;
    el("solution").replaceChildren();el("math").open=false;
    const prereqs=el("prereqs"),related=el("related");
    prereqs.replaceChildren(node("strong","Review the method"));
    for(const i of p.need)link(prereqs,i+" · "+topics[i],"./#d"+i+"/1");
    related.replaceChildren();
    const paper=/^paper-([crf])(\d+)$/.exec(p.key);
    if(paper){
      const codes={c:["03-conduction-paper","04-conduction-solutions"],r:["06-radiation-paper","07-radiation-solutions"],f:["09-final-paper","10-final-solutions"]};
      codes[paper[1]].forEach((code,i)=>link(related,i?"Worked PDF":"Question PDF","materials/"+code+".pdf#page="+paper[2]));
    }else if(p.key.startsWith("start-")){
      const page=p.key.slice(-1)<"d"?1:2;
      link(related,"Question PDF","materials/01-prerequisites.pdf#page="+page);
      link(related,"Worked PDF","materials/01-prerequisites.pdf#page="+(page+2));
    }
    const guide=p.key.startsWith("start-")?null:/^(re-|hwc-|paper-r)/.test(p.key)?"05-radiation-guide":/^(ve-|review-|paper-f)/.test(p.key)?"08-final-guide":"02-conduction-guide";
    if(window.finalReview)link(related,"Final cribsheet","materials/final-review.pdf");
    else if(guide)link(related,"Formula guide","materials/"+guide+".pdf");
    const a=link(related,"Find another question","#find");
    if(window.finalReview)a.textContent="Attempt tracker";
    a.addEventListener("click",e=>{e.preventDefault();visit("find");});
    el("reference").hidden=false;
  }
  function solution(p,step){
    const active=el("current-work");
    displayMode(p,step);
    active.replaceChildren();
    if(step>1){
      const [label,equation]=p.rows[step-2];
      active.append(node("strong",label),node("p","\\["+equation+"\\]"));
      typeset(active);
    }
    const box=el("solution");
    while(box.childElementCount>step-1)box.lastElementChild.remove();
    while(box.childElementCount<step-1){
      const i=box.childElementCount,[action,eq]=p.rows[i];
      const row=node("div","");row.append(node("strong",(i+1)+" · "+action),node("p","\\["+eq+"\\]"));
      box.append(row);typeset(row);
    }
  }
  function adjacent(delta){
    const list=groups.get(current.group).items;
    return list[list.indexOf(current)+delta];
  }
  const reader=OCWReader.mount("#step-host",{
    onBoundary(delta){
      const p=adjacent(delta);
      if(p)selectProblem(p,delta>0?1:p.cuts.length);
      else {clear();visit("find");}
    },
    onChange({key,step}){
      if(key!==current?.key)return;
      el("reference").hidden=false;
      solution(current,step);
      window.finalReview?.render(key,step);
      if(pendingSection){
        const section=pendingSection;pendingSection="";
        history.replaceState(history.state,"","#"+section);
        visit(section);
      }
    }
  });
  el("ocw-reader").setAttribute("aria-label","Step-by-step solution");
  // Step 1 and the modal share a single article, including its canvas backing store.
  const dialog=el("question-dialog"),back=el("return-step");
  const article=node("article",""),question=node("button","Question");
  article.id="attempt";article.setAttribute("aria-labelledby","question-heading");
  question.type="button";question.id="show-question";question.hidden=true;
  question.setAttribute("aria-haspopup","dialog");question.setAttribute("aria-controls",dialog.id);
  const root=el("ocw-reader");
  el("step-canvas").before(article);
  el("expand-board").before(question);
  function dismiss(){
    if(!dialog.open)return;
    article.hidden=true;
    el("step-canvas").before(article);
    dialog.close();
    question.focus({preventScroll:true});
  }
  back.onclick=dismiss;
  dialog.addEventListener("cancel",e=>{e.preventDefault();dismiss();});
  dialog.addEventListener("keydown",e=>{
    e.stopPropagation();
    if(e.key==="Escape"){e.preventDefault();dismiss();}
  });
  question.onclick=()=>{
    if(dialog.open||reader.step<2||root.getAttribute("aria-busy")==="true")return;
    back.textContent="Back to step "+reader.step;
    dialog.append(article);article.hidden=false;
    dialog.showModal();dialog.scrollTop=0;
  };
  // Draw the physical setup only when the teaching board contains method cues.
  function sketch(p,sheet){
    const labels=(...rows)=>rows.map(([x,y,t])=>'<text x="'+x+'" y="'+y+'">'+t+'</text>').join("");
    const rect=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
    const pins=(n,x,y)=>Array.from({length:n},(_,i)=>rect(x+24*i,y,7,36)).join("");
    const ring='<circle cx="76" cy="98" r="39"/><circle cx="76" cy="98" r="19" fill="white"/>';
    const diagrams={
      "hwb-curing-roll":'<circle cx="145" cy="78" r="63"/><path d="M145 78h63"/>'+labels([144,55,"Roll"],[177,97,"0.10 m"],[254,78,"Air · 20°C"]),
      "ve-drop":rect(30,30,280,119)+'<circle cx="127" cy="74" r="24" fill="white"/><path d="M127 102v37l-5 -9m5 9l5 -9"/>'+labels([170,20,"Water surface"],[127,79,"Ball"],[213,77,"D = 10 mm"],[174,121,"Fall"]),
      "paper-f1":'<path d="M12 48H115l-10 -5m10 5l-10 5"/>'+rect(12,88,320,8)+'<path stroke="#842939" stroke-width="6" d="M140 88H332"/>'+labels([64,32,"Air · 16 m/s"],[24,118,"0"],[140,118,"0.40"],[316,118,"1.00"],[178,145,"x (m)"],[235,72,"Strip of interest"]),
      "paper-f3":'<circle cx="95" cy="83" r="33"/><circle cx="265" cy="83" r="33"/><path fill="none" stroke-dasharray="4 3" d="M232 83q33 23 66 0"/><path d="M10 83H53l-9 -4m9 4l-9 4M180 83H223l-9 -4m9 4l-9 4"/>'+labels([170,19,"Air · 8 m/s"],[95,140,"Rod, end view"],[265,140,"Bead"]),
      "paper-f5":'<path d="M8 42H143M20 42V98H37" fill="none"/>'+ring+rect(165,86,165,24)+pins(6,184,50)+pins(6,184,110)+labels([76,29,"Soil surface"],[11,76,"z"],[250,29,"Finned jacket"],[249,103,"Air outside"]),
      "bank-grid":rect(115,20,114,114)+'<path stroke="#ba9f89" d="M153 20V134M191 20V134M115 58H229M115 96H229"/>'+[153,191].map(x=>[58,96].map(y=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#842939"/>').join("")).join("")+labels([172,14,"50°C"],[172,151,"50°C"],[78,82,"100°C"],[256,82,"0°C"]),
      "ce-example-2":rect(25,93,292,38)+rect(76,78,184,15)+pins(8,81,42)+labels([170,24,"Air · 8 pins shown"],[170,90,"Disk"],[170,118,"Solid"]),
      "ce-2024-1":rect(55,56,230,11)+rect(55,67,230,22)+rect(55,89,230,11)+pins(8,82,20)+pins(8,82,100)+labels([170,83,"Heater"],[25,65,"Plate"],[170,151,"Pin arrays on both faces"]),
      "paper-r4":'<path d="M57 130a113 113 0 0 1 226 0Z"/><path stroke="#842939" stroke-width="4" d="M57 130H283"/>'+labels([170,75,"Dome 2"],[170,149,"Disk 1"])
    };
    if(diagrams[p.key]){
      const box=node("div","");
      box.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 156" text-anchor="middle" font-size="14"><g fill="#f7e4d6" stroke="#593e32" stroke-width="1.4">'+diagrams[p.key]+'</g></svg>';
      return box.firstChild;
    }
    const crop=node("canvas","");
    crop.width=708;crop.height=290;
    crop.getContext("2d").drawImage(sheet,55,375,708,290,0,0,708,290);
    return crop;
  }
  function prepareQuestion(p,sheet){
    const q=window.heatQuestions[p.key];
    const heading=node("h2",p.label),head=node("div","");
    head.className="q-title";heading.id="question-heading";head.append(heading);
    if(q.points)head.append(node("span",q.minutes+" min · "+q.points.reduce((a,b)=>a+b,0)+" points"));
    const grid=node("div",""),givens=node("div",""),reference=node("div","");
    grid.className="q-grid";reference.className="q-reference";
    const visual=sketch(p,sheet);
    visual.setAttribute("role","img");visual.setAttribute("aria-label",p.label+" schematic. "+q.context.replace(/[\\(){}]/g,""));
    grid.append(visual,givens);
    const tasks=node("ol","");tasks.type="a";
    q.parts.forEach((s,i)=>{
      const part=node("li",s);
      if(q.points)part.append(node("small"," ("+q.points[i]+" points)"));
      tasks.append(part);
    });
    article.replaceChildren(head,node("p",q.context),grid);
    for(const [label,s] of q.givens){
      const dest=label==="Reference"?reference:givens;
      const line=node("p",s);
      if(label&&dest===givens)line.prepend(node("strong",label+"  "));
      dest.append(line);
    }
    if(!givens.childElementCount)givens.remove();
    if(q.table){
      const [caption,rows]=q.table;
      const scroll=node("div",""),table=node("table","");
      scroll.className="q-table";table.append(node("caption",caption));
      rows.forEach((r,i)=>{
        const tr=table.insertRow();
        r.forEach((s,j)=>{
          const c=node(i&&j?"td":"th",s);
          if(!i||!j)c.scope=i?"row":"col";
          tr.append(c);
        });
      });
      scroll.append(table);reference.append(scroll);
    }
    if(reference.childElementCount){
      reference.prepend(node("h3","Reference data"));article.append(reference);
    }
    article.append(node("h3",q.parts.length>1?"Questions":"Question"),tasks);
    typeset(article);
    window.heatSheetLocator?.(p.key,article);
  }
  function displayMode(p,step){
    const first=step===1,changed=root.classList.contains("question-first")!==first;
    root.classList.toggle("question-first",first);
    article.hidden=!first;question.hidden=first;
    const tag=el("step-tag");
    tag.textContent=first?"Independent attempt":p.label.split(" · ")[0];
    const hint=el("step-hint");
    if(first)hint.textContent="Next or → starts the solution."+(adjacent(-1)?" Double-tap ← for the prior question.":"");
    rows.get(p.key).children[1].textContent=first?"Current question":p.title;
    rows.get(p.key).setAttribute("aria-label",p.label+(first?" · Current question":" · "+p.title)+", "+p.cuts.length+" steps");
    for(const id of ["math","prereqs","name","current-work"])el(id).hidden=first;
    for(const link of el("related").children)link.hidden=first&&link.textContent==="Worked PDF";
    document.title=p.label+" · "+(first?"Question":p.title)+" · ME 3345";
    const options=el("step-section").options;
    for(let i=1;i<options.length;i++)options[i].textContent=first?"Step "+(i+1):(i+" · "+p.rows[i-1][0]);
    const extra=el("followup"),note=window.heatQuestions[p.key].followup;
    extra.hidden=step!==p.cuts.length||!note;extra.replaceChildren();
    if(!extra.hidden){extra.append(node("strong","Final check"),node("p",note));typeset(extra);}
    if(changed&&root.getBoundingClientRect().top<0)root.scrollIntoView({block:"start"});
  }
  // Draw the board once per requested step, with exact substitutions including the footer.
  function views(sheet,cuts){
    const cache=new Map();
    const canvas=document.createElement("canvas");
    canvas.width=1600;canvas.height=900;
    const ctx=canvas.getContext("2d",{alpha:false});
    return n=>{
      if(!cache.has(n)){
        ctx.drawImage(sheet,0,0,1600,900,0,0,1600,900);
        for(let i=1;i<n;i++)for(const [x,y,w,h,sy] of cuts[i])ctx.drawImage(sheet,0,sy,w,h,x,y,w,h);
        cache.set(n,canvas.toDataURL("image/png"));
        if(cache.size>4)cache.delete(cache.keys().next().value);
      }
      return cache.get(n);
    };
  }
  function open(p,n,focus){
    if(p===current&&!el("ocw-reader").hidden){reader.show(n);if(focus)reader.focus();return;}
    const id=++ticket;
    if(current){
      const prior=rows.get(current.key);
      prior.removeAttribute("aria-current");
      prior.children[1].textContent=current.title;
      prior.setAttribute("aria-label",current.label+" · "+current.title+", "+current.cuts.length+" steps");
    }
    current=p;
    const row=rows.get(p.key);row.setAttribute("aria-current","true");
    if(row.hidden)clear();else filter();
    reader.close();el("current-work").hidden=true;details(p);
    el("reference").hidden=true;
    const loading=el("loading");loading.textContent="Loading diagram…";loading.hidden=false;
    const image=new Image();
    image.onload=()=>{
      if(id!==ticket)return;
      loading.hidden=true;
      const label=p.label.startsWith("HW ")?p.label.split(" · ")[0]:p.label.startsWith("Practice ")?p.label:"Problem "+(groups.get(p.group).items.indexOf(p)+1);
      prepareQuestion(p,image);
      article.hidden=true;question.hidden=true;
      reader.open({
        key:p.key,label,title:p.title,anchors:p.anchors,
        notes:[p.label,...p.rows.map(r=>r[3])],focus:["",...p.rows.map(r=>r[2])],
        chapters:[{step:1,label:"Question"},...p.rows.map((r,i)=>({step:i+2,label:(i+1)+" · "+r[0]}))],
        image:views(image,p.cuts),previous:adjacent(-1)?"Prior":null,next:adjacent(1)?"Next Q":null,end:window.finalReview?"Tracker":"Index",
        hint:adjacent(1)?"Next Q opens the next problem in "+p.group+".":"End of "+p.group+". Choose another set in the index."
      },n);
      if(focus)reader.focus();
    };
    image.onerror=()=>{
      if(id!==ticket)return;
      loading.textContent="Diagram unavailable. ";
      const retry=node("button","Retry");retry.onclick=()=>open(p,n,focus);loading.append(retry);
      loading.append(node("p",window.heatQuestions[p.key].context));typeset(loading);
    };
    image.src=p.url;
  }
  let pendingSection="";
  function route(focus){
    dismiss();
    const {key,step}=OCWReader.anchor();
    pendingSection=["coverage","resources","find"].includes(key)?key:"";
    const p=byKey.get(key)||items[0];
    open(p,window.finalReview?.isTimed()?1:Math.min(p.cuts.length,step),focus);

  }
  window.addEventListener("hashchange",()=>route(true));
  document.addEventListener("click",e=>{
    const a=e.target.closest("a");
    if(a?.hash===location.hash&&a.pathname===location.pathname&&byKey.has(OCWReader.anchor().key)&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
      e.preventDefault();reader.focus();
    }
  });
  route(false);
})();
