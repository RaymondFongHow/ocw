/* ME 3345 • Hao Fang • lesson list, math, practice and link routing for OCWReader. */
(() => {
  "use strict";
  const el = id => document.getElementById(id);
  const lessons = window.heatLessons;
  const list = el("list"), practice = el("practice"), select = el("lesson-picker");
  const links = new Map(), main=document.querySelector("main.viewer");
  let index=-1, group="", ol, opt, chapterLinks=[];
  const movies={"d21":{"file":"21 - Heat exchangers and the log mean temperature difference.mp4","caption":"21 - Heat exchangers and the log mean temperature difference.vtt?v=60c6e7367b9b","duration":228.458,"starts":[0.0,6.833,12.417,25.958,34.208,41.25,49.25,56.125,63.5,66.667,72.667,78.125,82.25,92.208,106.208,112.583,119.75,127.667,133.458,143.167,151.375,157.333,174.0,178.5,186.042,192.542,202.542,209.625,214.333]},"d22":{"file":"22 - Coupled convection, conduction and radiation.mp4","caption":"22 - Coupled convection, conduction and radiation.vtt?v=22f6ab8ba979","duration":232.417,"starts":[0.0,10.625,18.333,24.625,33.583,38.5,42.75,50.5,56.667,64.917,73.625,81.292,94.333,101.583,111.667,124.5,130.292,138.208,145.875,151.75,156.125,160.792,167.958,175.875,180.917,188.292,202.125,208.625,215.708,224.458]},"d23":{"file":"23 - Thermal design and experimental validation.mp4","caption":"23 - Thermal design and experimental validation.vtt?v=ebbf860dcfb5","duration":249.583,"starts":[0.0,7.208,11.417,17.042,23.167,28.583,36.5,47.042,54.458,61.042,71.0,83.208,87.917,94.833,100.875,110.042,122.125,130.458,139.25,145.167,152.333,156.875,167.542,171.625,178.75,192.542,201.292,205.083,218.375,223.75,231.417,241.333]}}, video=el("lecture-film"), filmBox=el("film-box"), tabs=el("format-bar");
  const asTime=sec=>Math.floor(Math.round(sec)/60)+":"+String(Math.round(sec)%60).padStart(2,"0");
  let watching=false,displayStep=1,loaded="",lastTime=0,token=0;
  function trackTime(){
    if(!watching||index<0||!video.readyState)return;
    const lesson=lessons[index],film=movies[lesson.key];
    if(!film||loaded!==lesson.key)return;
    lastTime=video.currentTime;
    displayStep=Math.max(1,film.starts.filter(t=>t<=lastTime+.001).length);
    const section=lesson.chapters.filter(c=>c.step<=displayStep).length-1;
    chapterLinks.forEach((a,k)=>k===section?a.setAttribute("aria-current","step"):a.removeAttribute("aria-current"));
    el("storyboard").href=lesson.pdf+"#page="+displayStep;
    el("sync-step").textContent="Step "+displayStep+" / "+lesson.notes.length;
  }
  function startFilm(lesson,step,play){
    const id=++token, film=movies[lesson.key];
    const at=loaded===lesson.key && step===Math.max(1,film.starts.filter(t=>t<=lastTime+.001).length) && !video.ended ? lastTime : film.starts[step-1]||0;
    reader.close();video.pause();
    const changed=loaded!==lesson.key;
    loaded=lesson.key;
    if(changed){
      video.replaceChildren();video.src=window.ocwVersionedVideo(film.file);
      const track=document.createElement("track");
      track.kind="captions";track.label="English";track.srclang="en";track.src=film.caption;track.default=true;
      video.append(track);
      video.poster="steps/"+lesson.number+"/01.webp?v="+lesson.digest[0];
      video.setAttribute("aria-label",lesson.title);
      el("download-mp4").href=video.src; el("download-vtt").href=film.caption;
      el("film-details").open=false;
      video.load();
    }
    el("autoplay-next").hidden=!movies[lessons[index+1]?.key];
    el("sync-step").textContent="Step "+step+" / "+lesson.notes.length;
    history.replaceState(history.state,"","#"+lesson.key);
    function seek(){
      if(id!==token||!watching)return;
      video.currentTime=at;trackTime();
    }
    if(video.readyState>=1)seek();else video.addEventListener("loadedmetadata",seek,{once:true});
    if(play)video.play().catch(()=>{if(id===token)video.focus({preventScroll:true});});
  }
  video.addEventListener("timeupdate",trackTime);video.addEventListener("seeked",trackTime);
  video.addEventListener("ended",()=>{
    if(!watching)return;
    if(el("advance-film").checked && movies[lessons[index+1]?.key])open(index+1,1,true,true,true);
    else if(!practice.hidden){practice.open=true;practice.scrollIntoView({block:"nearest"});}
  });
  el("film-mode").onclick=()=>{if(!watching)open(index,displayStep,false,true);};
  el("board-mode").onclick=()=>{if(watching){trackTime();open(index,displayStep,false,false);}};
  function format(isFilm,lesson){
    const available=!!movies[lesson.key];
    tabs.hidden=!available;filmBox.hidden=!isFilm;el("step-host").hidden=isFilm;
    el("film-mode").setAttribute("aria-pressed",String(isFilm));el("board-mode").setAttribute("aria-pressed",String(!isFilm));
    el("sync-step").textContent=available?asTime(movies[lesson.key].duration):"";
    if(!isFilm){++token;video.pause();}
  }
  const reader = OCWReader.mount("#step-host", {
    onChange({key,step,section,ok}){
      if(watching||key!==lessons[index]?.key)return;
      displayStep=step;
      if(movies[key])el("sync-step").textContent=asTime(movies[key].starts[step-1])+" / "+asTime(movies[key].duration);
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
    const a=item(ol,"episode",[[l.number,"time"],[l.title+(movies[l.key]?" · Video "+asTime(movies[l.key].duration):""),""],[l.notes.length,"time"]],"#"+l.key+(movies[l.key]?"":"/1"));
    a.setAttribute("aria-label","Lesson "+l.number+", "+l.title+", "+l.notes.length+" steps");
    links.set(i,a);navigate(a,()=>open(i,1,true,!!movies[l.key]));
  }
  function open(i,n,focus,asFilm=false,play=false){
    const l=lessons[i],film=movies[l.key],was=watching;
    if(i!==index){lastTime=0;displayStep=1;}
    watching=!!film&&asFilm;
    format(watching,l);
    n=Math.min(l.notes.length,Math.max(1,n));
    el("study").hash="page="+l.study;
    if(index!==i||was!==watching){
      links.get(index)?.removeAttribute("aria-current");index=i;
      links.get(i).setAttribute("aria-current","true");select.value=l.key;
      el("title").textContent=l.title;
      el("tag").textContent="Lesson "+l.number+" · "+l.notes.length+" steps"+(film?" · "+asTime(film.duration):"");
      el("chapter-kind").textContent=watching?"Length":"Steps";
      el("storyboard").href=l.pdf;el("chapter-list").replaceChildren();
      document.title=l.title+" · ME 3345 Heat Transfer";
      chapterLinks=l.chapters.map((c,k)=>{
        const count=(l.chapters[k+1]?.step||l.notes.length+1)-c.step;
        const start=watching?film.starts[c.step-1]:0;
        const duration=watching?Math.round(film.starts[c.step+count-1]??film.duration)-Math.round(start):0;
        const a=item(el("chapter-list"),"chapter",[[watching?asTime(start):c.step,"time"],[c.label,""],[watching?asTime(duration):count,"time section-length"]],"#"+l.key+(watching?"/play/":"/")+c.step);
        navigate(a,()=>{
          if(watching){video.currentTime=start;video.focus({preventScroll:true});video.scrollIntoView({block:"nearest"});}
          else {reader.show(c.step);reader.focus();}
        });return a;
      });
      el("chapters").open=false;
      practice.open=false;window.me3345Practice.show(l.number);
    }
    if(watching){
      startFilm(l,n,play);
      if(focus){video.focus({preventScroll:true});tabs.scrollIntoView({block:"start"});}
      return;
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
    const chapter=location.hash.match(/^#d\d+\/play\/(\d+)$/);
    open(i<0?0:i,chapter?Number(chapter[1]):step,focus,!!movies[key]&&(!!chapter||!location.hash.includes("/")));
  }
  select.addEventListener("change",()=>open(lessons.findIndex(l=>l.key===select.value),1,true,!!movies[select.value]));
  window.addEventListener("hashchange",()=>route(true));
  route(false);
})();
