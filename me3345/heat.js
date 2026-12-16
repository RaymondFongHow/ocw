/* ME 3345 • Hao Fang • lesson list, math, practice and link routing for OCWReader. */
(() => {
  "use strict";
  const el = id => document.getElementById(id);
  const lessons = window.heatLessons;
  const list = el("list"), practice = el("practice"), select = el("lesson-picker");
  const links = new Map(), main=document.querySelector("main.viewer");
  let index=-1, group="", ol, opt, chapterLinks=[];
  const movies={"d00":{"file":"00 - Heat flux and Fourier's law.mp4","caption":"00 - Heat flux and Fourier's law.vtt?v=d6faae810a33","duration":297.958,"starts":[0.0,14.667,24.583,37.833,49.667,62.875,74.125,85.958,99.042,112.5,125.125,141.5,155.167,167.667,178.333,190.042,201.333,210.708,222.375,232.625,243.625,254.583,265.417,276.75,287.083]},"d01":{"file":"01 - Local energy balances and the heat equation.mp4","caption":"01 - Local energy balances and the heat equation.vtt?v=8510c131db96","duration":241.042,"starts":[0.0,14.0,19.667,28.583,31.958,35.667,42.5,48.292,56.333,61.833,70.542,74.25,77.625,84.5,98.375,113.375,120.625,126.667,134.042,140.917,143.792,151.417,154.667,160.875,166.75,177.333,184.708,187.833,195.667,198.125,205.958,210.375,217.167,226.458,231.958]},"d02":{"file":"02 - Surface energy balances and boundary conditions.mp4","caption":"02 - Surface energy balances and boundary conditions.vtt?v=5cb79521f9f1","duration":221.0,"starts":[0.0,4.625,12.042,20.542,25.042,29.625,36.958,43.667,50.917,64.083,70.708,77.125,84.625,90.0,93.833,104.958,113.417,120.875,128.667,132.167,137.75,141.75,151.083,160.917,165.917,172.167,181.125,189.208,193.417,196.292,204.875,211.667]},"d03":{"file":"03 - Thermal resistance and composite walls.mp4","caption":"03 - Thermal resistance and composite walls.vtt?v=e35eaa7015e0","duration":214.0,"starts":[0.0,6.125,14.0,18.833,25.458,30.208,40.042,42.833,53.417,57.5,64.667,71.667,78.542,85.292,91.792,99.625,107.292,111.292,115.125,119.583,122.583,126.125,132.0,138.042,144.375,149.833,156.917,159.833,171.458,178.167,185.667,189.458,198.375,204.167]},"d04":{"file":"04 - Radial conduction and critical insulation radius.mp4","caption":"04 - Radial conduction and critical insulation radius.vtt?v=d033daf1cdee","duration":233.792,"starts":[0.0,5.333,11.333,17.0,22.292,25.0,33.583,37.333,44.333,54.167,56.375,64.958,73.375,78.167,87.708,91.75,94.625,99.083,105.208,115.0,120.958,127.667,136.417,139.625,150.792,153.167,165.875,169.458,171.458,180.167,182.625,184.125,193.625,198.375,203.375,212.0,219.333,225.625]},"d05":{"file":"05 - Heat generation in walls and cylinders.mp4","caption":"05 - Heat generation in walls and cylinders.vtt?v=794da50c2764","duration":242.292,"starts":[0.0,5.708,7.75,13.542,18.75,26.708,33.625,42.167,49.875,52.542,57.75,63.667,69.458,73.958,82.208,86.417,90.042,97.542,103.875,106.667,110.375,116.667,119.458,124.833,130.0,133.75,138.583,147.25,152.833,156.333,165.667,172.292,181.25,186.917,190.958,194.167,197.958,204.458,210.417,215.75,226.917,231.75]},"d06":{"file":"06 - Straight fins and tip conditions.mp4","caption":"06 - Straight fins and tip conditions.vtt?v=fc866fd3657c","duration":247.167,"starts":[0.0,3.958,14.292,19.25,22.5,30.292,35.792,44.708,49.375,57.167,61.583,70.375,76.792,80.792,84.958,89.625,101.5,112.333,116.792,120.542,123.958,129.708,143.75,146.333,151.292,156.25,163.917,171.375,179.667,187.5,192.042,195.417,202.208,209.625,218.25,224.542,232.458,237.667]},"d07":{"file":"07 - Annular fins and fin arrays.mp4","caption":"07 - Annular fins and fin arrays.vtt?v=fc4f18b63d78","duration":233.167,"starts":[0.0,6.375,15.792,22.208,27.875,31.417,34.75,42.583,50.625,58.875,64.875,73.417,77.208,82.917,90.625,96.208,105.125,111.625,119.292,125.75,130.458,136.5,141.125,144.375,150.0,156.792,163.25,168.167,172.167,176.333,182.208,190.292,196.042,203.667,209.875,218.0,224.708]},"d08":{"file":"08 - Two-dimensional conduction and shape factors.mp4","caption":"08 - Two-dimensional conduction and shape factors.vtt?v=8443895b097a","duration":255.0,"starts":[0.0,7.125,14.792,18.292,26.292,31.875,35.125,46.042,49.833,59.583,68.417,74.417,81.958,88.208,102.833,108.292,115.917,126.833,131.25,138.25,140.958,145.208,150.917,158.167,162.0,173.375,178.292,185.042,189.125,193.875,202.917,209.542,218.875,226.417,230.0,238.75]},"d09":{"file":"09 - Steady finite differences and boundary nodes.mp4","caption":"09 - Steady finite differences and boundary nodes.vtt?v=12b8e19d3c15","duration":258.875,"starts":[0.0,3.792,8.208,16.125,31.375,38.875,42.833,47.958,53.542,61.083,68.583,71.583,77.083,84.417,91.958,95.167,98.167,105.208,113.333,122.417,125.333,128.792,136.667,143.5,150.042,155.5,165.833,173.0,179.583,183.167,189.167,193.292,198.0,202.583,205.833,213.083,227.958,232.542,237.167,244.375,252.125]},"d10":{"file":"10 - Lumped capacitance and the Biot number.mp4","caption":"10 - Lumped capacitance and the Biot number.vtt?v=c03dc47f6349","duration":241.5,"starts":[0.0,6.917,14.5,20.542,30.417,36.375,45.208,50.5,58.458,66.375,74.5,78.875,86.792,93.5,97.583,105.667,112.667,117.667,122.25,127.75,133.542,142.417,146.458,151.375,156.917,161.25,166.792,170.875,174.125,179.167,186.042,192.292,200.25,203.0,206.083,213.792,217.625,222.042,228.458,236.167]},"d11":{"file":"11 - Transient conduction in finite solids.mp4","caption":"11 - Transient conduction in finite solids.vtt?v=de486316dc1c","duration":254.0,"starts":[0.0,4.542,14.0,19.625,27.583,32.333,39.083,45.5,52.0,58.25,65.125,73.458,78.708,83.125,88.167,94.208,99.458,103.5,109.792,118.042,122.792,127.792,133.0,136.125,139.0,146.833,152.75,162.125,167.0,176.583,179.042,183.583,188.625,195.333,199.5,205.667,214.917,220.375,224.5,232.292,236.667,241.708,246.5]},"d12":{"file":"12 - Semi-infinite solids and transient time stepping.mp4","caption":"12 - Semi-infinite solids and transient time stepping.vtt?v=597f239ad6f6","duration":250.0,"starts":[0.0,4.042,7.458,13.167,21.167,26.875,30.583,41.25,45.708,51.208,55.583,63.875,69.625,74.292,77.417,84.833,92.75,97.417,101.375,107.083,111.958,121.292,126.083,129.833,135.5,139.917,144.458,149.208,156.5,165.125,172.0,176.167,179.833,186.542,192.708,201.458,204.625,208.625,217.125,222.0,226.292,234.458,236.0,242.5]},"d13":{"file":"13 - Thermal radiation, intensity and blackbody spectra.mp4","caption":"13 - Thermal radiation, intensity and blackbody spectra.vtt?v=32402f9816fc","duration":216.292,"starts":[0.0,5.958,15.167,19.458,23.625,30.0,35.458,43.125,50.833,56.208,64.042,70.417,73.833,78.042,85.458,91.917,99.375,104.958,114.708,120.5,125.333,128.125,136.917,142.25,149.5,152.0,156.875,163.75,172.833,178.917,187.75,191.875,196.083,201.542,206.333]},"d14":{"file":"14 - Spectral absorptivity and emissivity.mp4","caption":"14 - Spectral absorptivity and emissivity.vtt?v=94e0567e4f31","duration":269.417,"starts":[0.0,13.25,25.25,32.25,44.625,57.917,68.042,78.708,86.917,97.625,108.458,120.75,131.542,143.417,156.333,166.917,176.542,189.958,198.417,210.583,222.375,235.792,245.208,257.792]},"d15":{"file":"15 - View factors and blackbody exchange.mp4","caption":"15 - View factors and blackbody exchange.vtt?v=6a9cf2cf1adc","duration":259.167,"starts":[0.0,11.583,23.417,34.625,45.125,57.333,66.208,77.833,87.917,100.375,110.375,119.583,129.792,142.167,152.083,162.833,172.083,183.208,193.167,202.25,212.208,222.25,234.0,246.958]},"d16":{"file":"16 - Radiosity networks and radiation shields.mp4","caption":"16 - Radiosity networks and radiation shields.vtt?v=18c95a6fb587","duration":279.917,"starts":[0.0,12.375,23.542,35.208,45.958,56.667,69.542,80.583,92.75,104.5,115.333,126.0,137.958,151.083,163.458,176.0,187.083,200.375,213.25,224.333,237.667,246.75,259.167,267.875]},"d17":{"file":"17 - Boundary layers and forced flow over a flat plate.mp4","caption":"17 - Boundary layers and forced flow over a flat plate.vtt?v=13e4e9963000","duration":237.333,"starts":[0.0,7.292,17.75,27.542,31.875,38.5,43.792,55.5,59.625,63.583,68.958,81.792,89.875,97.167,103.042,110.417,117.75,124.167,130.292,135.0,140.208,144.208,150.875,153.958,161.792,167.792,172.917,177.042,181.25,187.0,194.292,200.458,208.583,217.042,222.917,228.583]},"d18":{"file":"18 - Crossflow over cylinders and spheres.mp4","caption":"18 - Crossflow over cylinders and spheres.vtt?v=ed64102d3abd","duration":231.625,"starts":[0.0,13.417,19.125,25.667,34.208,39.667,54.542,60.708,66.917,74.917,79.25,84.208,89.042,95.0,98.667,105.542,110.625,117.583,125.125,134.458,138.708,150.708,155.333,165.583,172.875,179.292,187.708,192.833,206.542,210.167,214.583,219.417,221.958,225.167,227.708]},"d19":{"file":"19 - Internal flow and tube heating.mp4","caption":"19 - Internal flow and tube heating.vtt?v=e3674ffeff3e","duration":235.875,"starts":[0.0,4.333,8.208,12.625,19.542,24.917,39.417,43.375,48.542,52.208,56.708,64.542,73.167,78.208,83.333,86.625,93.792,98.333,107.25,116.792,120.542,123.75,135.0,138.875,143.917,148.083,154.542,162.583,169.208,176.083,182.167,190.417,194.958,202.125,206.542,209.958,219.625,222.875,227.583,229.583]},"d20":{"file":"20 - Natural and mixed convection.mp4","caption":"20 - Natural and mixed convection.vtt?v=f317ba2af1bd","duration":243.0,"starts":[0.0,9.833,16.75,27.292,35.5,47.042,56.917,67.083,77.125,87.208,97.958,106.917,117.958,127.792,137.292,148.708,161.292,174.625,184.625,192.875,202.417,212.375,222.417,231.542]},"d21":{"file":"21 - Heat exchangers and the log mean temperature difference.mp4","caption":"21 - Heat exchangers and the log mean temperature difference.vtt?v=60c6e7367b9b","duration":228.458,"starts":[0.0,6.833,12.417,25.958,34.208,41.25,49.25,56.125,63.5,66.667,72.667,78.125,82.25,92.208,106.208,112.583,119.75,127.667,133.458,143.167,151.375,157.333,174.0,178.5,186.042,192.542,202.542,209.625,214.333]},"d22":{"file":"22 - Coupled convection, conduction and radiation.mp4","caption":"22 - Coupled convection, conduction and radiation.vtt?v=22f6ab8ba979","duration":232.417,"starts":[0.0,10.625,18.333,24.625,33.583,38.5,42.75,50.5,56.667,64.917,73.625,81.292,94.333,101.583,111.667,124.5,130.292,138.208,145.875,151.75,156.125,160.792,167.958,175.875,180.917,188.292,202.125,208.625,215.708,224.458]},"d23":{"file":"23 - Thermal design and experimental validation.mp4","caption":"23 - Thermal design and experimental validation.vtt?v=ebbf860dcfb5","duration":249.583,"starts":[0.0,7.208,11.417,17.042,23.167,28.583,36.5,47.042,54.458,61.042,71.0,83.208,87.917,94.833,100.875,110.042,122.125,130.458,139.25,145.167,152.333,156.875,167.542,171.625,178.75,192.542,201.292,205.083,218.375,223.75,231.417,241.333]}}, video=el("lecture-film"), filmBox=el("film-box"), tabs=el("format-bar");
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
      const h=document.createElement("h3");const seconds=lessons.filter(x=>x.group===group).reduce((s,x)=>s+(movies[x.key]?.duration||0),0);
      h.textContent=group+(seconds?" · "+asTime(seconds)+" video":"");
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
    open(i<0?0:i,chapter?Number(chapter[1]):step,focus,!!movies[key||lessons[0].key]&&(!!chapter||!location.hash.includes("/")));
  }
  select.addEventListener("change",()=>open(lessons.findIndex(l=>l.key===select.value),1,true,!!movies[select.value]));
  window.addEventListener("hashchange",()=>route(true));
  route(false);
})();
