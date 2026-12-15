// Hao Fang · ME 3017. The shared reader owns the image, callout and step URL.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const {rows, titles} = window.problems3017;
  const pad = n => String(n).padStart(2,'0');
  const make = (tag,text,cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  const formula = (el,tex) => {
    if (window.katex) katex.render(tex,el,mathOptions3017);
    else el.textContent = tex;
  };
  const go = el => {
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'start'});
  };
  const panel = $('practice'), solution = $('solution');
  const math = make('div',null,'formula');
  let active, current = 1, visible = rows, sequence = rows;
  const links = new Map();
  const captions = {
    h3q1:'The step settles at \\(1.5\\,\\mathrm{mm}\\). The periodic command keeps the follower moving.',
    h3q2a:'A unit-area road impulse produces a large wheel transient and slower body motion. The two panels have different scales.',
    h3q2b:'At \\(500\\,\\mathrm{N\\,s/m}\\) the rising and falling edges excite separate bursts. The plot shows the first \\(2\\,\\mathrm{s}\\) of the \\(5\\,\\mathrm{s}\\) RMS test.',
    h3q3:'Averaging roughly halves the largest angle while retaining the same peak trolley speed.',
    h4q5:'Electrical power briefly goes negative as the drive returns energy. Its mean over a full cycle is positive.'
  };
  function trace(row){
    const fig=make('figure',null,'trace'), img=make('img');
    img.src='workshop/'+row.key+'/response.svg?v='+row.plot;
    img.alt=row.title+' · Time histories';
    fig.append(img,OCWReader.typeset(make('figcaption',captions[row.key])));return fig;
  }
  const sketch=make('div');
  const dialog=$('prompt-dialog'), recall=make('button','Question');
  recall.type='button';
  recall.id='recall';
  recall.setAttribute('aria-haspopup','dialog');
  const stepPath=(row,n)=>'#'+row.key+'/'+(n===1?'1':'s'+n);
  function buildQuestion(row){
    const sheet=make('section',null,'question-sheet');
    sheet.setAttribute('aria-label','Question');
    const facts=make('div',null,'facts');
    const graphic=window.figure3017(row.key);
    const context=make('div',null,'setup');
    for(const line of row.setup)context.append(make('p',line));
    if(graphic)facts.append(graphic);
    facts.append(context);
    const tasks=make('ol',null,'tasks');
    for(const part of row.tasks)tasks.append(make('li',part));
    sheet.append(facts,make('h3','Your task'+(row.tasks.length>1?'s':'')),tasks);
    return OCWReader.typeset(sheet);
  }
  let prompt;
  recall.addEventListener('click',()=>{
    $('prompt-title').textContent=active.ref+' · '+active.title;
    const copy=prompt.cloneNode(true);
    copy.hidden=false;
    $('prompt-copy').replaceChildren(copy);
    $('return').textContent='Back to step '+current;
    dialog.showModal();
    dialog.scrollTop=0;
  });
  $('return').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',e=>e.stopPropagation());
  dialog.addEventListener('close',()=>{if(!recall.hidden)recall.focus({preventScroll:true})});

  const reader = OCWReader.mount('#step-host',{
    onChange({key,step}){
      if (key !== active.key) return;
      const crossingQuestion=(current===1)!==(step===1);
      current = step;
      sketch.replaceChildren();
      const question=step===1;
      recall.hidden=question;
      solution.hidden=document.querySelector('.meta').hidden=question;
      if(question){
        solution.open=panel.open=false;
        math.replaceChildren();
        $('step-next').textContent='Next →';
      }else{
        if (active.plot && step===active.eq.length+1) sketch.append(trace(active));
        formula(math,active.eq[step-2]);
      }
      if(crossingQuestion && $('ocw-reader').getBoundingClientRect().top<0)
        $('ocw-reader').scrollIntoView({block:'start'});
      document.title = active.ref + ' · ' + active.title + ' · Step ' + step + ' | ME 3017';
      for (const [i,a] of Array.from($('worked').querySelectorAll('a')).entries())
        if (i+2===step) a.setAttribute('aria-current','step'); else a.removeAttribute('aria-current');
    },
    onBoundary(delta){
      const index = sequence.indexOf(active);
      const target = index < 0 ? null : sequence[index+delta];
      if (target) navigate(target, delta>0 ? 1 : target.eq.length+1);
      else if (delta > 0) practice();
    }
  });
  // Keep a pending image change from moving the lesson behind a modal.
  new MutationObserver(()=>{
    recall.disabled=$('ocw-reader').getAttribute('aria-busy')==='true';
  }).observe($('ocw-reader'),{attributes:true,attributeFilter:['aria-busy']});
  $('expand-board').before(recall);
  $('step-note').after(math,sketch);
  function practice(){
    panel.open = true;
    go(panel.querySelector('summary'));
  }
  function present(n){
    const i=sequence.indexOf(active);
    const label = a => a && a.code;
    const next = i>=0 && sequence[i+1];
    const prev = i>0 && sequence[i-1];
    const row=active;
    reader.open({...row, label:row.code, previous:label(prev),next:label(next),
      question:prompt, stepPath:k=>stepPath(row,k),
      notes:['',...row.notes],focus:['',...row.focus],anchors:[null,...row.anchors],
      chapters:[{step:1,label:'Question'},...row.chapters.map((c,i)=>({
        step:c.step+1,label:row.chapters.length===1?'Worked solution':'Solution · Part '+(i+1)
      }))],
      image:k=>'workshop/'+row.key+'/'+pad(k-1)+'.webp?v='+row.version},n);
  }
  function navigate(row,n){
    const hash=stepPath(row,n);
    if (location.hash !== hash) history.pushState(null,'',hash);
    open(row,n,true);
  }
  function activate(a,action) {
    a.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button) return;
      e.preventDefault();action();
    });
  }
  function open(row,n,focus){
    if(dialog.open)dialog.close();
    if (!visible.includes(row)) reset();
    if (sequence !== visible){
      reader.close();
      sequence=visible;
    }
    if (active !== row){
      links.get(active?.key)?.removeAttribute('aria-current');
      active=row;
      const link=links.get(row.key);
      link.setAttribute('aria-current','true');
      const nav=$('list');
      nav.scrollTop += link.getBoundingClientRect().top - nav.getBoundingClientRect().top - 62;
      $('ref').textContent=row.ref+' · '+(row.key.startsWith('m')?'Original mock':'Worked variant');
      $('title').textContent=row.title;
      prompt=buildQuestion(row);
      $('lesson').textContent=pad(row.lesson)+' · '+titles[row.lesson];
      $('lesson').href='./#studio-'+pad(row.lesson)+'/1';
      $('formula').href='studio/Formulas.pdf#page='+row.page;
      $('apply').hidden=!row.workshop;
      if(row.workshop) $('apply').href='./#studio-22/'+row.workshop;
      $('again').href='#'+row.key+'/1';
      panel.open=solution.open=false;
      window.me3017Practice.show(row.lesson);
      $('worked').replaceChildren();
      math.replaceChildren();
    }
    current=n;
    present(n);
    if(focus){
      reader.focus();
      document.querySelector('.viewer').scrollIntoView({block:'start'});
    }
  }
  function renderSolution(){
    if (!solution.open || $('worked').children.length) return;
    const row=active;
    row.eq.forEach((tex,i)=>{
      const item=make('li'), a=make('a','Step '+(i+2)), equation=make('div',null,'formula');
      a.href=stepPath(row,i+2);
      activate(a,()=>{solution.open=false;navigate(row,i+2)});
      formula(equation,tex);
      item.append(a,equation,OCWReader.typeset(make('p',row.notes[i])));
      if (row.plot && i===row.eq.length-1) item.append(trace(row));
      $('worked').append(item);
    });
  }
  solution.addEventListener('toggle',renderSolution);
  activate($('again'),()=>navigate(active,1));
  activate($('find'),()=>{go($('catalog'));$('set').focus({preventScroll:true})});
  const groups = new Map();
  for(const row of rows){
    if (!groups.has(row.set)){
      $('set').add(new Option(row.set,row.set));
      const group=make('section');
      group.append(make('h3',row.set));
      $('list').append(group);
      groups.set(row.set,group);
    }
    const a=make('a',null,'episode'), desc=make('span',row.title);
    desc.append(make('small',row.eq.length+' worked steps'));
    a.href='#'+row.key+'/1';
    a.append(make('span',row.number,'time'),desc);
    activate(a,()=>navigate(row,1));
    groups.get(row.set).append(a);links.set(row.key,a);
  }
  const normalize = s => s.toLowerCase().replace(/homework/g,'hw').replace(/[^a-z0-9]+/g,'');
  function filter(){
    const raw=$('search').value.trim().toLowerCase()
      .replace(/\b(?:homework|hw|h)\s*([1-9])(?:\s*[.:-]?\s*(?:q(?:uestion)?\s*)?(\d+[a-f]?))?\b/g,(_,h,q)=>'hw'+h+(q?'q'+q:''))
      .replace(/midterm\s*(?:q(?:uestion)?\s*)?(\d+)\b/g,'midtermq$1');
    const q=raw.split(/\s+/).map(normalize);
    visible=rows.filter(r=>{
      const text=normalize([r.ref, r.title, r.skill, r.set, r.key, r.tags,titles[r.lesson],r.askIndex, ...r.setup, ...r.tasks].join(' '));
      const ok=(!$('set').value||r.set===$('set').value)&&q.every(t=>/^midtermq\d+$/.test(t)?normalize(r.ref)===t:text.includes(t));
      links.get(r.key).hidden=!ok;
      return ok;
    });
    for(const [key,g] of groups)g.hidden=!visible.some(row=>row.set===key);
    $('found').textContent=visible.length===0?'No matches':visible.length+(visible.length===1?' problem':' problems');
    $('list').scrollTop=0;
  }
  function reset(){$('set').value=$('search').value='';filter()}
  $('clear').addEventListener('click',reset);
  $('set').addEventListener('change',filter);
  $('search').addEventListener('input',filter);
  function route(first) {
    const {key,step}=OCWReader.anchor();
    let row=rows.find(r=>r.key===key);
    if (!row && !first && key) return;
    if (!row) row=rows[0];
    const jump=first&&['resources','catalog','coverage'].includes(key)?key:null;
    // Old numbered links after the opener refer to the original worked boards.
    const part=location.hash.split('/')[1]||'';
    const n=/^s[0-9]+$/.test(part)?Number(part.slice(1)):step>1?step+1:1;
    open(row,n,!first);
    if(jump){ if(jump==='coverage')$('coverage').open=true;go($(jump)); }
  }
  filter();window.addEventListener('hashchange',()=>route(false));route(true);
})();
