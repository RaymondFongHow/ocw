/* ME 3345 earlier edition · Hao Fang. Frame times are from the original 24 fps cue lists. */
(() => {
"use strict";
const get=id=>document.getElementById(id);
const lessons=JSON.parse(get("lessons").textContent);
const player=get("video"),pick=get("episode-picker"),practice=get("practice");
const videoTab=get("show-video"),boardTab=get("show-board");
const label=i=>lessons[i] ? "Lesson "+lessons[i].number : null;
const data=i=>window.videoBoards[lessons[i].number];
let selected=-1,loaded=-1,page=1,reading=false,captionURL=null,captionsShowing=false;
let pending=null;
const positions=new Map();
const toPage=(i,seconds)=>{
  const times=data(i).starts;
  let n=1;
  while(n<times.length && seconds+.000001>=times[n]) n++;
  return n;
};
const prettyTime=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const reader=OCWReader.mount("#step-host",{
  onChange({key,step}){
    if(!reading||key!==lessons[selected].number)return;
    page=step;
    const l=lessons[selected], start=data(selected).starts[step-1];
    get("storyboard").href=l.pdf+"#page="+step;
    get("sync").textContent="Video at "+prettyTime(start);
    get("tag").textContent=label(selected)+" · "+data(selected).starts.length+" steps";
    document.title=l.title+" · Step "+step+" · ME 3345";
    window.renderMathInElement?.(get("step-note"),{
      delimiters:[{left:"\\(",right:"\\)",display:false}],throwOnError:false,trust:false,strict:"ignore"
    });
    get("step-host").dataset.current=key+"/"+step;
  },
  onBoundary(dir){
    const i=selected+dir;
    if(i===lessons.length){
      practice.open=true;practice.querySelector("summary").focus({preventScroll:true});
      practice.scrollIntoView({block:"start"});
    }else if(lessons[i]) choose(i,true,dir<0?data(i).starts.length:1);
  }
});
const groups = [
  [0,5,"Notation and conduction"], [6,7,"Transient conduction"],
  [8,9,"Radiation"], [10,12,"Convection"], [13,14,"Heat exchangers and coupled models"]
];
const buttons = new Map();
function timestamp(seconds) {
  const whole = Math.round(seconds);
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const tail = String(whole % 60).padStart(2, "0");
  return hours ? hours + ":" + String(minutes).padStart(2, "0") + ":" + tail : minutes + ":" + tail;
}
const finished = lessons.filter(lesson => lesson.video);
const totalDuration = finished.reduce((sum,lesson) => sum + lesson.duration,0);
get("course-runtime").textContent = " · " + finished.length + " lessons · " +
  timestamp(totalDuration) + (finished.length === lessons.length ? " total runtime" : " available runtime");
for (const [start,end,label] of groups) {
  const heading = document.createElement("h3");
  heading.textContent = label;
  const groupSeconds = lessons.slice(start,end+1).reduce((sum,lesson) => sum+lesson.duration,0);
  if (groupSeconds > 0) {
    const groupRuntime = document.createElement("span");
    groupRuntime.className = "time";
    groupRuntime.textContent = timestamp(groupSeconds);
    groupRuntime.setAttribute("aria-label","Group runtime "+timestamp(groupSeconds));
    heading.append(groupRuntime);
  }
  const menu = document.createElement("ol");
  for (const [index,lesson] of lessons.entries()) {
    if (index < start || index > end) continue;
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.className = "episode";
    button.type = "button";
    for (const [value,style] of [[lesson.number,"time"],[lesson.title,""],[lesson.video ? timestamp(lesson.duration) : "","time"]]) {
      const span = document.createElement("span");
      span.textContent = value;
      span.className = style;
      button.append(span);
    }
    button.addEventListener("click", () => choose(index,reading));
    pick.append(new Option(lesson.number+" · "+lesson.title,lesson.number));
    li.append(button);
    menu.append(li);
    buttons.set(index,button);
  }
  get("list").append(heading,menu);
}

function setLink(id,url){
  get(id).hidden=!url;
  if(url)get(id).href=url;
}
function selectLesson(i){
  if(selected===i)return;
  buttons.get(selected)?.removeAttribute("aria-current");
  selected=i;buttons.get(i).setAttribute("aria-current","true");
  const l=lessons[i];pick.value=l.number;
  get("title").textContent=l.title;
  practice.open=false;window.me3345Practice?.show(l.number);
  setLink("download",window.ocwVersionedVideo?.(l.video)??l.video);
  get("chapters").open=false;
  get("chapter-list").replaceChildren();
  for(const [j,c] of l.chapters.entries()){
    const entry=document.createElement("li"),btn=document.createElement("button");
    btn.type="button";btn.className="chapter";
    const end=l.chapters[j+1]?.time??l.duration;
    for(const [v,cls] of [[timestamp(c.time),"time"],[c.label,""],[timestamp(Math.round(end)-Math.round(c.time)),"time section-length"]]){
      const span=document.createElement("span");span.className=cls;span.textContent=v;btn.append(span);
    }
    btn.addEventListener("click",()=>{
      seek(c.time);player.play().catch(()=>{});get("format-bar").scrollIntoView({block:"start"});
    });
    entry.append(btn);get("chapter-list").append(entry);
  }
}
function seek(t){
  pending=t;
  if(player.readyState>=1){
    player.currentTime=t;pending=null;
  }
}
function syncTime(){
  if(reading||selected!==loaded)return;
  const time=pending??player.currentTime;
  get("sync").textContent="Step "+toPage(selected,time)+" / "+data(selected).starts.length;
}
player.addEventListener("loadedmetadata",()=>{
  if(loaded!==selected||reading)return;
  if(pending!==null)seek(pending);
  syncTime();
});
for(const e of ["timeupdate","seeked","seeking"])player.addEventListener(e,syncTime);
function loadVideo(i,at,autoplay){
  const l=lessons[i];
  if(loaded!==i){
    if(player.textTracks.length)captionsShowing=Array.from(player.textTracks).some(t=>t.mode==="showing");
    player.replaceChildren();
    if(captionURL)URL.revokeObjectURL(captionURL);
    loaded=i;pending=at;
    player.src=get("download").href;
    if(l.captions){
      const track=document.createElement("track");
      track.kind="captions";track.label="English";track.srclang="en";track.default=captionsShowing;
      captionURL=URL.createObjectURL(new Blob([l.captions],{type:"text/vtt"}));
      track.src=captionURL;player.append(track);
    }
    player.load();
  }else if(pending!==null||Math.abs(player.currentTime-at)>.00001)seek(at);
  syncTime();
  if(autoplay)player.play().catch(()=>{});
}
function choose(i,asBoard=false,n=null,autoplay=false,focus=true){
  if(!lessons[i])return;
  const l=lessons[i],b=data(i);
  if(!reading&&loaded===selected&&selected>=0){
    player.pause();
    positions.set(selected,pending??player.currentTime);
  }
  const time=autoplay?0:positions.get(i)??0;
  const current=toPage(i,time);
  const target=Math.max(1,Math.min(n??current,b.starts.length));
  selectLesson(i);reading=asBoard;
  videoTab.setAttribute("aria-pressed",String(!reading));
  boardTab.setAttribute("aria-pressed",String(reading));
  get("auto-advance").hidden=get("chapters").hidden=player.hidden=reading;
  get("step-host").hidden=!reading;
  setLink("storyboard",l.pdf);
  if(reading){
    page=target;
    reader.open({...b,key:l.number,title:l.title,label:label(i),pdf:l.pdf,
      previous:label(i-1),next:label(i+1),
      image:p=>"video-steps/"+l.number+"/"+String(p).padStart(2,"0")+".webp?v="+b.digest[p-1]
    },target);
    if(focus)reader.focus();
  }else{
    reader.close();
    const at=(n===null||target===current)?time:b.starts[target-1];
    get("tag").textContent=label(i)+" · "+timestamp(l.duration);
    document.title=l.title+" · Video · ME 3345";
    loadVideo(i,at,autoplay);
    try{history.replaceState(null,"","#"+l.number)}catch{}
  }
  if(focus&&!autoplay)get("format-bar").scrollIntoView({block:"start"});
}
boardTab.addEventListener("click",()=>{if(!reading)choose(selected,true)});
videoTab.addEventListener("click",()=>{if(reading)choose(selected,false,page)});
player.addEventListener("ended",()=>{
  if(!reading&&loaded===selected&&get("advance").checked&&selected+1<lessons.length)choose(selected+1,false,null,true,false);
});
pick.addEventListener("change",()=>choose(Number(pick.value),reading));
function route(focus){
  const {key,step}=OCWReader.anchor(),i=lessons.findIndex(l=>l.number===key);
  const asBoard=i>=0&&/^#\d{2}\/\d+$/.test(location.hash);
  choose(i<0?0:i,asBoard,asBoard?step:null,false,focus);
}
window.addEventListener("hashchange",()=>route(true));
route(false);
})();
