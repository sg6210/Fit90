/* Fit90: selector entre rutina normal y entrenadora guiada.
   Se integra con app.js existente; no reemplaza las rutinas ni el historial. */
(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const style = document.createElement('style');
  style.textContent = `
    .fit90-mode-switch{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:5px;background:#191d27;border:1px solid #3b4252;border-radius:15px;margin:14px 0 8px}
    .fit90-mode-btn{border:0;border-radius:11px;background:transparent;color:#aeb5c4;padding:12px 8px;font-weight:800;font-size:12px;cursor:pointer}
    .fit90-mode-btn.active{background:#c6f36a;color:#151811;box-shadow:0 4px 14px #0005}
    .fit90-mode-hint{font-size:12px;line-height:1.5;color:#a3a7b4;margin:6px 2px 12px}
    .fit90-coach-focus{border-color:#9bbd4e;box-shadow:0 12px 30px #0004}
    .fit90-exercise-selected{border-color:#c6f36a!important;background:#20251d!important;box-shadow:0 0 0 1px #c6f36a33}
    .fit90-voice{width:100%;margin-top:8px;background:#303747;color:#f4f5f8;border:1px solid #596477;border-radius:12px;padding:11px;font-weight:700}
    #sessionContent[hidden]{display:none!important}
    .guide-art svg{animation:fit90Float 3.2s ease-in-out infinite}
    .guide-art .motion-arrow{animation:fit90Arrow 1.1s linear infinite}
    @keyframes fit90Float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
    @keyframes fit90Arrow{to{stroke-dashoffset:-16}}
    @media(max-width:360px){.fit90-mode-btn{font-size:11px;padding:11px 5px}}
  `;
  document.head.appendChild(style);

  let mode = 'current';
  const session = $('#session');
  const guide = $('#guidedWorkout');
  const list = $('#sessionContent');
  if (!session || !guide || !list) return;

  const switcher = document.createElement('div');
  switcher.className = 'fit90-mode-switch';
  switcher.setAttribute('role','group');
  switcher.setAttribute('aria-label','Modo de entrenamiento');
  switcher.innerHTML = `
    <button type="button" class="fit90-mode-btn active" data-fit90-mode="current">Rutina actual</button>
    <button type="button" class="fit90-mode-btn" data-fit90-mode="coach">Entrenadora virtual</button>`;
  const hint = document.createElement('p');
  hint.className = 'fit90-mode-hint';
  hint.id = 'fit90ModeHint';
  hint.textContent = 'Consulta tu rutina y selecciona cualquier ejercicio para ver su demostración.';
  guide.parentNode.insertBefore(switcher, guide);
  switcher.parentNode.insertBefore(hint, guide);

  function applyMode(next) {
    mode = next;
    $$('.fit90-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.fit90Mode === mode));
    list.hidden = mode === 'coach';
    guide.classList.toggle('fit90-coach-focus', mode === 'coach');
    hint.textContent = mode === 'coach'
      ? 'Sigue la sesión paso a paso. Usa el temporizador y escucha la indicación antes de comenzar.'
      : 'Tu rutina completa permanece visible. Selecciona un ejercicio para que la entrenadora te lo demuestre.';
  }
  switcher.addEventListener('click', e => {
    const b = e.target.closest('[data-fit90-mode]');
    if (b) applyMode(b.dataset.fit90Mode);
  });

  function addVoiceButton() {
    const actions = $('.guide-actions', guide);
    if (!actions || $('.fit90-voice', actions)) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fit90-voice';
    btn.textContent = '🔊 Escuchar cómo hacer este ejercicio';
    btn.addEventListener('click', () => {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
        if (typeof toast === 'function') toast('La voz no está disponible en este navegador.');
        return;
      }
      const e = (typeof guidedItems !== 'undefined') ? guidedItems[guidedIndex] : null;
      if (!e) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        `${e.name}. ${e.desc}. ${e.tip}. Respira de forma continua y no aguantes el aire.`
      );
      utterance.lang = 'es-GT';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    });
    actions.appendChild(btn);
  }

  // La demostración existente se vuelve a dibujar cuando cambia el ejercicio.
  if (typeof window.renderGuide === 'function') {
    const originalRenderGuide = window.renderGuide;
    window.renderGuide = function(...args) {
      const result = originalRenderGuide.apply(this,args);
      addVoiceButton();
      return result;
    };
  }

  // En el modo rutina, tocar una tarjeta cambia la demostración sin marcarla.
  list.addEventListener('click', e => {
    const card = e.target.closest('.exercise[data-ex]');
    if (!card || e.target.closest('input,a,button,label')) return;
    const index = Number(card.dataset.ex);
    if (!Number.isInteger(index) || typeof guidedItems === 'undefined' || !guidedItems[index]) return;
    guidedIndex = index;
    guidedSet = 1;
    guidedMode = 'ready';
    guidedSeconds = 0;
    if (typeof window.stopGuided === 'function') window.stopGuided();
    $$('.exercise',list).forEach(x => x.classList.toggle('fit90-exercise-selected', x === card));
    if (typeof window.renderGuide === 'function') window.renderGuide();
    guide.scrollIntoView({behavior:'smooth',block:'nearest'});
  });

  // Cada vez que se abre otra rutina, volver a la vista habitual y sincronizar selección.
  if (typeof window.openRoutine === 'function') {
    const originalOpenRoutine = window.openRoutine;
    window.openRoutine = function(...args) {
      const result = originalOpenRoutine.apply(this,args);
      applyMode('current');
      $$('.exercise',list).forEach((card,i) => card.classList.toggle('fit90-exercise-selected',i===0));
      return result;
    };
  }

  applyMode('current');
})();
