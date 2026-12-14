// Course adapter for the unmodified OCW storyboard reader. Hao Fang
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const all=window.studio3017;
  const key=id=>'studio-'+id;
  const pad=n=>String(n).padStart(2,'0');
  const links=[], chapters=[];
  const rows=all.map((l,i)=>({
    key:key(l.id),label:'Lesson '+l.id,title:l.title,
    notes:l.steps.map(s=>s[1]),
    focus:window.focus3017[l.id].focus, anchors:window.focus3017[l.id].anchors,
    chapters:l.sections.map(([step,label])=>({step,label})),
    image:n=>'studio/'+l.id+'/'+pad(n)+'.webp?v='+l.v,
    pdf:'studio/'+l.id+'/boards.pdf?v='+l.v,
    previous:i?'Lesson '+all[i-1].id:null,
    next:i+1<all.length?'Lesson '+all[i+1].id:null,
    hint:i===all.length-1?'End of the course. Test your reasoning in the final practice set.':undefined
  }));
  const make=(tag,txt,cls)=>{
    const el=document.createElement(tag);if(txt)el.textContent=txt;if(cls)el.className=cls;return el;
  };
  const goLink=(href,label,cls)=>{
    const a=make('a',label,cls);a.href=href;
    a.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();
      if(location.hash!==href)history.pushState(null,'',href);
      route(true);
    });
    return a;
  };
  let active=-1;
  const panel=$('practice');
  function openPractice(){
    panel.open=true;
    panel.querySelector('summary').focus({preventScroll:true});
    panel.scrollIntoView({block:'start'});
  }
  const reveal=make('div'),formulae=make('div');
  reveal.id='topic';formulae.id='maths';
  const code={
    17:'A = [0 1; -5 -2];\nB = [0; 0.5];\nsys = ss(A,B,[1 0],0);',
    18:"t = (0:0.01:8)';\nf = 6*ones(size(t));\ny = lsim(sys,f,t,[0.1; 0.4]);"
  };
  const reader=OCWReader.mount('#step-host',{
    onBoundary(delta){
      const dest=active+delta;
      if(dest===rows.length)return openPractice();
      if(dest<0)return;
      open(dest,delta>0?1:rows[dest].notes.length,true);
    },
    onChange({key:k,step,section}){
      const lesson=all[active];if(!lesson||key(lesson.id)!==k)return;
      const [label,,equations,think]=lesson.steps[step-1];
      document.title=lesson.id+' · '+lesson.title+' · Step '+step+' | ME 3017';
      OCWReader.text(reveal,(think?'Pause and predict · ':'')+label);
      formulae.replaceChildren();
      for(const expr of equations){
        const eq=make('div');
        if(window.katex)katex.render(expr,eq,mathOptions3017);else eq.textContent=expr;
        formulae.append(eq);
      }
      if(lesson.id==='07' && code[step])formulae.append(make('pre',code[step]));
      chapters.forEach((link,i)=>i===section?link.setAttribute('aria-current','step'):link.removeAttribute('aria-current'));
      $('boards').href=rows[active].pdf+'#page='+step;
      $('guide').href='studio/Formulas.pdf'+(lesson.id==='21'?'#page='+[3,3,2,2,5,5][section]:'');
    }
  });
  $('step-note').before(reveal);$('step-note').after(formulae);
  function open(i,step,focus){
    if(active!==i){
      const l=all[i];active=i;
      links.forEach((a,j)=>j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
      reveal.textContent='';formulae.replaceChildren();
      $('category').textContent='Lesson '+l.id+' of '+all.length+' · '+l.group;
      $('lesson-title').textContent=l.title;
      OCWReader.text($('goal'),l.goal);
      $('prior').replaceChildren('Builds on ');
      if(i===0)$('prior').append('basic speed and force.');
      else for(const p of l.needs.split(' ')){
        $('prior').append(goLink('#'+key(p)+'/1','Lesson '+p),' ');
      }
      $('transfer').textContent=l.transfer;
      OCWReader.text($('next'),l.next+' ');
      if(i+1<rows.length)$('next').append(goLink('#'+rows[i+1].key+'/1','Continue to Lesson '+all[i+1].id));
      chapters.length=0;
      $('sections').replaceChildren();
      for(const [start,title] of l.sections){
        const li=make('li'),link=goLink('#'+key(l.id)+'/'+start,null,'chapter');
        link.append(make('span',pad(start),'time'),make('span',title));
        li.append(link);chapters.push(link);$('sections').append(li);
      }
      panel.open=false;
      window.me3017Practice.show(l.id);
    }
    reader.open(rows[i],step);
    if(focus)reader.focus();
  }
  let list;
  all.forEach((l,i)=>{
    if(i===0||all[i-1].group!==l.group){
      const group=make('section');list=make('ol');
      group.append(make('h3',l.group),list);$('lecture-list').append(group);
    }
    const li=make('li'),link=goLink('#'+key(l.id)+'/1',null,'episode');
    const count=make('span',String(l.steps.length),'time');
    count.setAttribute('aria-label',l.steps.length+' steps');
    link.append(make('span',l.id,'time'),make('span',l.title),count);
    links.push(link);li.append(link);list.append(li);
  });
  $('jump-list').addEventListener('click',e=>{
    e.preventDefault();$('lessons').focus({preventScroll:true});$('lessons').scrollIntoView({block:'start'});
  });
  function route(focus){
    const dest=OCWReader.anchor();
    const i=rows.findIndex(l=>l.key===dest.key);
    if(i>=0)open(i,dest.step,focus);
    else if(active===-1||!dest.key)open(0,1,focus);
  }
  window.addEventListener('hashchange',()=>route(true));
  route(Boolean(location.hash));
})();
