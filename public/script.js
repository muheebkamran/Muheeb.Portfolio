(() => {
  'use strict';

  const normalize = (value) => String(value || '').trim().toLowerCase();

  function enhanceRepositories(browser) {
    const controls = browser.querySelector('[data-repository-controls]');
    const search = browser.querySelector('[data-repository-search]');
    const buttons = Array.from(browser.querySelectorAll('[data-filter]'));
    const results = browser.querySelector('[data-results-count]');
    const empty = browser.querySelector('[data-no-results]');
    const cards = Array.from(browser.querySelectorAll('[data-repo-card]')).map((element) => ({
      element,
      categories: normalize(element.dataset.category).split(/\s+/),
      searchText: normalize(element.dataset.search || element.textContent),
    }));

    // An incomplete enhancement must leave the original directory usable.
    if (!controls || !search || !buttons.length || !cards.length || !results || !empty) return;

    const selected = buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
    let category = selected ? normalize(selected.dataset.filter) : 'all';

    function render() {
      const terms = normalize(search.value).split(/\s+/).filter(Boolean);
      let visible = 0;

      cards.forEach((card) => {
        const matchesCategory = category === 'all' || card.categories.includes(category);
        const matchesSearch = terms.every((term) => card.searchText.includes(term));
        card.element.hidden = !matchesCategory || !matchesSearch;
        if (!card.element.hidden) visible += 1;
      });

      buttons.forEach((button) => {
        button.setAttribute('aria-pressed', String(normalize(button.dataset.filter) === category));
      });
      results.textContent = `${visible} ${visible === 1 ? 'repository' : 'repositories'} shown`;
      empty.hidden = visible !== 0;
    }

    search.addEventListener('input', render);
    search.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && search.value) {
        search.value = '';
        render();
      }
    });

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        category = normalize(button.dataset.filter) || 'all';
        render();
      });
    });

    browser.querySelectorAll('[data-reset-filters]').forEach((button) => {
      button.addEventListener('click', () => {
        search.value = '';
        category = 'all';
        render();
        search.focus({ preventScroll: true });
      });
    });

    render();
    controls.hidden = false;
  }

  function copyWithSelection(text) {
    if (typeof document.execCommand !== 'function') return false;

    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.setAttribute('aria-label', 'Email address to copy');
    field.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px;';

    try {
      document.body.appendChild(field);
      field.focus({ preventScroll: true });
      field.select();
      return document.execCommand('copy') === true;
    } catch {
      return false;
    } finally {
      field.remove();
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  function enhanceEmailCopy(button) {
    const area = button.closest('[data-copy-area]') || button.parentElement;
    const status = (area && area.querySelector('[data-copy-status]')) || document.querySelector('[data-copy-status]');
    const email = button.dataset.copyEmail || 'muheebkamran53@gmail.com';
    if (!status) return;

    let copying = false;
    button.addEventListener('click', async () => {
      if (copying) return;
      copying = true;
      button.setAttribute('aria-busy', 'true');
      status.textContent = 'Copying email address…';
      let copied = false;

      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          try {
            await navigator.clipboard.writeText(email);
            copied = true;
          } catch {
            copied = copyWithSelection(email);
          }
        } else {
          copied = copyWithSelection(email);
        }
      } catch {
        copied = false;
      } finally {
        status.textContent = copied
          ? 'Email address copied.'
          : `Copy could not complete. Select ${email} or use the email link.`;
        copying = false;
        button.removeAttribute('aria-busy');
      }
    });
    button.hidden = false;
  }

  function initialize() {
    document.querySelectorAll('[data-repository-browser]').forEach(enhanceRepositories);
    document.querySelectorAll('[data-copy-email]').forEach(enhanceEmailCopy);
    if (typeof window.print === 'function') {
      document.querySelectorAll('[data-print-resume]').forEach((button) => {
        button.addEventListener('click', () => window.print());
        button.hidden = false;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();

// Keep the sample independent from the app and its data.
const checks = document.querySelector('.checks');
if (checks) {
  checks.addEventListener('change', () => {
    const count = checks.querySelectorAll(":checked").length;
    document.querySelector(".screen progress").value = count;
    document.querySelector(".meter").textContent = count + "/3";
  });
}

function setupMotion() {
  const stage = document.querySelector('.stage');
  const keys = Array.from(document.querySelectorAll('.key'));
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(-1, Math.min(1,n));
  let x=0, y=0, frame=0;
  function paint() {
    frame=0;
    const progress = motion.matches ? 0 : Math.min(1, scrollY / innerHeight);
    document.documentElement.style.setProperty('--scroll',scrollY / Math.max(1,document.documentElement.scrollHeight-innerHeight));
    if(stage) {
      stage.classList.toggle('focused',progress>.11);
      stage.style.setProperty('--lift',progress*90+'px');
    }

    keys.forEach((key,i)=>{
      const direction = i%2 ? -1 : 1;
      key.style.setProperty('--rx',(-20+y*24+progress*200*direction)+'deg');
      key.style.setProperty('--ry',(28+x*36+progress*315*direction)+'deg');
      key.style.setProperty('--dy',(-progress*(i+1)*64+y*10)+'px');
      key.style.setProperty('--dx',(direction*x*17)+'px');
    });
    scenes.forEach((scene,i)=>{
      const rect=scene.getBoundingClientRect();
      const t=motion.matches ? 0 : clamp((rect.top+rect.height/2-innerHeight/2)/innerHeight*1.6);
      const sign=i%2 ? -1 : 1;
      scene.style.setProperty('--tilt',(3+t*13-y*4)+'deg');
      scene.style.setProperty('--turn',sign*(-5+t*14+x*6)+'deg');
      scene.style.setProperty('--spin',sign*(-2+t*6)+'deg');
      scene.style.setProperty('--fan',(93-20*Math.abs(t))+'%');
    });
  }
  function update(){if(!frame) frame=requestAnimationFrame(paint)}
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  window.addEventListener('pointermove',e=>{
    if(motion.matches || e.pointerType==='touch') return;
    x=2*e.clientX/innerWidth-1;
    y=2*e.clientY/innerHeight-1;
    update();
  });
  motion.addEventListener('change',()=>{x=y=0;update()});
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.add('enter');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.case>div:first-child,.notes,.detail-panel,.repo-card,.assignment-card,.resume-section').forEach(el=>observer.observe(el));
  paint();
}
setupMotion();

const numberControl = document.querySelector('#number');
if(numberControl) numberControl.addEventListener('input',()=>{
  const n = numberControl.valueAsNumber;
  document.querySelector('#operand').textContent = n;
  document.querySelector('output[for="number"]').value = n*n;
  const dot = document.querySelector(".plot circle");
  dot.setAttribute("cx", 50 + n * .9);
  dot.setAttribute("cy", 95 - 90 * (n / 50) ** 2);
});

// Each face matches a link in document order. Keep rotation continuous across 360°.
const dial=document.querySelector('.turntable');
if(dial){
  const links=[...document.querySelectorAll('.channels a')];
  let turns=0, startX=null, dragged=false;
  const rotate=steps=>{
    turns+=steps;
    dial.style.setProperty('--yaw',(-24-turns*90)+'deg');
    const label=links[(turns%4+4)%4].querySelector('strong').textContent;
    dial.setAttribute('aria-label',label+' logo. Rotate to the next logo');
  };
  links.forEach((link,i)=>{
    const show=()=>rotate(((i-turns)%4+6)%4-2);
    link.addEventListener('pointerenter',show);
    link.addEventListener('focus',show);
  });
  dial.addEventListener('pointerdown',e=>{
    startX=e.clientX;
    dragged=false;
    dial.setPointerCapture(e.pointerId);
  });
  dial.addEventListener('pointermove',e=>{
    if(startX===null||Math.abs(e.clientX-startX)<38)return;
    rotate(e.clientX<startX?1:-1);
    startX=e.clientX;
    dragged=true;
  });
  dial.addEventListener('lostpointercapture',()=>{startX=null});
  dial.addEventListener('click',e=>{if(!dragged||!e.detail)rotate(1)});
  dial.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      rotate(e.key==='ArrowRight'?1:-1);
    }
  });
  dial.hidden=false;
}

// Keep tilt local to the preview, with a stable hit area.
const fineMotion = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
for (const poster of document.querySelectorAll('.poster')) {
  poster.addEventListener('pointermove', event => {
    if (!fineMotion.matches) return;
    const rect = poster.getBoundingClientRect();
    poster.style.setProperty('--pitch', (0.5 - (event.clientY - rect.top) / rect.height) * 28 + 'deg');
    poster.style.setProperty('--yaw', ((event.clientX - rect.left) / rect.width - 0.5) * 36 + 'deg');
  });
  poster.addEventListener('pointerleave', () => {
    poster.style.removeProperty('--pitch');
    poster.style.removeProperty('--yaw');
  });
}
