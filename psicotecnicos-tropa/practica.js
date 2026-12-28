(() => {
  const page = document.body.dataset.page;
  function count(kind, tag = page) {
    if (location.hostname !== "andymartin1991.github.io" || !tag || navigator.doNotTrack === '1' || navigator.globalPrivacyControl || !window.fetch) return;
    fetch('https://psicotecnicos-tropa-bot.andymartin1991.workers.dev/m/' + kind + '/web_seo/' + tag,
      {method:'POST', mode:'no-cors', keepalive:true, credentials:'omit', referrerPolicy:'no-referrer'}).catch(()=>{});
  }
  function origin() {
    const known = ['instagram','facebook','telegram','tiktok','youtube','x','google','bing'];
    const utm = new URLSearchParams(location.search).get('utm_source');
    if (known.includes(utm)) return utm;
    if (!document.referrer) return 'directa';
    const host = new URL(document.referrer).hostname;
    if (host === location.hostname) return 'interna';
    const domains = {google:['google.es','google.com'],bing:['bing.com'],x:['x.com','twitter.com','t.co'],
      telegram:['t.me','telegram.org'],youtube:['youtube.com','youtu.be']};
    return known.find(key=>(domains[key] || [key+'.com']).some(d=>host===d || host.endsWith('.'+d))) || 'otras';
  }
  function visible() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange',visible);
    count('visit');
    count('origin',origin());
  }
  document.addEventListener('visibilitychange',visible);
  visible();
  window.ptMeasure = count;
  if (page === 'trucos') {
    const seen=new Set(), hints=document.querySelectorAll('article details');
    for (const hint of hints) hint.addEventListener('toggle',()=>{
      if (!hint.open || seen.has(hint)) return;
      if (!seen.size) count('begin');
      seen.add(hint);
      if (seen.size===hints.length) count('complete');
    });
  }
  if (page === 'espacial') {
    const cards = new Set();
    document.addEventListener('click',e=>{
      const card=e.target.closest('article');
      if(!card || !e.target.closest('button') || cards.has(card)) return;
      if (!cards.size) count('begin');
      cards.add(card);
      if (cards.size === document.querySelectorAll('article').length) count('complete');
    });
  }
  const calc = document.querySelector('#pt-calc');
  if (calc) {
    const update = () => {
      const out = calc.querySelector('output');
      if (!calc.checkValidity()) {out.textContent='Introduce una nota de 0 a 10 y un baremo de 0 a 40.';return;}
      const n = Math.max(0, Math.ceil((+calc.goal.value - +calc.points.value * .075)*15 - 1e-9));
      out.textContent=n>105?'Con esos méritos ni 105 aciertos alcanzan la nota elegida.':
        'Objetivo orientativo de '+n+' aciertos. Puedes dejar sin acertar hasta '+(105-n)+' preguntas, entre errores y blancos.';
    };
    calc.addEventListener('input',update);
    calc.onsubmit=e=>e.preventDefault();
    update();
  }
  const quiz = document.querySelector('#pt-quiz');
  if (!quiz) return;
  const cards = [...quiz.querySelectorAll('article')];
  const exam = page === 'simulacro';
  const display = document.querySelector('#pt-score');
  let done=0, hits=0, timer, end, started=false, closed=false;
  function begin() {
    if (!started) count('begin');
    started=true;
  }
  function finish() {
    if (closed) return;
    closed=true;
    clearInterval(timer);
    count('complete');
    cards.forEach(card=>{
      card.hidden=false;
      card.querySelectorAll('.pt-options button').forEach((b,i)=>{
        b.disabled=true;
        if (card.dataset.miss===String(i)) b.dataset.result='bad';
        if (+card.dataset.answer===i) b.dataset.result='ok';
      });
      card.querySelector('.pt-hint').hidden=false;
    });
    display.textContent='Resultado · '+hits+' de '+cards.length+' aciertos. '+(cards.length-done)+' sin contestar. Revisa las explicaciones bajo cada ejercicio.';
    document.querySelector('#pt-reset').hidden=false;
    if (exam) {
      document.querySelector('#pt-time').textContent='Prueba terminada';
      display.focus();
    }
  }
  if (exam) {
    const start=document.querySelector('#pt-start');
    quiz.hidden=true;
    start.onclick=()=>{
      begin();
      start.hidden=true;
      quiz.hidden=false;
      end=Date.now()+420000;
      const tick=()=>{
        const t=Math.max(0,Math.ceil((end-Date.now())/1000));
        document.querySelector('#pt-time').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+' restantes';
        if (!t) finish();
      };
      timer=setInterval(tick,500);
      tick();
      display.focus();
    };
  }
  for (const card of cards) {
    const hide=card.querySelector('.pt-hide');
    if(hide) hide.onclick=()=>{
      begin();
      card.querySelector('.pt-memory').hidden=true;
      card.querySelector('.pt-options').hidden=false;
      card.querySelector('.pt-options button').focus();
    };
    const options=[...card.querySelectorAll('.pt-options button')];
    options.forEach((b,i)=>b.onclick=()=>{
      if (closed || b.disabled) return;
      if (exam && Date.now()>=end) return finish();
      begin();
      const correct=+card.dataset.answer;
      if (i===correct) hits++;
      done++;
      options.forEach(o=>o.disabled=true);
      if (!exam) {
        b.dataset.result=i===correct?'ok':'bad';
        options[correct].dataset.result='ok';
        card.querySelector('.pt-hint').hidden=false;
      } else {
        b.textContent='Tu respuesta · '+b.textContent;
        if(i!==correct) card.dataset.miss=i;
      }
      display.textContent=done+' de '+cards.length+' respuestas';
      if(done===cards.length) finish();
    });
  }
  document.querySelector('#pt-reset').onclick=()=>location.reload();
})();
