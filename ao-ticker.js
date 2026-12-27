(() => {
  'use strict';
  for(const ticker of document.querySelectorAll('.ao-ticker')){
    const track=ticker.querySelector('.ao-ticker-track');
    const group=track?.querySelector('.ao-ticker-group');
    if(!group)continue;
    const speed=ticker.classList.contains('ao-ticker-bottom')?29:34;
    function fit(){
      const width=group.getBoundingClientRect().width;
      if(!width||!ticker.clientWidth)return;
      const copies=Math.ceil(ticker.clientWidth/width)+2;
      while(track.children.length<copies){
        const copy=group.cloneNode(true);
        copy.setAttribute('aria-hidden','true');
        track.append(copy);
      }
      while(track.children.length>copies)track.lastElementChild.remove();
      track.style.setProperty('--ticker-distance',width+'px');
      track.style.setProperty('--ticker-duration',width/speed+'s');
      ticker.setAttribute('data-ready','');
    }
    const observer=new ResizeObserver(fit);
    observer.observe(ticker);
    observer.observe(group);
    document.fonts?.ready.then(fit);
    fit();
  }
})();
