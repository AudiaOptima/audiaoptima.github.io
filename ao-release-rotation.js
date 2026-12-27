/* One independent inactivity timer per release collection. */
(() => {
  'use strict';
  const HOLD_MS = 60000;
  window.createReleaseRotation = ({button, roots, interval, offset=0, advance}) => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const initialLabel = button.getAttribute('aria-label') || 'Browse next release';
    const nextLabel = initialLabel.replace(/^Browse next/i,'Next');
    let deadline=0, timeout, generation=0;
    const arrow=button.querySelector('span');
    const navigation=document.createElement('div');
    navigation.className='release-navigation';
    const back=document.createElement('button');
    back.type='button';
    back.className='video-browse video-back';
    back.id=button.id.replace(/-browse$/, '-back');
    back.setAttribute('aria-label',initialLabel.replace(/^Browse next/i,'Previous'));
    const backArrow=document.createElement('span');
    backArrow.textContent='‹';
    backArrow.setAttribute('aria-hidden','true');
    back.append(backArrow,document.createTextNode(' BACK'));
    button.before(navigation);
    navigation.append(back,button);
    const label=document.createTextNode('BROWSE ');
    button.replaceChildren(label, arrow);
    function render(manual) {
      label.nodeValue=manual?'NEXT ':'BROWSE ';
      button.classList.toggle('is-next',manual);
      back.hidden=!manual;
      button.setAttribute('aria-label',manual?nextLabel:initialLabel);
    }
    function cancel() {clearTimeout(timeout); generation++;}
    function schedule(delay=interval) {
      cancel();
      const token=generation;
      if(deadline) {
        const remaining=deadline-Date.now();
        if(remaining<=0) {
          deadline=0; render(false);
        } else {
          timeout=setTimeout(()=>{if(token===generation) schedule();},remaining);
          return;
        }
      }
      if(document.hidden || reduced.matches) return;
      timeout=setTimeout(()=>{
        if(token!==generation) return;
        advance(false);
        schedule();
      },delay);
    }
    function activate() {
      deadline=Date.now()+HOLD_MS;
      render(true);
      schedule();
    }
    for(const root of roots) {
      // Capture before a link or native media control runs; clicks outside this
      // collection never affect its inactivity deadline.
      root.addEventListener('pointerdown',activate,true);
      root.addEventListener('click',activate,true);
      root.addEventListener('keydown',event=>{
        if(event.key==='Enter'||event.key===' ') activate();
      },true);
    }
    button.addEventListener('click',()=>{activate();advance(true,1);});
    back.addEventListener('click',()=>{activate();advance(true,-1);});
    document.addEventListener('visibilitychange',()=>schedule());
    reduced.addEventListener('change',()=>schedule());
    render(false);
    schedule(interval+offset);
    return {activate};
  };
})();
