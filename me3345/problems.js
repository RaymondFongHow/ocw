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
    a.className="episode";a.append(node("span",p.label),node("span",p.title),node("span",String(p.rows.length)));
    a.setAttribute("aria-label",p.label+" · "+p.title+", "+p.rows.length+" steps");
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
    if(window.finalReview)link(related,"Final cribsheet","materials/final-review.pdf?v=181f16c552e5");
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
    const [label,equation]=p.rows[step-1];
    active.append(node("strong",label),node("p","\\["+equation+"\\]"));
    typeset(active);
    const box=el("solution");
    while(box.childElementCount>step)box.lastElementChild.remove();
    while(box.childElementCount<step){
      const i=box.childElementCount,[action,eq]=p.rows[i];
      const row=node("div","");row.append(node("strong",(i+1)+" · "+action),node("p","\\["+eq+"\\]"));
      box.append(row);typeset(row);
    }
  }
  function adjacent(delta){
    if(window.finalReview)return byKey.get(window.finalReview.adjacent(current.key,delta));
    const list=groups.get(current.group).items;
    return list[list.indexOf(current)+delta];
  }
  const reader=OCWReader.mount("#step-host",{
    onExpand(on){
      if(on)el("step-canvas").scrollTop=el("step-canvas").scrollHeight;
    },
    onBoundary(delta){
      const p=adjacent(delta);
      if(p)selectProblem(p,delta>0?1:p.rows.length);
      else {clear();visit("find");}
    },
    onChange({key,step}){
      if(key!==current?.key)return;
      el("reference").hidden=false;
      solution(current,step);
      window.finalReview?.render(key,step);
      followPart(current,step);
      if(root.dataset.loaded!==key)el("step-detail").open=true;
      root.dataset.loaded=key;
      el("step-canvas").scrollTop=el("step-canvas").scrollHeight;
      // Keep both columns on screen when arriving from a problem link or
      // jumping down to a later line. Never scroll the timed answer form.
      if(!pendingSection&&!window.finalReview?.isTimed()&&OCWReader.anchor().key===key){
        const box=root.getBoundingClientRect(),canvas=el("step-canvas");
        const end=(canvas.clientHeight?canvas:el("current-work")).getBoundingClientRect().bottom;
        if((box.top>18&&end>innerHeight-34)||box.top< -90)
          root.scrollIntoView({block:"start",behavior:"instant"});
      }
      if(pendingSection){
        const section=pendingSection;pendingSection="";
        history.replaceState(history.state,"","#"+section);
        visit(section);
      }
    }
  });
  el("ocw-reader").setAttribute("aria-label","Step-by-step solution");
  // The problem is a permanent peer of the working. Keep its DOM, form state
  // and reading position intact as the reader advances through the calculation.
  const root=el("ocw-reader"), pane=node("section",""), work=node("div",""), article=node("article","");
  pane.id="problem-pane";pane.tabIndex=0;pane.setAttribute("aria-labelledby","question-heading");
  article.id="attempt";pane.append(article);
  if(el("answers"))pane.append(el("answers"));
  work.id="working";
  work.append(root.querySelector(".step-top"),root.querySelector(".step-controls"),
    el("step-canvas"),el("step-warning"),el("current-work"),el("reader-copy"),el("followup"),el("math"));
  root.append(pane,work);
  el("step-section").setAttribute("aria-label","Jump to a worked step");
  el("step-tag").textContent="Solution";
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
    delete article.dataset.key;
    const intro=node("p",q.context);
    article.replaceChildren(head,intro,grid);
    pane.scrollTop=0;
    pane.removeAttribute("data-part");
    pane.scrollLeft=0;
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
    const ask=node("h3",q.parts.length>1?"Questions":"Question");
    intro.after(ask,tasks);
    typeset(article);
    window.heatSheetLocator?.(p.key,article);
    const places=[["Setup",intro],["Tasks",ask],["Data",grid]];
    if(reference.childElementCount)places.push(["Reference",reference]);
    if(article.querySelector(".sheet-map"))places.push(["Formula sheet",article.querySelector(".sheet-map")]);
    const nav=node("nav","");nav.className="q-nav";nav.setAttribute("aria-label","Move within question");
    for(const [label,target] of places){
      const b=node("button",label);b.type="button";
      b.onclick=()=>{
        if(target.tagName==="DETAILS")target.open=true;
        scrollPrompt(target);
      };
      nav.append(b);
    }
    head.append(nav);
  }
  function scrollPrompt(target){
    const top=target.getBoundingClientRect().top-article.querySelector(".q-title").getBoundingClientRect().bottom-6;
    pane.scrollTop+=top;
  }
  // Letters identify the task addressed by each calculation, in worked order.
  const taskMap={
    "paper-m1":"abcde","paper-m2":"aaabb","paper-m3":"aaabb",
    "paper-m4":"aabccc","paper-m5":"aaaabc","paper-m6":"aabbcd",
    "bank-cylinder":"aaaaab","bank-annulus":"aaaabc","bank-grid":"aabbbb",
    "paper-f1":"abbbc","paper-f3":"abbbcc"
  };
  function followPart(p,n){
    const letter=(window.heatQuestions[p.key].letters||taskMap[p.key])?.[n-1];
    if(!letter||window.finalReview?.isTimed()||pane.dataset.part===letter)return;
    const part=article.querySelectorAll("ol>li")[letter.charCodeAt(0)-97];
    if(!part)return;
    article.querySelector(".active-task")?.classList.remove("active-task");
    part.classList.add("active-task");pane.dataset.part=letter;
    const r=part.getBoundingClientRect(),frame=pane.getBoundingClientRect();
    const top=article.querySelector(".q-title").getBoundingClientRect().bottom;
    if(frame.height>0&&(r.top<top||r.top+Math.min(78,r.height)>frame.bottom))scrollPrompt(part);
  }
  function displayMode(p,step){
    el("current-work").hidden=false;
    document.title=p.label+" · "+p.title+" · ME 3345";
    const extra=el("followup"),note=window.heatQuestions[p.key].followup;
    extra.hidden=step!==p.rows.length||!note;extra.replaceChildren();
    if(!extra.hidden){extra.append(node("strong","Final check"),node("p",note));typeset(extra);}

  }
  // The packed first frame supplies the diagram. Row 1 is the first patch.
  // Show just the original TeX working, without the abbreviated prompt and old
  // frame counter. The note follows the highlighted line, even on short steps.
  function views(sheet,cuts){
    const cache=new Map(),canvas=node("canvas","");
    canvas.width=764;
    const ctx=canvas.getContext("2d",{alpha:false});
    return n=>{
      if(!cache.has(n)){
        const patches=cuts.slice(1,n+1).flat().filter(([,y])=>y<815);
        canvas.height=Math.max(...patches.map(([,y,,h])=>y+h))+10-176;
        ctx.drawImage(sheet,776,176,canvas.width,canvas.height,0,0,canvas.width,canvas.height);
        for(const [x,y,w,h,sy] of patches)ctx.drawImage(sheet,0,sy,w,h,x-776,y-176,w,h);
        cache.set(n,canvas.toDataURL("image/png"));
      }
      return cache.get(n);
    };
  }
  function open(p,n,focus){
    if(p===current&&!root.hidden){reader.show(n);if(focus&&!pendingSection)reader.focus();return;}
    const id=++ticket;
    if(current){
      const prior=rows.get(current.key);
      prior.removeAttribute("aria-current");
      prior.children[1].textContent=current.title;
      prior.setAttribute("aria-label",current.label+" · "+current.title+", "+current.rows.length+" steps");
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

      prepareQuestion(p,image);
      const frame=views(image,p.cuts);
      reader.open({
        key:p.key,label:"Solution",title:p.title,
        notes:p.rows.map(r=>r[3]),focus:p.rows.map(r=>r[2]),
        chapters:p.rows.map((r,i)=>({step:i+1,label:(i+1)+" · "+r[0]})),
        image:frame,previous:adjacent(-1)?"Prior":null,next:adjacent(1)?"Next Q":null,end:window.finalReview?"Tracker":"Index",
        hint:adjacent(1)?"Next Q opens the next problem in "+p.group+".":"End of "+p.group+". Choose another set in the index."
      },n);
      if(focus&&!pendingSection)reader.focus();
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

    const {key,step}=OCWReader.anchor();
    pendingSection=["coverage","resources","find"].includes(key)?key:"";
    const p=byKey.get(key)||items[0];
    open(p,window.finalReview?.isTimed()?1:Math.min(p.rows.length,step),focus);

  }
  window.addEventListener("hashchange",()=>route(true));
  document.addEventListener("click",e=>{
    const a=e.target.closest("a");
    if(a?.hash===location.hash&&a.pathname===location.pathname&&byKey.has(OCWReader.anchor().key)&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
      e.preventDefault();reader.focus();
    }
  });
  route(byKey.has(OCWReader.anchor().key));
})();
