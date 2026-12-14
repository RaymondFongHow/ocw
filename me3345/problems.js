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
    (id==="find"?search:t).focus({preventScroll:true});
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
    OCWReader.text(el("prompt"),p.prompt);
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
    if(guide)link(related,"Formula guide","materials/"+guide+".pdf");
    const a=link(related,"Find another question","#find");
    a.addEventListener("click",e=>{e.preventDefault();visit("find");});
    el("reference").hidden=false;
  }
  function solution(p,step){
    const active=el("current-work");
    active.hidden=false;
    const label=step===1?"Question":p.rows[step-2][0];
    const equation=step===1?p.prompt:"\\["+p.rows[step-2][1]+"\\]";
    active.replaceChildren(node("strong",label),node("p",equation));
    if(step===1)OCWReader.typeset(active);
    else typeset(active);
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
      solution(current,step);
    }
  });
  el("ocw-reader").setAttribute("aria-label","Step-by-step solution");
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
    if(current)rows.get(current.key).removeAttribute("aria-current");
    current=p;
    const row=rows.get(p.key);row.setAttribute("aria-current","true");
    if(row.hidden)clear();else filter();
    reader.close();el("current-work").hidden=true;details(p);
    document.title=p.label+" · "+p.title+" · ME 3345";
    const loading=el("loading");loading.textContent="Loading diagram…";loading.hidden=false;
    const image=new Image();
    image.onload=()=>{
      if(id!==ticket)return;
      loading.hidden=true;
      const label=p.label.startsWith("HW ")?p.label.split(" · ")[0]:p.label.startsWith("Practice ")?p.label:"Problem "+(groups.get(p.group).items.indexOf(p)+1);
      reader.open({
        key:p.key,label,title:p.title,anchors:p.anchors,
        notes:[p.prompt,...p.rows.map(r=>r[3])],focus:[p.ask,...p.rows.map(r=>r[2])],
        chapters:[{step:1,label:"Question and diagram"},...p.rows.map((r,i)=>({step:i+2,label:(i+1)+" · "+r[0]}))],
        image:views(image,p.cuts),previous:adjacent(-1)?"Prior":null,next:adjacent(1)?"Next Q":null,end:"Index",
        hint:adjacent(1)?"Next Q opens the next problem in "+p.group+".":"End of "+p.group+". Choose another set in the index."
      },n);
      if(focus)reader.focus();
    };
    image.onerror=()=>{
      if(id!==ticket)return;
      loading.textContent="Diagram unavailable. ";
      const retry=node("button","Retry");retry.onclick=()=>open(p,n,focus);loading.append(retry);
      solution(p,n);
    };
    image.src=p.url;
  }
  function route(focus){
    const {key,step}=OCWReader.anchor();
    const p=byKey.get(key)||items[0];
    open(p,Math.min(p.cuts.length,step),focus);
    if(["coverage","resources","find"].includes(key))visit(key);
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
