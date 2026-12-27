(() => {
  'use strict';
  for (const c of document.querySelectorAll('#ao-sound-motion, #ao-footer-motion')) init(c);
  function init(c) {
  const ctx = c.getContext('2d', {alpha:false});
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const names = ['silver','spectrum','blue','orbit','gold','current','particles'];
  const chosen = names.indexOf(new URLSearchParams(location.search).get('theme'));
  const TAU = Math.PI*2;
  let w=0,h=0,dpr=1,raf=0,last=0,elapsed=(Number(c.dataset.phase)||0)*1000,prev=0,visible=true;
  const clamp = (x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  const smooth = x=>{x=clamp(x); return x*x*(3-2*x);};
  function resize(){
    const b=c.getBoundingClientRect();
    w=Math.max(1,b.width);h=Math.max(1,b.height);
    dpr=Math.min(devicePixelRatio||1,1.75);
    c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    render(elapsed);
  }
  function edgeGradient(rgb, opacity){
    const g=ctx.createLinearGradient(0,0,w,0);
    g.addColorStop(0,'rgba('+rgb+','+opacity*.19+')');
    g.addColorStop(.12,'rgba('+rgb+','+opacity+')');
    g.addColorStop(.37,'rgba('+rgb+','+opacity*.48+')');
    g.addColorStop(.50,'rgba('+rgb+','+opacity*.18+')');
    g.addColorStop(.65,'rgba('+rgb+','+opacity*.48+')');
    g.addColorStop(.86,'rgba('+rgb+','+opacity+')');
    g.addColorStop(1,'rgba('+rgb+','+opacity*.23+')');
    return g;
  }
  function glow(x,y,r,rgb,alpha){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba('+rgb+','+alpha+')');
    g.addColorStop(1,'rgba('+rgb+',0)');
    ctx.fillStyle=g;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function wave(t,blue=false){
    // Continuous moving, bending wave surfaces. Geometry is recalculated each frame.
    const N=blue?54:44;
    const bands=blue?2:1;
    glow(w*.13,h*.60,w*.34,blue?'22,91,162':'119,161,187',blue?.13:.075);
    glow(w*.87,h*.43,w*.32,blue?'22,106,173':'135,173,191',blue?.13:.08);
    for(let b=0;b<bands;b++){
      for(let i=0;i<N;i++){
        const p=i/(N-1),z=p-.5;
        const br=Math.pow(Math.sin(Math.PI*p),.8);
        const highlight=.5+.5*Math.sin(p*Math.PI*3.4+t*.3+b);
        const rgb = blue ? (b===0?'59,158,249':'161,214,245') : '198,218,229';
        ctx.strokeStyle=edgeGradient(rgb,(blue?.13:.22)*(.40+.60*highlight)*(.45+.55*br));
        ctx.lineWidth=(i%9===0?1.36:.72);
        ctx.beginPath();
        for(let x=-12,idx=0;x<=w+12;x+=Math.max(3,w/220),idx++){
          const u=x/w;
          // Three slowly changing coupled oscillations produce a fluid ribbon, no whole-image pan.
          const spread=h*(.04+.18*Math.pow(Math.abs(u-.50)*2,1.25));
          const a=blue?.19:.18;
          const main=h*a*Math.sin(u*TAU*(blue?1.16:.83)-t*(blue?.47:.33)+b*2.1);
          const secondary=h*.075*Math.sin(u*TAU*1.8+t*.26+z*3.1+b*1.2);
          const twist=spread*(z*2)*Math.cos(u*TAU*.76+t*.20+b);
          const y=h*(blue?(b===0?.57:.48):.52)+main+secondary+twist;
          if(idx===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();
      }
    }
  }
  function rings(t){
    // Two fields of expanding interference rings, rather than a rotating flat picture.
    glow(w*.13,h*.54,w*.37,'168,110,38',.105);
    glow(w*.90,h*.50,w*.32,'181,130,61',.10);
    for(let side=0;side<2;side++){
      const cx=w*(side===0?.13:.87),cy=h*(side===0?.55:.44);
      const size=Math.max(w*.38,h*.90);
      for(let j=0;j<27;j++){
        const r=((j/27+t*.018+(side*.1))%1);
        const R=size*(.11+r*.95);
        const fade=Math.sin(Math.PI*r);
        ctx.strokeStyle='rgba(218,178,113,'+(.18*fade*(j%4===0?1.65:1))+')';
        ctx.lineWidth=j%4===0?1.35:.7;
        ctx.beginPath();
        for(let k=0;k<=180;k++){
          const a=k/180*TAU;
          const ripple=1+.022*Math.sin(a*4+t*.40+j*.16);
          let x=Math.cos(a)*R*ripple;
          let y=Math.sin(a)*R*.43*ripple;
          const angle=side===0?-.38:.38;
          const xx=cx+x*Math.cos(angle)-y*Math.sin(angle);
          const yy=cy+x*Math.sin(angle)+y*Math.cos(angle);
          if(k===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);
        }
        ctx.closePath();ctx.stroke();
      }
    }
  }
  function particles(t){
    // Dots move as a three-dimensional-looking traveling sound field.
    const cols=84,rows=22;
    glow(w*.10,h*.60,w*.32,'37,108,155',.11);
    glow(w*.90,h*.40,w*.28,'44,117,159',.08);
    for(let r=rows-1;r>=0;r--){
      const p=r/(rows-1);
      for(let j=0;j<cols;j++){
        const u=j/(cols-1);
        const side=Math.pow(Math.abs(u-.5)*2,.63);
        const x=w*u + Math.sin(p*3+t*.21+u*5)*h*.013;
        const v=Math.sin(u*TAU*1.08-t*.42+p*2.7);
        const y=h*(.50+(p-.5)*.72 + v*.085+Math.sin(u*TAU*2.1+p*4+t*.27)*.045);
        const bright=.5+.5*Math.sin(u*TAU*2.2-t*.6+p*3);
        const a=(.04+.46*bright)*(.20+.80*side)*(.3+.7*p);
        const radius=(.42+1.4*p)*(.55+.45*bright);
        ctx.fillStyle='rgba(120,199,235,'+a+')';
        ctx.beginPath();ctx.arc(x,y,radius,0,TAU);ctx.fill();
        if((j+r*7)%37===0 && bright>.72)glow(x,y,radius*5,'109,196,240',.14*side);
      }
    }
  }
  function spectrum(t){
    // Copper harmonic spectrum: each frequency band breathes independently.
    glow(w*.12,h*.53,w*.26,'187,79,36',.15);
    glow(w*.86,h*.49,w*.28,'183,92,46',.13);
    const N=112;
    for(let j=0;j<N;j++){
      const u=j/(N-1),x=w*u,edge=Math.pow(Math.abs(u-.5)*2,.64);
      const envelope=.28+.72*Math.pow(.5+.5*Math.sin(u*TAU*2.5-t*.48),1.5);
      const harmonic=.22+.78*Math.pow(.5+.5*Math.sin(u*53+t*.85+Math.sin(u*19-t*.36)*2.3),1.7);
      const amp=h*(.035+.35*envelope*harmonic)*(.28+.72*edge);
      const y=h*(.50+.06*Math.sin(u*TAU-t*.28));
      const g=ctx.createLinearGradient(0,y-amp,0,y+amp);
      g.addColorStop(0,'rgba(238,142,91,0)');
      g.addColorStop(.27,'rgba(223,125,78,'+(.47*edge+.06)+')');
      g.addColorStop(.5,'rgba(255,207,164,'+(.58*edge+.08)+')');
      g.addColorStop(.73,'rgba(188,78,53,'+(.42*edge+.05)+')');
      g.addColorStop(1,'rgba(238,142,91,0)');
      ctx.strokeStyle=g;ctx.lineWidth=Math.max(.65,w/N*.28);
      ctx.beginPath();ctx.moveTo(x,y-amp);ctx.lineTo(x,y+amp);ctx.stroke();
    }
  }
  function orbit(t){
    // Harmonic orbits precess, expand and contract in opposing directions.
    for(let side=0;side<2;side++){
      const cx=w*(side?.91:.09),cy=h*(side?.49:.53);
      const r=Math.max(h*.49,w*.19);
      glow(cx,cy,r*1.9,'119,65,180',.14);
      for(let j=0;j<33;j++){
        const z=j/32,phase=t*.16*(side?1:-1)+z*.9+side*1.4;
        const R=r*(.35+z*1.05),squash=.43+.22*Math.sin(t*.25+z*2.8);
        const a0=phase+z*.48;
        ctx.strokeStyle='rgba(184,150,247,'+(.07+.16*Math.sin(Math.PI*z))*(j%6===0?1.5:1)+')';
        ctx.lineWidth=j%6===0?1.3:.65;ctx.beginPath();
        for(let k=0;k<=168;k++){
          const a=k/168*TAU;
          const radius=R*(1+.09*Math.cos(3*a+phase*2)+.045*Math.sin(5*a-phase));
          const x=radius*Math.cos(a),y=radius*squash*Math.sin(a);
          const xx=cx+x*Math.cos(a0)-y*Math.sin(a0),yy=cy+x*Math.sin(a0)+y*Math.cos(a0);
          if(k===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);
        }
        ctx.closePath();ctx.stroke();
      }
    }
  }
  function current(t){
    // A turquoise interference mesh: waves travel across and through the grid.
    glow(w*.11,h*.61,w*.30,'17,133,117',.14);
    glow(w*.90,h*.41,w*.31,'24,128,138',.13);
    const rows=30,cols=90;
    const point=(u,v)=>{
      const a=Math.sin(u*TAU*1.4-v*2.2-t*.65);
      const b=Math.cos(v*TAU*.78+u*TAU*.85+t*.43);
      return [w*u+h*.035*Math.sin(v*TAU+u*6+t*.35),h*(.50+(.75+.09*a)*(v-.5)+.13*a+.07*b)];
    };
    for(let i=0;i<rows;i++){
      const v=i/(rows-1);
      ctx.strokeStyle=edgeGradient('106,232,205',.19+.13*Math.sin(Math.PI*v));
      ctx.lineWidth=i%5===0?1.2:.6;ctx.beginPath();
      for(let j=0;j<=cols;j++){
        const [x,y]=point(j/cols,v); if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    for(let j=0;j<=cols;j+=3){
      const u=j/cols,edge=Math.pow(Math.abs(u-.5)*2,.7);
      ctx.strokeStyle='rgba(85,196,183,'+(.06+.12*edge)+')';ctx.lineWidth=.65;ctx.beginPath();
      for(let i=0;i<=rows;i++){
        const [x,y]=point(u,i/rows);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
  }
  function paintTheme(n,t,alpha){
    ctx.save();ctx.globalAlpha=alpha;
    if(n===0)wave(t,false);
    if(n===1)spectrum(t);
    if(n===2)wave(t,true);
    if(n===3)orbit(t);
    if(n===4)rings(t);
    if(n===5)current(t);
    if(n===6)particles(t);
    ctx.restore();
  }
  function render(ms){
    if(!w||!h)return;
    const t=ms/1000;
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#070b10');bg.addColorStop(.55,'#101b25');bg.addColorStop(1,'#0a1017');
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    if(chosen>=0 || reduce.matches)paintTheme(chosen>=0?chosen:0,t,1);
    else{
      const length=17, fade=4.6, n=Math.floor(t/length)%names.length, x=t%length;
      paintTheme(n,t,1);
      if(x>length-fade){
        const f=smooth((x-length+fade)/fade);
        // Repaint the two moving fields with complementary alpha during the dissolve.
        ctx.fillStyle=bg;
        ctx.globalAlpha=f;ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;
        paintTheme((n+1)%names.length,t,f);
      }
    }
    // Quiet central negative space keeps the brand dominant.
    const v=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,Math.min(w*.50,h*1.18));
    v.addColorStop(0,'rgba(6,10,15,.61)');
    v.addColorStop(.44,'rgba(6,10,15,.27)');
    v.addColorStop(1,'rgba(6,10,15,0)');
    ctx.fillStyle=v;ctx.fillRect(0,0,w,h);
  }
  function tick(now){
    if(!prev)prev=now;
    elapsed+=Math.min(now-prev,50);prev=now;
    if(now-last>29){render(elapsed);last=now;}
    raf=requestAnimationFrame(tick);
  }
  function start(){
    cancelAnimationFrame(raf);prev=0;
    if(visible&&!document.hidden&&!reduce.matches)raf=requestAnimationFrame(tick);
    else render(elapsed);
  }
  const observer=new ResizeObserver(resize);
  observer.observe(c);
  document.addEventListener('visibilitychange',start);
  reduce.addEventListener('change',start);
  resize();start();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{
      if(visible!==entry.isIntersecting){visible=entry.isIntersecting;start();}
    },{rootMargin:'80px'}).observe(c);
  }
  }
})();
