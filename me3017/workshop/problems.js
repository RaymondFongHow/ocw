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
  const reader = OCWReader.mount('#step-host',{
    onChange({key,step}){
      if (key !== active.key) return;
      current = step;
      sketch.replaceChildren();
      if (active.plot && step===active.eq.length) sketch.append(trace(active));
      formula(math,active.eq[step-1]);
      document.title = active.ref + ' · ' + active.title + ' · Step ' + step + ' | ME 3017';
      for (const [i,a] of Array.from($('worked').querySelectorAll('a')).entries())
        if (i+1===step) a.setAttribute('aria-current','step'); else a.removeAttribute('aria-current');
    },
    onBoundary(delta){
      const index = sequence.indexOf(active);
      const target = index < 0 ? null : sequence[index+delta];
      if (target) navigate(target, delta>0 ? 1 : target.eq.length);
      else if (delta > 0) practice();
    }
  });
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
    reader.open({...active, label:active.code, previous:label(prev),next:label(next),
      image:k=>'workshop/'+active.key+'/'+pad(k)+'.webp?v='+active.version},n);
  }
  function toggle(show){
    $('steps').hidden = !show;
    $('try').textContent = show ? 'Hide solution' : 'Show steps';
    $('try').setAttribute('aria-expanded', String(show));
    if (show) present(current);
    else reader.close();
  }
  function navigate(row,n){
    const hash='#'+row.key+'/'+n;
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
      OCWReader.text($('ask'),row.ask);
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
    toggle(true);
    if(focus){
      reader.focus();
      document.querySelector('.viewer').scrollIntoView({block:'start'});
    }
  }
  function renderSolution(){
    if (!solution.open || $('worked').children.length) return;
    const row=active;
    row.eq.forEach((tex,i)=>{
      const item=make('li'), a=make('a','Step '+(i+1)), equation=make('div',null,'formula');
      a.href='#'+row.key+'/'+(i+1);
      activate(a,()=>{solution.open=false;navigate(row,i+1)});
      formula(equation,tex);
      item.append(a,equation,OCWReader.typeset(make('p',row.notes[i])));
      if (row.plot && i===row.eq.length-1) item.append(trace(row));
      $('worked').append(item);
    });
  }
  solution.addEventListener('toggle',renderSolution);
  $('try').addEventListener('click',()=>toggle($('steps').hidden));
  activate($('answer'),()=>{if ($('steps').hidden)toggle(true);solution.open=true;renderSolution();go(solution.querySelector('summary'))});
  activate($('test'),practice);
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
    desc.append(make('small',row.skill+' · '+row.eq.length+' steps'));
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
      const text=normalize([r.ref, r.title, r.skill, r.set, r.key, r.tags,titles[r.lesson],r.askIndex || r.ask].join(' '));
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
    open(row,step,!first);
    if(jump){ if(jump==='coverage')$('coverage').open=true;go($(jump)); }
  }
  filter();window.addEventListener('hashchange',()=>route(false));route(true);
})();
