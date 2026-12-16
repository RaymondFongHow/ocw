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
  const promptPane=$('prompt');
  const stepPath=(row,n)=>'#'+row.key+'/'+n;
  // One row per lettered task, in the same order as the question.
  // Each link points to the public 12-page PDF. The last field is print-only.
  const formulaLocations = {
    f1q1: [
      ['Transform', [[2,'Time signal','Left column, ramp row and the delayed pair at the bottom. Check where the shifted clock starts.']],
        'p. 1, left · Delayed inputs and pulses. Find the ramp row.'],
      ['Area check', [[2,'Unilateral Laplace pairs','The first row distinguishes step height from impulse area. The integral definition is on the review sheet.']],
        'p. 1, left · One-sided Laplace transform. Look for the defining integral above the pairs.']
    ],
    f1q2: [
      ['Time constant', [[5,'Constant input after the switch','Left, find the exponential containing the initial and final readings. The graph at right is a step example.']],
        'p. 7, lower left · §2. Find the two-reading log ratio under First-order response.'],
      ['Later reading', [[5,'First-order response','Left, find the time-dependent gap above the initial-slope equation.']],
        'p. 7, lower left · §2. Use the zero-IC impulse row for a decay.']
    ],
    f1q3: [
      ['Indicated motion', [[2,'Time signal','Left, compare the ramp and exponential rows. The worked split at lower right has only simple poles.']],
        'p. 7, lower left · §2, Zero-IC ramp. For repeated poles see p. 1, center.'],
      ['Lasting gap', [[5,'First-order response','Top left, identify the time constant. The constant-input final reading applies only to a held command.']],
        'p. 7, left · Zero-IC ramp. Compare the command with the terms that persist.']
    ],
    f1q4: [
      ['Overshoot and coefficient', [[6,'Second-order response','Lower right, find fractional overshoot under “Standard step from rest”. At left find the polynomial with leading coefficient one.']],
        'p. 7, right · §5, Step metrics → parameters. Compare with §3 in the center.']
    ],
    f1q5: [
      ['Transfer function', [[2,'Unilateral Laplace pairs','Left, find the step, ramp and time-weighted exponential entries. Check which entry describes the input.']],
        'p. 1, left · One-sided Laplace transform. See W1 at right for the step input.'],
      ['Long-time behavior', [[2,'Time signal','Compare the time factors in the second and third rows, especially the exponential multiplier.']],
        'p. 13, upper left · Poles and stability. Look for the origin in the pole classification.']
    ],
    f1q6: [
      ['Peak spacing', [[6,'Read a decaying trace','Right, find the difference between successive peak times. The damped frequency is at lower left.']],
        'p. 7, right · §5, Damped period. Find damped frequency in §3, center.']
    ],
    f1q7: [
      ['Sinusoidal output', [[7,'Steady motion of a stable system','Left, follow the magnitude and phase entries to the output sine. Check the phase units.']],
        'p. 8, left · §8, Frequency-response principle. Find the first-order low-pass case.']
    ],
    f1q8: [
      ['Individual forces', [[10,'Choose the physical action','Top left, identify the present value, accumulated value and rate. The sheet differentiates measured motion. This question gives the error slope.']],
        'p. 12, lower left · What the P, I and D terms do. Match each gain to the units of its input.'],
      ['Net force', [[10,'Choose the physical action','Read the signs across the first equation. Check which signal the derivative acts on before combining the forces.']],
        'p. 12, left · PID action. Check the signed terms against the error convention.']
    ],
    f1q9: [
      ['Suppressed frequency', [[7,'Steady motion of a stable system','Left, locate the amplitude multiplying the output sine. Read the linear magnitude before the dB row.']],
        'p. 9, upper left · §1, Sinusoidal response. Find the frequency substitution beside the complex-number rules.']
    ],
    f1q10: [
      ['Stable range', [[9,'Routh test for a cubic','Right, find the first-column entries for general coefficients. The worked cubic below uses a different shift.']],
        'p. 13, top center · A fast cubic test. Use this question’s coefficients.'],
      ['Endpoints', [[9,'Routh test for a cubic','Right, locate the strict positivity condition and the footer about a zero row.']],
        'p. 13, top right · Test the endpoints separately. Compare the two boundary cases.']
    ],
    f1q11: [
      ['Voltage to speed', [[4,'Use one balance per store','Right, find the motor equation by the back EMF and torque constants.'],[3,'Rotate counterclockwise','Right, find shaft inertia beside the disk.']],
        'p. 6, top left · Motor voltage to belt speed. Check the rim-speed conversion.'],
      ['Final reading', [[5,'Constant input after the switch','Left, find the steady reading immediately below the first-order balance.']],
        'p. 14, left · Final value theorem. Locate the step input and check the pole condition.']
    ],
    f2: [
      ['Chamber and piston', [[4,'Use one balance per store','Right, find hydraulic storage. This row uses volume flow. The question specifies mass flow.'],[11,'Convert pressure to force','Left, find the pressure arrow on the piston face.']],
        'p. 11, center · Practice final II. Use the pump and piston sketch with the balances directly below.'],
      ['Transfer function', [[2,'Carry the pre-switch values','Upper right, find both derivative transforms. The pressure-driven example on p. 11 has a different input.']],
        'p. 11, center · Under the piston balances, find the mechanical polynomial and the two transformed equations.'],
      ['Independent test', [[6,'Normalize the balance','Left, check the quadratic factor for a decaying pair. Check the separate linear factor too.'],[7,'Steady motion of a stable system','Left, find the output sine. For the offset use the steady gain of the replacement model.']],
        'p. 13, upper left · Poles and stability. Then p. 8, top center · Split a mixed input. Compare p. 11, center, Part II.3 with different data.']
    ],
    f3: [
      ['Force and moment', [[12,'Upward motion and counterclockwise tilt','Left, compare the two attachment heights. The picture assumes equal arms and fixed supports.'],[3,'Translate to the right','Lower left, find the spring with a moving support.']],
        'p. 11, right · Practice final III. Match rear and front to the two labeled lever arms.'],
      ['State equations', [[4,'Pick independent storage variables','Left, find the position and velocity pair above the matrix form.']],
        'p. 11, right · State and stiffness forms. Read the order of the four states first.'],
      ['Frequencies and end motion', [[8,'Undamped free motion','Upper right, find the determinant and mode-vector rows.'],[12,'Separate the two balances','Right, look for the symmetric platform frequencies.']],
        'p. 11, right · Symmetric case under State and stiffness forms. See p. 10, left, for the mode workflow.']
    ],
    f4: [
      ['Plant alone', [[6,'Normalize the balance','Left, locate the characteristic polynomial. The pole pair below is restricted to the underdamped case.']],
        'p. 13, upper left · Poles and stability. Start with the plant denominator.'],
      ['Gains and error', [[9,'Opposing load before plant','Left, find the command ratio with the load set to zero.'],[10,'Stable unity feedback','Right, find the final error limit. The gain example on the left uses a different plant and derivative signal.']],
        'p. 12, center · Hand pole and specification design. For the error use p. 14, left, Tracking and the final value.'],
      ['Sketch and timing', [[2,'Time signal','Left, find the time-weighted exponential for a repeated pole.'],[6,'Second-order response','Read the numerator restriction above the peak formulas and the warning in the footer.']],
        'p. 12, center · Exact checks. Compare the sketch at right with your own gains, peak and settling band.']
    ],
    f5: [
      ['Magnitude and phase', [[7,'Steady motion of a stable system','Left, find the quadrant-aware angle and dB conversion. The right column describes just one pole.']],
        'p. 9, left · Complex numbers, keep the quadrant. Find the factor table in the center column.'],
      ['Required drive', [[7,'Steady motion of a stable system','Left, identify the output phase and amplitude in the sine row. Here only the AC component is requested.']],
        'p. 9, left · Work backward from a desired output. See p. 11, lower right, for a different inverse Bode example.']
    ]
  };
  function formulaLookup(rows){
    const box=make('details',null,'sheet-lookup');
    box.append(make('summary','Find it on the formula sheet'),
      make('div','Links open the public 12-page PDF in a new tab. Print references use the separate 14-page review guide.','lookup-key'));
    rows.forEach(([label,refs,printed],i)=>{
      const part=make('div',null,'lookup-part');
      const letter=String.fromCharCode(97+i);
      part.append(make('strong',letter+') '+label));
      const pub=make('div');
      for(const [page,heading,cue] of refs){
        const line=make('div'), a=make('a','p. '+page+' · '+heading);
        a.href='studio/Formulas.pdf#page='+page;
        a.target='_blank';
        a.rel='noopener';
        line.append(a,' — '+cue);
        pub.append(line);
      }
      const print=make('div',null,'lookup-print');
      print.append(make('b','Print '),printed);
      part.append(pub,print);
      box.append(part);
    });
    return box;
  }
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
    if (formulaLocations[row.key]) sheet.append(formulaLookup(formulaLocations[row.key]));
    return OCWReader.typeset(sheet);
  }
  // The prompt is independent of the reader. Keep its scroll position and
  // formula disclosure intact while slides, chapters and display size change.
  const jumps=document.querySelectorAll('.question-nav [data-jump]');
  for(const button of jumps) button.addEventListener('click',()=>{
    const dest=promptPane.querySelector(button.dataset.jump);
    if(!dest)return;
    if(dest.matches('details'))dest.open=true;
    promptPane.scrollTop+=dest.getBoundingClientRect().top-promptPane.getBoundingClientRect().top-12;
    promptPane.focus({preventScroll:true});
  });
  // First worked step for each lettered part of the six longer sprint questions.
  const partStarts={f1q10:[1,5],f1q11:[1,5],f2:[1,5,7],f3:[1,7,10],f4:[1,2,6],f5:[1,7]};
  function markPart(key,step){
    const starts=partStarts[key];
    if(!starts)return;
    const tasks=promptPane.querySelectorAll('.tasks li');
    const index=starts.filter(n=>n<=step).length-1;
    const task=tasks[index];
    const prev=promptPane.querySelector('.tasks [aria-current]');
    if(!task||prev===task)return;
    prev?.removeAttribute('aria-current');
    task.setAttribute('aria-current','true');
    // Leave a formula lookup undisturbed. Scroll only when the student enters
    // a different part whose statement would otherwise be out of sight.
    if(promptPane.querySelector('details[open]'))return;
    if(!index){promptPane.scrollTop=0;return}
    const rect=task.getBoundingClientRect(),pane=promptPane.getBoundingClientRect();
    if(rect.top<pane.top||rect.bottom>pane.bottom)
      promptPane.scrollTop+=rect.top-pane.top-10;
  }
  function markCurrent(){
    for(const [i,a] of Array.from($('worked').querySelectorAll('a')).entries())
      if(i+1===current)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
  }
  const reader = OCWReader.mount('#step-host',{
    onChange({key,step}){
      if(key!==active.key)return;
      current=step;
      markPart(key,step);
      sketch.replaceChildren();
      if(active.plot && step===active.eq.length)sketch.append(trace(active));
      formula(math,active.eq[step-1]);
      document.title=active.ref+' · '+active.title+' · Step '+step+' | ME 3017';
      markCurrent();
    },
    onBoundary(delta){
      const index=sequence.indexOf(active);
      const target=index<0 ? null : sequence[index+delta];
      if(target)navigate(target,delta>0 ? 1 : target.eq.length);
      else if(delta>0)practice();
    }
  });
  $('ocw-reader').setAttribute('aria-label','Worked solution');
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
      chapters:row.chapters.map(c=>({step:c.step,label:row.chapters.length===1?'Worked solution':c.label})),
      image:k=>'workshop/'+row.key+'/'+pad(k)+'.webp?v='+row.version},n);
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
      promptPane.replaceChildren(buildQuestion(row));
      promptPane.scrollTop=0;
      for(const button of jumps)button.hidden=!promptPane.querySelector(button.dataset.jump);
      sketch.replaceChildren();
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
      const item=make('li'), a=make('a','Step '+(i+1)), equation=make('div',null,'formula');
      a.href=stepPath(row,i+1);
      activate(a,()=>{solution.open=false;navigate(row,i+1)});
      formula(equation,tex);
      item.append(a,equation,OCWReader.typeset(make('p',row.notes[i])));
      if (row.plot && i===row.eq.length-1) item.append(trace(row));
      $('worked').append(item);
    });
    markCurrent();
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
    // Numeric URLs are board numbers. The previous /sN format counted the prompt as step 1.
    const part=location.hash.split('/')[1]||'';
    const n=/^s[0-9]+$/.test(part)?Math.max(1,Number(part.slice(1))-1):step;
    open(row,n,!first);
    if(first && key===row.key)document.querySelector('.viewer').scrollIntoView({block:'start'});
    if(jump){ if(jump==='coverage')$('coverage').open=true;go($(jump)); }
  }
  filter();window.addEventListener('hashchange',()=>route(false));route(true);
})();
