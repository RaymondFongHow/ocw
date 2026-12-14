/* ME 3345 • Hao Fang • lesson list, math, practice and link routing for OCWReader. */
(() => {
  "use strict";
  const el = id => document.getElementById(id);
  const lessons = window.heatLessons;
  const list = el("list"), practice = el("practice"), select = el("lesson-picker");
  const links = new Map(), main=document.querySelector("main.viewer");
  let index=-1, group="", ol, opt, chapterLinks=[];
  const typeset = target => window.renderMathInElement?.(target,{
    delimiters:[{left:"\\(",right:"\\)",display:false},{left:"\\[",right:"\\]",display:true}],
    throwOnError:false,trust:false,strict:"ignore"
  });
  const reader = OCWReader.mount("#step-host", {
    onChange({key,step,section,ok}){
      if(key!==lessons[index]?.key)return;
      typeset(el("step-note"));
      chapterLinks.forEach((a,i)=>i===section ? a.setAttribute("aria-current","step") : a.removeAttribute("aria-current"));
      el("storyboard").href=lessons[index].pdf+"#page="+step;
      if(ok)main.dataset.step=key+"/"+step;
    },
    onBoundary(delta){
      const dest=index+delta;
      if(dest>=lessons.length){
        practice.open=true;practice.querySelector("summary").focus({preventScroll:true});practice.scrollIntoView({block:"start"});
      }else if(dest>=0){
        open(dest,delta>0 ? 1 : lessons[dest].notes.length,true);
      }
    }
  });
  function item(parent,kind,values,url){
    const a=document.createElement("a"), li=document.createElement("li");
    a.className=kind;a.href=url;
    for (const [v,c] of values){
      const s=document.createElement("span");s.textContent=v;s.className=c;a.append(s);
    }
    li.append(a);parent.append(li);return a;
  }
  function navigate(a,callback){
    a.addEventListener("click",e=>{
      if(e.button||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault();callback();
    });
  }
  for(const [i,l] of lessons.entries()){
    if(l.group!==group){
      group=l.group;
      const h=document.createElement("h3");h.textContent=group;
      ol=document.createElement("ol");list.append(h,ol);
      opt=document.createElement("optgroup");opt.label=group;select.append(opt);
    }
    opt.append(new Option(l.number+" · "+l.title,l.key));
    const a=item(ol,"episode",[[l.number,"time"],[l.title,""],[l.notes.length,"time"]],"#"+l.key+"/1");
    a.setAttribute("aria-label","Lesson "+l.number+", "+l.title+", "+l.notes.length+" steps");
    links.set(i,a);navigate(a,()=>open(i,1,true));
  }
  function open(i,n,focus){
    const l=lessons[i];
    el("study").hash="page="+l.study;
    if(index!==i){
      links.get(index)?.removeAttribute("aria-current");index=i;
      links.get(i).setAttribute("aria-current","true");select.value=l.key;
      el("title").textContent=l.title;
      el("tag").textContent="Lesson "+l.number+" · "+l.notes.length+" steps";
      el("storyboard").href=l.pdf;el("chapter-list").replaceChildren();
      document.title=l.title+" · ME 3345 Heat Transfer";
      chapterLinks=l.chapters.map((c,k)=>{
        const count=(l.chapters[k+1]?.step||l.notes.length+1)-c.step;
        const a=item(el("chapter-list"),"chapter",[[c.step,"time"],[c.label,""],[count,"time section-length"]],"#"+l.key+"/"+c.step);
        navigate(a,()=>{reader.show(c.step);reader.focus();});return a;
      });
      el("chapters").open=false;
      practice.open=false;window.me3345Practice.show(l.number);
    }
    reader.open({...l,label:"Lesson "+l.number,previous:i?"Lesson "+lessons[i-1].number:null,
      next:i+1<lessons.length?"Lesson "+lessons[i+1].number:null,
      image:p=>"steps/"+l.number+"/"+String(p).padStart(2,"0")+".webp?v="+l.digest[p-1]},n);
    if(focus)reader.focus();
  }
  function route(focus){
    const {key,step}=OCWReader.anchor();
    if(/^(0\d|1[0-4])$/.test(key)){location.replace("videos.html"+location.hash);return;}
    const i=lessons.findIndex(l=>l.key===key);
    open(i<0?0:i,step,focus);
  }
  select.addEventListener("change",()=>open(lessons.findIndex(l=>l.key===select.value),1,true));
  window.addEventListener("hashchange",()=>route(true));
  route(false);
})();
