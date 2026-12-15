const __PAGES={"c0": "/", "c1": "/lectures-1-2", "c2": "/lectures-3-4", "c3": "/lectures-5-6", "c4": "/lectures-7-8", "c5": "/lecture-9-part-10", "c6": "/reference"};const __PAGE=(document.querySelector("article.chapter")||{}).id||"c0";
function __href(h){const m=/^#(c\d+)/.exec(h||"");if(!m||document.getElementById(m[1]))return h;const p=__PAGES[m[1]]||"/";return /-top$/.test(h)?p:p+h;}
const __VIDEOS={"1": "6YnLB0XbTnI", "2": "-Ggc37xLj_Y", "3": "p7TdPUcPoik", "4": "Lxh9RF5S-K0", "5": "Ml_fp9XkB8Y", "6": "yVnmHSAy3ck", "7": "Uni9dqyuuDM", "8": "8JAqLnTaZu4", "9": "AyO6wyu4DEg"};const __VTITLES={"1": "Course Overview", "2": "Test-Time Compute Scaling", "3": "Robust Verification", "4": "Learning from Feedback with Tools/Code", "5": "Planning and Multi-Step Reasoning", "6": "Train-Time Scaling / Scaling RL", "7": "Self-Improvement and Deep Research Agents", "8": "Agentic Evaluations and Long-Horizon Tasks", "9": "Future Research Areas"};
const CHAPTER_INIT={};
/* responsive, sharp canvases: logical size follows the figure's width, backing store follows device pixel ratio */
function __label(ctx,txt,x,y,al,col,font){ctx.font=font||'600 13px "Bricolage Grotesque", sans-serif';ctx.fillStyle=col||'#1A1D24';const a=al||'left';ctx.textAlign=a;
  const W=ctx.canvas._W||ctx.canvas.width,w=ctx.measureText(txt).width;let L=a==='left'?x:a==='right'?x-w:x-w/2;if(L<2)x+=2-L;else if(L+w>W-2)x-=L+w-(W-2);ctx.fillText(txt,x,y);}
function __lines(ctx,txt,maxW,font){ctx.font=font;const ws=String(txt).split(' ');const L=[];let cur='';ws.forEach(w=>{const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){L.push(cur);cur=w;}else cur=t;});if(cur)L.push(cur);return L;}
/* wrap text onto lines no wider than maxW; returns number of lines */
function __wrap(ctx,txt,x,y,maxW,al,col,font,lh){ctx.font=font||'600 13px "Bricolage Grotesque", sans-serif';const words=String(txt).split(' ');const lines=[];let cur='';
  words.forEach(w=>{const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w;}else cur=t;});if(cur)lines.push(cur);
  lines.forEach((l,i)=>__label(ctx,l,x,y+i*(lh||15),al||'center',col,font));return lines.length;}
function __setupCanvas(c){
  if(!c._W0){c._W0=+c.getAttribute('width')||860;c._H0=+c.getAttribute('height')||300;}
  let d=c.getBoundingClientRect().width;if(!(d>10))d=c._W0;
  const W=Math.round(Math.max(420,Math.min(c._W0,d)));
  const H=c._H0;
  const dpr=Math.min(3,window.devicePixelRatio||1);
  c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);c._W=W;c._H=H;c._narrow=W<560;
  c.style.aspectRatio=W+' / '+H;c.style.height='auto';
  const ctx=c.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);return ctx;}
CHAPTER_INIT.c1=function(){

const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const INK=css('--ink'),PEN=css('--pen'),RED=css('--red'),GREEN=css('--green'),RULE=css('--rule'),INK3=css('--ink-3'),HL=css('--hl');
const MONO='13px "JetBrains Mono", monospace', SANS='600 13px "Bricolage Grotesque", sans-serif';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- hero loop status + node highlighting ---------- */
const script=[
 ['n-goal','Goal: <b>fix the failing test in this repository</b>'],
 ['n-plan','Plan: <b>read the failing test, find the function it exercises</b>'],
 ['n-act','Act: <b>edit parser.py, change the delimiter handling</b>'],
 ['n-env','Environment: <b>pytest</b> runs 17 tests'],
 ['n-fb','Observe: <span class="bad">15 passed, 2 failed</span> — edge case with empty rows'],
 ['n-plan','Plan again: <b>handle empty rows before splitting</b>'],
 ['n-act','Act: <b>edit parser.py</b>, add guard'],
 ['n-env','Environment: <b>pytest</b> runs 17 tests'],
 ['n-fb','Observe: <span class="ok">17 passed</span> — verified'],
 ['n-done','<span class="ok">Done.</span> Stop condition met: tests pass and the goal is satisfied.']
];
let si=0;const status=document.getElementById('loopStatus');
function tick(){document.querySelectorAll('.node').forEach(n=>n.classList.remove('on'));
 const [id,txt]=script[si];document.querySelector('#'+id+' .node').classList.add('on');status.innerHTML=txt;si=(si+1)%script.length;}
tick();setInterval(tick,reduce?4000:1750);

/* ---------- helpers ---------- */
function setupCanvas(c){return __setupCanvas(c);}
function axes(ctx,W,H,m){ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(m.l,m.t);ctx.lineTo(m.l,H-m.b);ctx.lineTo(W-m.r,H-m.b);ctx.stroke();}
function label(ctx,txt,x,y,al,col,font){__label(ctx,txt,x,y,al,col||INK,font||SANS);}

/* ---------- scaling law sketch ---------- */
(function(){const c=document.getElementById('scaleCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:60,t:20,r:20,b:44};
 axes(ctx,W,H,m);label(ctx,'test loss (log)',m.l+8,m.t+4,'left');label(ctx,'compute · data · parameters (log)',W-m.r,H-10,'right');
 const x0=m.l,x1=W-m.r,y0=H-m.b,y1=m.t;
 const cols=[PEN,GREEN,RED],names=['compute','dataset size','parameters'],alpha=[0.05,0.095,0.076];
 names.forEach((n,i)=>{ctx.strokeStyle=cols[i];ctx.lineWidth=2.4;ctx.beginPath();
  for(let t=0;t<=1;t+=0.02){const x=x0+(x1-x0)*t;const y=y0-(y0-y1)*(0.15+0.7*(1-t)*(1-0.15*i))*1.0;if(t===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();
  ctx.fillStyle=cols[i];ctx.fillRect(x1-14,y1+10+i*18,12,3);label(ctx,n,x1-20,y1+15+i*18,'right',cols[i]);});
 label(ctx,'loss ∝ scale^−α',x0+8,y1+24,'left',INK3,MONO);
})();

/* ---------- pass@k explorer ---------- */
(function(){const c=document.getElementById('passkCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:66,t:24,r:24,b:48};
 const kS=document.getElementById('kSlider'),pS=document.getElementById('pSlider'),kO=document.getElementById('kOut'),pO=document.getElementById('pOut'),mix=document.getElementById('mixToggle'),cap=document.getElementById('passkCap');
 // heavy-tailed benchmark: 300 problems, p drawn from a log-uniform-ish mixture with a hard tail
 const probs=[];let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 for(let i=0;i<300;i++){const u=rnd();let p;if(u<0.45)p=0.3+0.7*rnd();else if(u<0.75)p=0.03+0.27*rnd();else if(u<0.93)p=0.002+0.03*rnd();else p=0.00005+0.002*rnd();probs.push(p);}
 const xk=k=>m.l+(W-m.l-m.r)*(Math.log10(k)/4), yv=v=>H-m.b-(H-m.t-m.b)*v;
 function draw(){const K=Math.pow(10,+kS.value),P=+pS.value;kO.value=Math.round(K).toLocaleString();pO.value=P.toFixed(3);
  ctx.clearRect(0,0,W,H);ctx.strokeStyle=RULE;ctx.lineWidth=1;[0.25,0.5,0.75,1].forEach(v=>{ctx.beginPath();ctx.moveTo(m.l,yv(v));ctx.lineTo(W-m.r,yv(v));ctx.stroke();label(ctx,(v*100)+'%',m.l-8,yv(v)+4,'right',INK3,MONO);});
  axes(ctx,W,H,m);[1,10,100,1000,10000].forEach(k=>{label(ctx,k.toLocaleString(),xk(k),H-m.b+18,'center',INK3,MONO);ctx.strokeStyle=RULE;ctx.beginPath();ctx.moveTo(xk(k),H-m.b);ctx.lineTo(xk(k),H-m.b+4);ctx.stroke();});
  label(ctx,'attempts k',W-m.r,H-8,'right');label(ctx,'coverage (pass@k)',m.l+4,m.t-8,'left');
  const curve=(fn,col,w,dash)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash||[]);ctx.beginPath();for(let e=0;e<=4;e+=0.02){const k=Math.pow(10,e);const y=yv(fn(k));if(e===0)ctx.moveTo(xk(k),y);else ctx.lineTo(xk(k),y);}ctx.stroke();ctx.setLineDash([]);};
  const fixed=[[0.7,'p = 0.7'],[0.3,'p = 0.3'],[0.05,'p = 0.05'],[0.005,'p = 0.005'],[0.0004,'p = 0.0004']];
  fixed.forEach(([p,n])=>{curve(k=>1-Math.pow(1-p,k),INK3,1.4);const lv=[0.9,0.75,0.6,0.45,0.3][fixed.findIndex(f=>f[0]===p)];const k50=Math.max(1.05,Math.min(9000,Math.log(1-lv)/Math.log(1-p)));label(ctx,W<560?n.replace('p = ',''):n,xk(k50)+7,yv(1-Math.pow(1-p,k50))+4,'left',INK3,MONO);});
  if(mix.checked){curve(k=>probs.reduce((s,p)=>s+1-Math.pow(1-p,k),0)/probs.length,GREEN,3);{const g=probs.reduce((s,p)=>s+1-Math.pow(1-p,10000),0)/probs.length;label(ctx,'mixed benchmark (300 problems, heavy tail)',W-m.r-4,yv(g)+18,'right',GREEN);}
   cap.textContent='Green: the average over a benchmark whose problems have wildly different p. Every individual problem saturates exponentially; the mixture keeps rising for four orders of magnitude because each budget increase unlocks the next-harder group. That is the aggregate power law.';}
  else cap.textContent='Coverage against attempts (log scale). Each grey curve is one problem with a fixed per-attempt success probability p. Blue is your p.';
  curve(k=>1-Math.pow(1-P,k),PEN,3);
  const yK=1-Math.pow(1-P,K);ctx.strokeStyle=PEN;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(xk(K),H-m.b);ctx.lineTo(xk(K),m.t);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle=PEN;ctx.beginPath();ctx.arc(xk(K),yv(yK),6,0,7);ctx.fill();
  const tx=Math.min(xk(K)+10,W-m.r-190);ctx.fillStyle=HL;ctx.fillRect(tx-4,yv(yK)-30,186,22);label(ctx,`pass@${Math.round(K).toLocaleString()} = ${(yK*100).toFixed(1)}%`,tx,yv(yK)-14,'left',INK,MONO);}
 [kS,pS,mix].forEach(el=>el.addEventListener('input',draw));draw();
})();

/* ---------- coverage vs selector ---------- */
(function(){const c=document.getElementById('gapCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:66,t:24,r:24,b:48};
 const probs=[];let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 for(let i=0;i<300;i++){const u=rnd();let p;if(u<0.4)p=0.3+0.7*rnd();else if(u<0.72)p=0.03+0.27*rnd();else if(u<0.92)p=0.002+0.03*rnd();else p=0.00005+0.002*rnd();probs.push(p);}
 const xk=k=>m.l+(W-m.l-m.r)*(Math.log10(k)/4), yv=v=>H-m.b-(H-m.t-m.b)*v;
 ctx.strokeStyle=RULE;[0.25,0.5,0.75,1].forEach(v=>{ctx.beginPath();ctx.moveTo(m.l,yv(v));ctx.lineTo(W-m.r,yv(v));ctx.stroke();label(ctx,(v*100)+'%',m.l-8,yv(v)+4,'right',INK3,MONO);});
 axes(ctx,W,H,m);[1,10,100,1000,10000].forEach(k=>label(ctx,k.toLocaleString(),xk(k),H-m.b+18,'center',INK3,MONO));label(ctx,'samples',W-m.r,H-8,'right');label(ctx,'problems solved',m.l+4,m.t-8,'left');
 const curve=(fn,col,w,dash)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash||[]);ctx.beginPath();for(let e=0;e<=4;e+=0.02){const k=Math.pow(10,e);const y=yv(fn(k));if(e===0)ctx.moveTo(xk(k),y);else ctx.lineTo(xk(k),y);}ctx.stroke();ctx.setLineDash([]);};
 const oracle=k=>probs.reduce((s,p)=>s+1-Math.pow(1-p,k),0)/probs.length;
 // majority vote: assume correct answer is the mode only when p>0.35; converges there, otherwise never
 const maj=k=>probs.reduce((s,p)=>{if(p>0.35)return s+(1-Math.exp(-k*Math.pow(p-0.35,2)*6));return s+p*Math.exp(-Math.log10(k)*0.6);},0)/probs.length;
 // learned reward model: recovers a fraction of the rest, imperfect, saturates
 const rm=k=>{const o=oracle(k),mj=maj(k);return mj+(o-mj)*0.45*(1-Math.exp(-Math.log10(k)*0.9));};
 curve(oracle,GREEN,3);curve(rm,PEN,2.4,[7,4]);curve(maj,RED,2.4);
 label(ctx,'oracle verifier (coverage)',xk(10000)-4,yv(oracle(10000))-8,'right',GREEN);
 label(ctx,'learned reward model',xk(10000)-4,yv(rm(10000))+16,'right',PEN);
 label(ctx,'majority vote',xk(10000)-4,yv(maj(10000))+16,'right',RED);
 ctx.strokeStyle=INK;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(xk(10000)-2,yv(oracle(10000)));ctx.lineTo(xk(10000)-2,yv(maj(10000)));ctx.stroke();ctx.setLineDash([]);
 label(ctx,'the gap',xk(10000)-8,(yv(oracle(10000))+yv(maj(10000)))/2+4,'right',INK,MONO);
})();

/* ---------- allocation bars ---------- */
(function(){const c=document.getElementById('allocCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,N=true,n0=W<780,m={l:n0?44:60,t:60,r:n0?8:20,b:50};
 const bins=[['easiest',0.25,'refine one draft'],['easy',0.4,'refine + verify'],['medium',0.7,'revise + search'],['hard',1.0,'explore widely'],['hardest',0.35,'often unsolvable: cap budget']];
 const bw=(W-m.l-m.r)/bins.length;axes(ctx,W,H,m);label(ctx,'inference budget',m.l+4,m.t-8,'left');label(ctx,'problem difficulty →',W-m.r,H-8,'right');
 bins.forEach(([n,v,s],i)=>{const x=m.l+bw*i+bw*0.18,w=bw*0.64,h=(H-m.t-m.b)*v*0.92,y=H-m.b-h;
  ctx.fillStyle=i===4?css('--red-soft'):css('--pen-soft');ctx.strokeStyle=i===4?RED:PEN;ctx.lineWidth=1.6;ctx.fillRect(x,y,w,h);ctx.strokeRect(x,y,w,h);
  label(ctx,n,x+w/2,H-m.b+18,'center');if(N){const f='12px "JetBrains Mono", monospace',L=__lines(ctx,s,bw*0.98,f);L.forEach((t,j)=>label(ctx,t,x+w/2,y-8-(L.length-1-j)*14,'center',i===4?RED:PEN,f));}else label(ctx,s,x+w/2,y-8,'center',i===4?RED:PEN,MONO);});
})();

/* ---------- breadth/depth segment ---------- */
document.querySelectorAll('[data-bd]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-bd]').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 document.getElementById('bd-b').style.display=b.dataset.bd==='b'?'':'none';document.getElementById('bd-d').style.display=b.dataset.bd==='d'?'':'none';}));

/* ---------- tabs ---------- */
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.remove('on'));document.querySelectorAll('.panel').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.getElementById('tab-'+b.dataset.tab).classList.add('on');}));

/* ---------- beam search ---------- */
(function(){const svg=document.getElementById('beamTree');if(!svg)return;const NS='http://www.w3.org/2000/svg';
 const levels=[
  [{x:430,y:30,s:null,keep:true,t:'prompt'}],
  [{x:130,s:0.2},{x:330,s:0.9},{x:530,s:0.6},{x:730,s:0.3}],
  [{x:230,s:0.4,p:1},{x:330,s:0.8,p:1},{x:480,s:0.7,p:2},{x:580,s:0.1,p:2}],
  [{x:280,s:0.85,p:1},{x:380,s:0.3,p:1},{x:430,s:0.95,p:2},{x:530,s:0.5,p:2}]];
 const ys=[30,110,190,270];let step=0;const log=document.getElementById('beamLog');
 function el(n,a){const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e;}
 function render(){svg.innerHTML='';
  levels.forEach((lv,li)=>{lv.forEach((n,ni)=>{if(li>step)return;const y=ys[li];
   if(li>0){const parents=levels[li-1].filter(p=>p.keep);const par=li===1?levels[0][0]:parents[n.p-1]||parents[0];
    svg.appendChild(el('line',{x1:par.x,y1:ys[li-1]+14,x2:n.x,y2:y-14,stroke:n.keep===false?RULE:(n.keep?PEN:INK),'stroke-width':n.keep?2.2:1.2}));}
   const g=el('g',{class:'n'+(n.keep===false?' dead':'')});
   const r=el('rect',{x:n.x-42,y:y-14,width:84,height:28,rx:6,fill:n.keep?HL:'#fff',stroke:n.keep===false?RULE:INK,'stroke-width':1.5});g.appendChild(r);
   const t=el('text',{x:n.x,y:y+5,'text-anchor':'middle','font-size':'13'});t.textContent=n.t||('score '+n.s.toFixed(2));g.appendChild(t);svg.appendChild(g);});});}
 function mark(li){const lv=levels[li];if(li===0)return;lv.forEach(n=>n.keep=undefined);const sorted=[...lv].sort((a,b)=>b.s-a.s);sorted.slice(0,2).forEach(n=>n.keep=true);sorted.slice(2).forEach(n=>n.keep=false);}
 const msgs=['Level 1: generated 4 first steps. PRM scores them. Keep the top 2 (0.9, 0.6); prune 0.2 and 0.3 before spending more on them.','Level 2: expand the two survivors, 2 continuations each. Keep 0.8 and 0.7. Note the 0.6 branch stays alive — the PRM was right to keep it.','Level 3: expand again. Best trace ends at 0.95. Total generations: 12, versus 64 for exhaustive expansion. The PRM decided which 52 never to write.'];
 document.getElementById('beamStep').addEventListener('click',()=>{if(step>=3){log.textContent='Search complete. Reset to run again.';return;}step++;mark(step);render();log.textContent=msgs[step-1];});
 document.getElementById('beamReset').addEventListener('click',()=>{step=0;levels.slice(1).forEach(l=>l.forEach(n=>n.keep=undefined));render();log.textContent='Start: one prompt, budget for 4 continuations per level, beam width 2.';});
 render();
})();

};
CHAPTER_INIT.c2=function(){

const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const INK=css('--ink'),PEN=css('--pen'),RED=css('--red'),GREEN=css('--green'),RULE=css('--rule'),INK3=css('--ink-3'),HL=css('--hl');
const MONO='13px "JetBrains Mono", monospace', SANS='600 13px "Bricolage Grotesque", sans-serif';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setupCanvas(c){return __setupCanvas(c);}
function axes(ctx,W,H,m){ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(m.l,m.t);ctx.lineTo(m.l,H-m.b);ctx.lineTo(W-m.r,H-m.b);ctx.stroke();}
function label(ctx,txt,x,y,al,col,font){__label(ctx,txt,x,y,al,col||INK,font||SANS);}
let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
function gauss(){let u=0,v=0;while(u===0)u=rnd();while(v===0)v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}

/* ---- best-of-N monte carlo: P(argmax candidate is correct) ---- */
function bestOfN(N,p,sep,tail,trials){let wins=0;for(let t=0;t<trials;t++){let best=-1e9,bestOk=false,any=false;for(let i=0;i<N;i++){const ok=rnd()<p;if(ok)any=true;let s=ok?sep+gauss():gauss();if(!ok&&rnd()<tail*0.004)s=sep+2+gauss()*1.5;if(s>best){best=s;bestOk=ok;}}if(bestOk)wins++;}return wins/trials;}
function coverage(N,p){return 1-Math.pow(1-p,N);}
const Ns=[1,2,3,5,8,12,20,30,50,80,120,200,300,500,800,1200,2000,3000,5000];

function drawBoN(ctx,W,H,p,sep,tail,uptoIdx,cap){
 const m={l:64,t:24,r:24,b:48};ctx.clearRect(0,0,W,H);
 const xk=k=>m.l+(W-m.l-m.r)*(Math.log10(k)/Math.log10(5000)),yv=v=>H-m.b-(H-m.t-m.b)*v;
 ctx.strokeStyle=RULE;ctx.lineWidth=1;[0.25,0.5,0.75,1].forEach(v=>{ctx.beginPath();ctx.moveTo(m.l,yv(v));ctx.lineTo(W-m.r,yv(v));ctx.stroke();label(ctx,(v*100)+'%',m.l-8,yv(v)+4,'right',INK3,MONO);});
 axes(ctx,W,H,m);[1,10,100,1000,5000].forEach(k=>label(ctx,k.toLocaleString(),xk(k),H-m.b+18,'center',INK3,MONO));
 label(ctx,'candidates N',W-m.r,H-8,'right');label(ctx,'accuracy',m.l+4,m.t-8,'left');
 ctx.strokeStyle=GREEN;ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.beginPath();Ns.forEach((n,i)=>{const y=yv(coverage(n,p));if(i===0)ctx.moveTo(xk(n),y);else ctx.lineTo(xk(n),y);});ctx.stroke();ctx.setLineDash([]);
 label(ctx,'oracle coverage pass@N',xk(5000)-4,yv(coverage(5000,p))-8,'right',GREEN);
 const pts=[];let peak={v:-1};
 for(let i=0;i<=uptoIdx&&i<Ns.length;i++){const n=Ns[i];const trials=n>800?120:n>200?300:1500;const v=bestOfN(n,p,sep,tail,trials);pts.push([n,v]);if(v>peak.v)peak={n,v};}
 ctx.strokeStyle=PEN;ctx.lineWidth=3;ctx.beginPath();pts.forEach(([n,v],i)=>{if(i===0)ctx.moveTo(xk(n),yv(v));else ctx.lineTo(xk(n),yv(v));});ctx.stroke();
 pts.forEach(([n,v])=>{ctx.fillStyle=PEN;ctx.beginPath();ctx.arc(xk(n),yv(v),3.5,0,7);ctx.fill();});
 if(pts.length>2){ctx.fillStyle=HL;ctx.fillRect(xk(peak.n)-6,yv(peak.v)-6,12,12);ctx.strokeStyle=INK;ctx.strokeRect(xk(peak.n)-6,yv(peak.v)-6,12,12);label(ctx,`peak: N≈${peak.n}, ${(peak.v*100).toFixed(0)}%`,Math.min(xk(peak.n)+12,W-m.r-150),yv(peak.v)-12,'left',INK,MONO);}
 label(ctx,'best-of-N with a learned verifier',m.l+10,yv(0.06),'left',PEN);
 const last=pts[pts.length-1];
 return {peak,last};
}

/* hero: animate drawing */
(function(){const c=document.getElementById('heroCanvas');if(!c)return;const ctx=setupCanvas(c);const st=document.getElementById('heroStatus');
 let i=0;function frame(){seed=777;const r=drawBoN(ctx,c._W,c._H,0.15,1.4,0.5,i);
  if(i<Ns.length-1){st.innerHTML=`N = <b>${Ns[i].toLocaleString()}</b> candidates → best-of-N accuracy <b>${(r.last[1]*100).toFixed(0)}%</b>, but the right answer exists somewhere in <b>${(coverage(Ns[i],0.15)*100).toFixed(0)}%</b> of problems`;i++;setTimeout(frame,reduce?0:230);}
  else st.innerHTML=`Coverage keeps rising to <span class="ok">${(coverage(5000,0.15)*100).toFixed(0)}%</span>. Selected accuracy peaks near N≈${r.peak.n} at <b>${(r.peak.v*100).toFixed(0)}%</b>, then <span class="bad">falls</span> as wrong answers start fooling the verifier. The gap between the two lines is this lecture.`;}
 frame();
})();

/* explorer */
(function(){const c=document.getElementById('bonCanvas');if(!c)return;const ctx=setupCanvas(c);
 const gp=document.getElementById('gp'),gs=document.getElementById('gs'),gt=document.getElementById('gt');
 function draw(){document.getElementById('gpO').value=(+gp.value).toFixed(2);document.getElementById('gsO').value=(+gs.value).toFixed(2);document.getElementById('gtO').value=(+gt.value).toFixed(2);
  seed=4242;const r=drawBoN(ctx,c._W,c._H,+gp.value,+gs.value,+gt.value,Ns.length-1);
  document.getElementById('bonCap').textContent=`Peak at N ≈ ${r.peak.n} (${(r.peak.v*100).toFixed(0)}%); at N = 5,000 the selector returns ${(r.last[1]*100).toFixed(0)}% while a correct answer exists in ${(coverage(5000,+gp.value)*100).toFixed(0)}%.`;}
 [gp,gs,gt].forEach(e=>e.addEventListener('input',draw));draw();
})();

/* ---- ORM / PRM ---- */
(function(){const box=document.getElementById('stepsBox');if(!box)return;
 const rows=[...box.querySelectorAll('.sc')];
 function upd(){let sum=0,prod=1;rows.forEach(r=>{const q=+r.querySelector('input').value;r.querySelector('span').textContent=q.toFixed(2);sum+=Math.log(q);prod*=q;});
  document.getElementById('prmOut').textContent=sum.toFixed(2);document.getElementById('prmProd').textContent=prod.toFixed(3);}
 rows.forEach(r=>r.querySelector('input').addEventListener('input',upd));upd();
 document.querySelectorAll('[data-v]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-v]').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  const prm=b.dataset.v==='prm';rows.forEach(r=>r.style.visibility=prm?'visible':'hidden');document.getElementById('prmOut').textContent=prm?document.getElementById('prmOut').textContent:'–';
  if(prm)upd();else{document.getElementById('prmOut').textContent='not visible';document.getElementById('prmProd').textContent='–';}}));
 rows.forEach(r=>r.style.visibility='hidden');document.getElementById('prmOut').textContent='not visible';document.getElementById('prmProd').textContent='–';
})();

/* ---- rollouts ---- */
(function(){const btn=document.getElementById('rollBtn');if(!btn)return;let n=0,s=0;const flow=document.getElementById('rollFlow');
 btn.addEventListener('click',()=>{if(n===0)flow.innerHTML='';for(let i=0;i<4;i++){const ok=Math.random()<0.45;n++;if(ok)s++;const sp=document.createElement('span');sp.className=ok?'ok':'bad';sp.textContent=(ok?'✓ ':'✗ ')+'rollout '+n;flow.appendChild(sp);}
  document.getElementById('softOut').textContent=(s/n).toFixed(2)+' ('+s+'/'+n+')';document.getElementById('hardOut').textContent=s>0?'1':'0';document.getElementById('nOut').textContent=n;});
 document.getElementById('rollReset').addEventListener('click',()=>{n=0;s=0;flow.innerHTML='<span class="soft">no rollouts yet</span>';['softOut','hardOut'].forEach(id=>document.getElementById(id).textContent='–');document.getElementById('nOut').textContent='0';});
})();

/* ---- jury ---- */
(function(){const c=document.getElementById('juryCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:64,t:24,r:24,b:48};
 const ja=document.getElementById('ja'),jn=document.getElementById('jn'),jc=document.getElementById('jc');
 function majority(k,a,corr,trials){let ok=0;for(let t=0;t<trials;t++){const group=rnd()<a;let votes=0;for(let i=0;i<k;i++){const v=rnd()<corr?group:(rnd()<a);if(v)votes++;}if(votes>k/2)ok++;}return ok/trials;}
 function draw(){const a=+ja.value,k=+jn.value,corr=+jc.value;document.getElementById('jaO').value=a.toFixed(2);document.getElementById('jnO').value=k;document.getElementById('jcO').value=corr.toFixed(2);
  ctx.clearRect(0,0,W,H);seed=99;const xs=[1,3,5,7,9,11,13,15];const xk=i=>m.l+(W-m.l-m.r)*(i/(xs.length-1)),yv=v=>H-m.b-(H-m.t-m.b)*(v-0.5)/0.5;
  ctx.strokeStyle=RULE;[0.5,0.75,1].forEach(v=>{ctx.beginPath();ctx.moveTo(m.l,yv(v));ctx.lineTo(W-m.r,yv(v));ctx.stroke();label(ctx,(v*100)+'%',m.l-8,yv(v)+4,'right',INK3,MONO);});
  axes(ctx,W,H,m);xs.forEach((x,i)=>label(ctx,x,xk(i),H-m.b+18,'center',INK3,MONO));label(ctx,'number of verifiers',W-m.r,H-8,'right');label(ctx,'ensemble accuracy (majority vote)',m.l+4,m.t-8,'left');
  const curve=(cc,col,w,dash)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash||[]);ctx.beginPath();xs.forEach((x,i)=>{const y=yv(majority(x,a,cc,3000));if(i===0)ctx.moveTo(xk(i),y);else ctx.lineTo(xk(i),y);});ctx.stroke();ctx.setLineDash([]);};
  curve(0,GREEN,2,[6,4]);curve(corr,PEN,3);
  label(ctx,'fully independent errors',xk(7)-4,yv(majority(15,a,0,3000))-8,'right',GREEN);
  const cur=majority(k,a,corr,4000);ctx.fillStyle=PEN;ctx.beginPath();ctx.arc(xk(xs.indexOf(k)),yv(cur),6,0,7);ctx.fill();
  document.getElementById('juryCap').textContent=`${k} verifiers at ${(a*100).toFixed(0)}% accuracy with ${(corr*100).toFixed(0)}% shared errors → ensemble ${(cur*100).toFixed(1)}%. Fully independent: ${(majority(k,a,0,4000)*100).toFixed(1)}%. Single verifier: ${(a*100).toFixed(0)}%.`;}
 [ja,jn,jc].forEach(e=>e.addEventListener('input',draw));draw();
})();

/* ---- ReAct stepper ---- */
(function(){const tr=document.getElementById('reactTrace');if(!tr)return;const rows=[...tr.children];let i=1;
 const logs={3:'The first observation gave a fact the model did not need to already know.',6:'A dead end. A pure chain-of-thought model would keep reasoning from memory here.',7:'The failure changed the plan: the observation told the model its query was too vague.',11:'Finish. Four actions, one recovery from a failed search.'};
 document.getElementById('reactNext').addEventListener('click',()=>{if(i<rows.length){rows[i].classList.add('show');if(logs[i])document.getElementById('reactLog').textContent=logs[i];i++;}});
 document.getElementById('reactReset').addEventListener('click',()=>{rows.forEach((r,j)=>{if(j>0)r.classList.remove('show');});i=1;document.getElementById('reactLog').textContent='The intelligence isn\'t the searching. It\'s using a failed search to change the next one.';});
})();

/* ---- horizon ---- */
(function(){const c=document.getElementById('horizonCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:64,t:24,r:24,b:48};const hp=document.getElementById('hp');
 function draw(){const p=+hp.value;document.getElementById('hpO').value=p.toFixed(3);ctx.clearRect(0,0,W,H);const N=40;const xk=n=>m.l+(W-m.l-m.r)*(n/N),yv=v=>H-m.b-(H-m.t-m.b)*v;
  ctx.strokeStyle=RULE;[0.25,0.5,0.75,1].forEach(v=>{ctx.beginPath();ctx.moveTo(m.l,yv(v));ctx.lineTo(W-m.r,yv(v));ctx.stroke();label(ctx,(v*100)+'%',m.l-8,yv(v)+4,'right',INK3,MONO);});
  axes(ctx,W,H,m);[0,10,20,30,40].forEach(n=>label(ctx,n,xk(n),H-m.b+18,'center',INK3,MONO));label(ctx,'steps in the task',W-m.r,H-8,'right');label(ctx,'task success = pⁿ',m.l+4,m.t-8,'left');
  ctx.strokeStyle=PEN;ctx.lineWidth=3;ctx.beginPath();for(let n=0;n<=N;n++){const y=yv(Math.pow(p,n));if(n===0)ctx.moveTo(xk(n),y);else ctx.lineTo(xk(n),y);}ctx.stroke();
  [10,20].forEach(n=>{ctx.fillStyle=HL;ctx.fillRect(xk(n)-5,yv(Math.pow(p,n))-5,10,10);ctx.strokeStyle=INK;ctx.strokeRect(xk(n)-5,yv(Math.pow(p,n))-5,10,10);label(ctx,`${n} steps: ${(Math.pow(p,n)*100).toFixed(0)}%`,xk(n)+10,yv(Math.pow(p,n))-8,'left',INK,MONO);});
  document.getElementById('horizonCap').textContent=`At ${(p*100).toFixed(1)}% per step: 10 steps → ${(Math.pow(p,10)*100).toFixed(0)}%, 20 → ${(Math.pow(p,20)*100).toFixed(0)}%, 40 → ${(Math.pow(p,40)*100).toFixed(0)}%.`;}
 hp.addEventListener('input',draw);draw();
})();

/* ---- RLEF segment ---- */
document.querySelectorAll('[data-rl]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-rl]').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.getElementById('rl-inf').style.display=b.dataset.rl==='inf'?'':'none';document.getElementById('rl-tr').style.display=b.dataset.rl==='tr'?'':'none';}));

/* ---- pareto ---- */
(function(){const c=document.getElementById('paretoCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,N=true,n0=W<780,m={l:n0?40:64,t:24,r:n0?12:24,b:96};
 axes(ctx,W,H,m);label(ctx,'helpfulness →',W-m.r,H-8,'right');label(ctx,'harmlessness ↑',m.l+4,m.t-8,'left');
 const X=t=>m.l+(W-m.l-m.r)*t,Y=v=>H-m.b-(H-m.t-m.b)*v;
 const front=(t,k)=>Math.pow(1-Math.pow(t,2.2),0.45)*k;
 [[0.78,INK3,'helpful + harmless RLHF frontier'],[0.96,PEN,'Constitutional RL frontier (pushed out)']].forEach(([k,col,n])=>{ctx.strokeStyle=col;ctx.lineWidth=2.4;ctx.beginPath();for(let t=0;t<=1;t+=0.01){const y=Y(front(t,k));if(t===0)ctx.moveTo(X(t),y);else ctx.lineTo(X(t),y);}ctx.stroke();if(N){const yy=H-m.b+(k>0.9?26:44);ctx.fillStyle=col;ctx.fillRect(m.l,yy-5,16,3);label(ctx,n,m.l+22,yy,'left',col);}else label(ctx,n,X(0.55),Y(front(0.55,k))+18,'left',col);});
 const dot=(t,v,col,n,dy)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(X(t),Y(v),6,0,7);ctx.fill();label(ctx,n,X(t)+10,Y(v)+(dy||4),'left',col,MONO);};
 if(N){dot(0.04,0.97,RED,'refuse everything');ctx.fillStyle=RED;ctx.beginPath();ctx.arc(X(0.95),Y(0.28),6,0,7);ctx.fill();label(ctx,'helpful-only',X(0.95)-10,Y(0.28)+4,'right',RED,MONO);ctx.fillStyle=GREEN;ctx.beginPath();ctx.arc(X(0.7),Y(front(0.7,0.96)),6,0,7);ctx.fill();ctx.beginPath();ctx.arc(m.l+8,H-m.b+62-4,5,0,7);ctx.fill();label(ctx,'harmless but non-evasive',m.l+22,H-m.b+62,'left',GREEN);}
 else{dot(0.04,0.97,RED,'refuse everything: safe, useless');dot(0.95,0.28,RED,'helpful-only RLHF: useful, unsafe',-8);dot(0.7,front(0.7,0.96),GREEN,'harmless but non-evasive');}
})();

};
CHAPTER_INIT.c3=function(){const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const INK=css('--ink'),PEN=css('--pen'),RED=css('--red'),GREEN=css('--green'),RULE=css('--rule'),INK3=css('--ink-3'),HL=css('--hl');
const MONO='13px "JetBrains Mono", monospace', SANS='600 13px "Bricolage Grotesque", sans-serif';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setupCanvas(c){return __setupCanvas(c);}
function axes(ctx,W,H,m){ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(m.l,m.t);ctx.lineTo(m.l,H-m.b);ctx.lineTo(W-m.r,H-m.b);ctx.stroke();}
function label(ctx,txt,x,y,al,col,font){__label(ctx,txt,x,y,al,col||INK,font||SANS);}

/* ---- hero: live MCTS with UCT ---- */
(function(){const svg=document.getElementById('mctsSvg');if(!svg)return;const NS='http://www.w3.org/2000/svg';const st=document.getElementById('mctsStatus');
 // fixed tree: depth 3, branching 3; hidden true success prob per leaf
 let seed=31;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 function mk(depth,x,y,span,path){const n={x,y,N:0,V:0,kids:[],path,depth};if(depth<3){for(let i=0;i<3;i++)n.kids.push(mk(depth+1,x+(i-1)*span,y+90,span/3,path+i));}else{n.p=rnd()<0.35?0.9:rnd()*0.2;}return n;}
 let root,iter,log;
 function reset(){seed=31;root=mk(0,430,30,260,'');root.expanded=true;iter=0;log='Start: root expanded. Each iteration selects by UCT, expands, simulates, backpropagates.';}
 function leafProb(n){if(n.p!==undefined)return n.p;return n.kids.reduce((s,k)=>s+leafProb(k),0)/n.kids.length;}
 function uct(n,parent,w){if(n.N===0)return Infinity;return n.V+w*Math.sqrt(Math.log(parent.N+1)/n.N);}
 let sel=[];
 function step(){iter++;let n=root,path=[root];
  while(n.expanded&&n.kids.length){let best=null,bv=-1;n.kids.forEach(k=>{const u=uct(k,n,0.7);if(u>bv){bv=u;best=k;}});n=best;path.push(n);}
  if(!n.expanded&&n.kids.length){n.expanded=true;}
  const r=Math.random()<leafProb(n)?1:0;
  path.forEach(p=>{p.N++;p.V=p.V+(r-p.V)/p.N;});sel=path;
  log=`Iteration ${iter}: selected path ${n.path||'root'} (UCT), simulated → <span class="${r?'ok':'bad'}">${r?'success':'failure'}</span>, backpropagated to ${path.length} nodes.`;}
 function el(t,a){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;}
 function render(){svg.innerHTML='';
  const walk=(n,parent)=>{const vis=n.N>0||n===root||(parent&&parent.expanded);if(!vis)return;
   if(parent){svg.appendChild(el('line',{x1:parent.x,y1:parent.y+12,x2:n.x,y2:n.y-12,stroke:sel.includes(n)?PEN:RULE,'stroke-width':sel.includes(n)?2.4:1.2}));}
   const w=n.depth===3?30:52;const r=el('rect',{x:n.x-w/2,y:n.y-12,width:w,height:24,rx:5,fill:sel.includes(n)?HL:'#fff',stroke:n.N>0?INK:RULE,'stroke-width':1.4});svg.appendChild(r);
   const t=el('text',{x:n.x,y:n.y+4,'text-anchor':'middle','font-size':n.depth===3?'10':'11','font-family':'JetBrains Mono, monospace'});t.textContent=n.N>0?`${n.V.toFixed(2)}·${n.N}`:'?';svg.appendChild(t);
   n.kids.forEach(k=>walk(k,n));};
  walk(root,null);
  const cap=el('text',{x:70,y:322,'font-size':'12',fill:'#4A4F5A','font-family':'Bricolage Grotesque, sans-serif'});cap.textContent='value · visits.  Yellow = the path UCT chose this iteration. Watch it keep returning to good branches while still probing "?" nodes.';svg.appendChild(cap);
  st.innerHTML=log;}
 reset();render();
 setInterval(()=>{if(iter>=40){reset();sel=[];}else step();render();},reduce?3000:900);
})();

/* ---- UCT explorer ---- */
(function(){const box=document.getElementById('uctCards');if(!box)return;const W=document.getElementById('uctW'),N=document.getElementById('uctN');
 const kids=[{n:'left door',V:0.78,N:12},{n:'right door',V:0.28,N:2},{n:'inspect room',V:0.62,N:4},{n:'shout for help',V:0.5,N:1}];
 function draw(){const w=+W.value,Np=+N.value;document.getElementById('uctWO').value=w.toFixed(2);document.getElementById('uctNO').value=Np;
  const sc=kids.map(k=>({...k,u:k.V+w*Math.sqrt(Math.log(Np)/k.N)}));const best=sc.reduce((a,b)=>b.u>a.u?b:a);
  box.innerHTML=sc.map(k=>`<div style="${k===best?'background:'+HL:''}"><b>${k.n}</b>V = ${k.V.toFixed(2)}<br>visits = ${k.N}<br>bonus = ${(k.u-k.V).toFixed(2)}<br><strong>UCT = ${k.u.toFixed(2)}</strong></div>`).join('');
  document.getElementById('uctCap').textContent=`Selected: ${best.n}. ${w<0.3?'Low w is greedy — the best-looking branch always wins.':w>1.2?'High w is adventurous — barely-visited branches get picked even with poor values.':'A balanced w revisits the good branch but still probes the rarely-visited ones as the parent accumulates visits.'}`;}
 [W,N].forEach(e=>e.addEventListener('input',draw));draw();
})();

/* ---- SPRINT gantt ---- */
(function(){const c=document.getElementById('sprintCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H;const s=document.getElementById('spStrag');
 function draw(){const strag=+s.value;document.getElementById('spStragO').value=strag.toLocaleString();ctx.clearRect(0,0,W,H);
  const plan=400,A=900,B=700,C=strag,sync=300;const total=plan+A+B+C+sync;const scale=(W-80)/Math.max(total,plan+Math.max(A,B,C)+sync)*0.98;
  const N=W<640;const bar=(x,y,w,col,t)=>{ctx.fillStyle=col;ctx.fillRect(40+x*scale,y,w*scale,22);ctx.strokeStyle=INK;ctx.strokeRect(40+x*scale,y,w*scale,22);ctx.font=MONO;if(N&&t==='combine')t='join';if(N&&t.startsWith('C ('))t='C';if(ctx.measureText(t).width<w*scale-6)label(ctx,t,40+x*scale+4,y+15,'left',INK,MONO);};
  label(ctx,'Sequential model',40,26);let x=0;[['plan',plan],['A',A],['B',B],['C',C],['combine',sync]].forEach(([t,w])=>{bar(x,34,w,css('--paper-2'),t);x+=w;});
  label(ctx,`critical path = ${total.toLocaleString()} tokens`,40,74,'left',INK3,MONO);
  label(ctx,'SPRINT',40,110);bar(0,118,plan,css('--pen-soft'),'plan');bar(plan,118,A,css('--green-soft'),'A');bar(plan,146,B,css('--green-soft'),'B');bar(plan,174,C,css('--green-soft'),'C (straggler)');const cp=plan+Math.max(A,B,C);bar(cp,118,sync,css('--pen-soft'),'combine');
  ctx.strokeStyle=RED;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(40+cp*scale,112);ctx.lineTo(40+cp*scale,200);ctx.stroke();ctx.setLineDash([]);
  if(N){label(ctx,`critical path = ${(cp+sync).toLocaleString()} tokens`,40,218,'left',PEN,MONO);label(ctx,`total work = ${total.toLocaleString()} tokens in both`,40,240,'left',INK3,MONO);}
  else{label(ctx,`critical path = ${(cp+sync).toLocaleString()} tokens`,40+(cp+sync)*scale+8,134,'left',PEN,MONO);
  label(ctx,`total work = ${total.toLocaleString()} tokens in both cases (+ orchestration for SPRINT)`,40,232,'left',INK3,MONO);}
  document.getElementById('sprintCap').textContent=`Sequential: ${total.toLocaleString()} tokens on the critical path. SPRINT: ${(cp+sync).toLocaleString()} — a ${Math.round((1-(cp+sync)/total)*100)}% reduction, entirely set by the slowest branch. Total tokens generated are unchanged.`;}
 s.addEventListener('input',draw);draw();
})();

/* ---- SWiRL filters ---- */
(function(){const box=document.getElementById('swirlBox');if(!box)return;const rows=[...box.querySelectorAll('.row')];
 const caps={none:'No filtering: all four trajectories train the model, including T3\'s lucky nonsense.',process:'Process filter: T1 and T2 survive. T2 ended wrong, but every decision was sound — SWiRL\'s best RL data. T3\'s lucky correct answer is thrown out.',outcome:'Outcome filter: T1 and T3 survive. T3\'s random search and pointless calculator call are now reinforced because the answer happened to be right.',both:'Both: only T1. Cleanest for supervised imitation, but you discard T2\'s good decisions and shrink the dataset.'};
 document.querySelectorAll('[data-sf]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-sf]').forEach(x=>x.classList.remove('on'));b.classList.add('on');const f=b.dataset.sf;
  rows.forEach(r=>{const p=r.dataset.proc==='1',o=r.dataset.out==='1';const keep=f==='none'||(f==='process'&&p)||(f==='outcome'&&o)||(f==='both'&&p&&o);r.style.opacity=keep?'1':'.3';r.querySelector('.sc').textContent=keep?'kept':'discarded';r.querySelector('.sc').style.color=keep?GREEN:RED;});
  document.getElementById('swirlCap').textContent=caps[f];}));
})();

/* ---- STaR stepper ---- */
(function(){const tr=document.getElementById('starTrace');if(!tr)return;const rows=[...tr.children];let i=1;
 const logs={2:'Answer-only filtering is an outcome verifier. It certifies destinations, not routes.',3:'Rationalization: without it, the hard 80% gives no training signal. With it, the model can also invent a plausible story that merely ends at the known answer.',4:'Two easy-to-miss details from the original paper.',5:'Gains shrink each round: the base model\'s reachable solutions and answer-only filtering are the ceiling.'};
 document.getElementById('starNext').addEventListener('click',()=>{if(i<rows.length){rows[i].classList.add('show');if(logs[i])document.getElementById('starLog').textContent=logs[i];i++;}});
 document.getElementById('starReset').addEventListener('click',()=>{rows.forEach((r,j)=>{if(j>0)r.classList.remove('show');});i=1;document.getElementById('starLog').textContent='NeurIPS 2022, GPT-J 6B, arithmetic / CommonsenseQA / GSM8K.';});
})();

/* ---- GRPO advantages ---- */
(function(){const box=document.getElementById('grpoCards');if(!box)return;const btns=document.getElementById('grpoBtns');const r=[0,1,0,1];
 btns.innerHTML=r.map((v,i)=>`<button class="btn ghost" data-i="${i}">answer ${'ABCD'[i]}: ${v?'✓':'✗'}</button>`).join('');
 function draw(){const mean=r.reduce((a,b)=>a+b,0)/4;const sd=Math.sqrt(r.reduce((a,b)=>a+(b-mean)**2,0)/4);
  box.innerHTML=r.map((v,i)=>{const adv=sd>0?(v-mean)/sd:0;return `<div><b>answer ${'ABCD'[i]}</b>reward = ${v}<br><strong style="color:${adv>0?GREEN:adv<0?RED:INK3}">advantage = ${adv>0?'+':''}${adv.toFixed(2)}</strong></div>`;}).join('');
  btns.querySelectorAll('button').forEach((b,i)=>b.textContent=`answer ${'ABCD'[i]}: ${r[i]?'✓':'✗'}`);
  document.getElementById('grpoCap').textContent=sd===0?`mean = ${mean}, std = 0 → every advantage is zero. No relative signal, no gradient. This group is wasted compute (DAPO's Dynamic Sampling drops it).`:`mean = ${mean.toFixed(2)}, std = ${sd.toFixed(2)}. Above-average answers are reinforced, below-average suppressed — the siblings are the critic.`;}
 btns.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;r[i]=1-r[i];draw();});draw();
})();

/* ---- DAPO bars ---- */
(function(){const c=document.getElementById('dapoCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,N=W<700,m={l:N?44:60,t:26,r:N?8:20,b:N?78:52};
 const rows=[['naïve GRPO',30],['+ overlong filtering',36],['+ Clip-Higher',38],['+ soft overlong punishment',41],['+ token-level loss',42],['+ Dynamic Sampling',50]];
 axes(ctx,W,H,m);label(ctx,'AIME 2024 avg@32',m.l+4,m.t-8,'left');const bw=(W-m.l-m.r)/rows.length;
 rows.forEach(([n,v],i)=>{const x=m.l+bw*i+bw*0.15,w=bw*0.7,h=(H-m.t-m.b)*v/55,y=H-m.b-h;ctx.fillStyle=i===rows.length-1?HL:css('--pen-soft');ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.fillRect(x,y,w,h);ctx.strokeRect(x,y,w,h);label(ctx,v,x+w/2,y-8,'center',INK,MONO);{const f='600 11.5px "Bricolage Grotesque", sans-serif';__lines(ctx,n,bw*0.96,f).forEach((t,j)=>label(ctx,t,x+w/2,H-m.b+16+j*13,'center',INK,f));}});
})();

/* ---- clip cards ---- */
(function(){const box=document.getElementById('clipCards');if(!box)return;const e=document.getElementById('clipE');
 function draw(){const ep=+e.value;document.getElementById('clipEO').value=ep.toFixed(2);
  box.innerHTML=[0.01,0.1,0.5,0.9].map(p=>{const mx=Math.min(1,p*(1+ep));return `<div><b>p = ${p}</b>max after update<br><strong>${mx.toFixed(3)}</strong><br>headroom +${(mx-p).toFixed(3)}</div>`;}).join('');}
 e.addEventListener('input',draw);draw();
})();
};
CHAPTER_INIT.c4=function(){const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const INK=css('--ink'),PEN=css('--pen'),RED=css('--red'),GREEN=css('--green'),RULE=css('--rule'),INK3=css('--ink-3'),HL=css('--hl');
const MONO='13px "JetBrains Mono", monospace', SANS='600 13px "Bricolage Grotesque", sans-serif';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setupCanvas(c){return __setupCanvas(c);}
function axes(ctx,W,H,m){ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(m.l,m.t);ctx.lineTo(m.l,H-m.b);ctx.lineTo(W-m.r,H-m.b);ctx.stroke();}
function label(ctx,txt,x,y,al,col,font){__label(ctx,txt,x,y,al,col||INK,font||SANS);}
let seed=2024;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
function gauss(){let u=0,v=0;while(u===0)u=rnd();while(v===0)v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}

/* ---- hero funnel ---- */
(function(){const c=document.getElementById('funnelCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H;const st=document.getElementById('funnelStatus');
 const stages=[['sampled programs',1000000,'~1,000,000 candidate programs sampled from a family of models'],['pass public tests',50000,'compile and run the example tests: ~95% eliminated'],['distinct behaviours',600,'extra test inputs generated; programs grouped by what they do'],['largest clusters',10,'keep the 10 largest behavioural clusters'],['submitted',10,'a learned scorer picks the best program per cluster → 10 submissions']];
 let t=0;
 function draw(prog){ctx.clearRect(0,0,W,H);const n=stages.length,bw=(W-(W<600?40:120))/n;
  stages.forEach(([nm,cnt,_],i)=>{const reach=Math.min(1,Math.max(0,prog-i));if(reach<=0)return;const h=(Math.log10(cnt)+0.5)/6.6*(H-110)*reach;const x=(W<600?20:60)+bw*i+bw*0.12,w=bw*0.76,y=H-70-h;
   ctx.fillStyle=i===n-1?HL:css('--pen-soft');ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.fillRect(x,y,w,h);ctx.strokeRect(x,y,w,h);
   if(reach>=1){label(ctx,cnt.toLocaleString(),x+w/2,y-8,'center',INK,W<600?'11.5px "JetBrains Mono", monospace':MONO);const f='600 12px "Bricolage Grotesque", sans-serif';__lines(ctx,nm,bw*0.96,f).forEach((t,j)=>label(ctx,t,x+w/2,H-52+j*14,'center',INK,f));}
   if(i>0&&reach>=1){ctx.strokeStyle=INK3;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(x-bw*0.24,y);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);}});
  label(ctx,'bar height: log scale',W-12,18,'right',INK3,MONO);}
 function tick(){t+=reduce?1:0.05;draw(t);const s=Math.min(stages.length-1,Math.floor(t));st.textContent=stages[s][2];if(t>=stages.length+2.5)t=0;}
 tick();setInterval(tick,reduce?2500:60);
})();

/* ---- pass@k vs 10@k ---- */
(function(){const c=document.getElementById('tenkCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:64,t:24,r:24,b:48};const P=document.getElementById('tkP'),S=document.getElementById('tkS');
 const Ks=[10,20,50,100,200,500,1000,2000,5000,10000];
 function tenAtK(k,p,s,trials){let ok=0;for(let t=0;t<trials;t++){const scores=[];let any=false;const nCorrect=binom(k,p);if(nCorrect>0)any=true;
   // generate scores for correct (nCorrect) and wrong (k-nCorrect) via top-10 selection: approximate by sampling min(k,300) wrong scores' top and correct scores
   const cs=[];for(let i=0;i<nCorrect;i++)cs.push(s+gauss());
   const ws=[];const nw=k-nCorrect;const sampleW=Math.min(nw,400);for(let i=0;i<sampleW;i++)ws.push(gauss());ws.sort((a,b)=>b-a);
   // extreme-value adjust: expected max of nw normals ~ sqrt(2 ln nw); scale the sampled top by ratio
   const adj=nw>sampleW?Math.sqrt(2*Math.log(nw))/Math.sqrt(2*Math.log(sampleW)):1;const topW=ws.slice(0,10).map(v=>v*adj);
   const all=cs.map(v=>[v,1]).concat(topW.map(v=>[v,0])).sort((a,b)=>b[0]-a[0]).slice(0,10);if(all.some(x=>x[1]===1))ok++;}return ok/trials;}
 function binom(n,p){if(n*p<30){let c=0;for(let i=0;i<n;i++)if(rnd()<p)c++;return c;}return Math.max(0,Math.round(n*p+Math.sqrt(n*p*(1-p))*gauss()));}
 function draw(){const p=+P.value,s=+S.value;document.getElementById('tkPO').value=p.toFixed(4);document.getElementById('tkSO').value=s.toFixed(1);seed=77;ctx.clearRect(0,0,W,H);
  const xk=k=>m.l+(W-m.l-m.r)*((Math.log10(k)-1)/3),yv=v=>H-m.b-(H-m.t-m.b)*v;
  ctx.strokeStyle=RULE;[0.25,0.5,0.75,1].forEach(v=>{ctx.beginPath();ctx.moveTo(m.l,yv(v));ctx.lineTo(W-m.r,yv(v));ctx.stroke();label(ctx,(v*100)+'%',m.l-8,yv(v)+4,'right',INK3,MONO);});
  axes(ctx,W,H,m);[10,100,1000,10000].forEach(k=>label(ctx,k.toLocaleString(),xk(k),H-m.b+18,'center',INK3,MONO));label(ctx,'samples k',W-m.r,H-8,'right');label(ctx,'problems solved',m.l+4,m.t-8,'left');
  const curve=(fn,col,w,dash)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash||[]);ctx.beginPath();Ks.forEach((k,i)=>{const y=yv(fn(k));if(i===0)ctx.moveTo(xk(k),y);else ctx.lineTo(xk(k),y);});ctx.stroke();ctx.setLineDash([]);};
  const pk=k=>1-Math.pow(1-p,k);curve(pk,GREEN,2.4,[6,4]);const tk=Ks.map(k=>tenAtK(k,p,s,300));curve(k=>tk[Ks.indexOf(k)],PEN,3);
  label(ctx,'pass@k (a correct program exists)',xk(10000)-4,yv(pk(10000))-8,'right',GREEN);label(ctx,'10@k (selector finds it in 10 submissions)',xk(10000)-4,yv(tk[tk.length-1])+18,'right',PEN);
  document.getElementById('tenkCap').textContent=`At k = 10,000: pass@k ${(pk(10000)*100).toFixed(0)}%, 10@k ${(tk[tk.length-1]*100).toFixed(0)}%. ${s<0.3?'A near-random selector wastes almost all of the coverage.':s>2?'A strong selector recovers most of the coverage — this is what AlphaCode 2\'s learned scorer buys.':'The selector recovers part of the coverage; the rest is the generation–verification gap.'}`;}
 [P,S].forEach(e=>e.addEventListener('input',draw));draw();
})();

/* ---- context noise ---- */
(function(){const c=document.getElementById('ctxCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:70,t:24,r:24,b:48};
 axes(ctx,W,H,m);label(ctx,'tokens injected into the reasoning chain',m.l+4,m.t-8,'left');label(ctx,'documents retrieved',W-m.r,H-8,'right');
 const X=d=>m.l+(W-m.l-m.r)*d/12,Y=v=>H-m.b-(H-m.t-m.b)*v/100000;
 [25000,50000,75000,100000].forEach(v=>{ctx.strokeStyle=RULE;ctx.beginPath();ctx.moveTo(m.l,Y(v));ctx.lineTo(W-m.r,Y(v));ctx.stroke();label(ctx,(v/1000)+'k',m.l-8,Y(v)+4,'right',INK3,MONO);});
 [0,3,6,9,12].forEach(d=>label(ctx,d,X(d),H-m.b+18,'center',INK3,MONO));
 ctx.strokeStyle=RED;ctx.lineWidth=2.6;ctx.beginPath();for(let d=0;d<=12;d++){const y=Y(d*8000);d===0?ctx.moveTo(X(d),y):ctx.lineTo(X(d),y);}ctx.stroke();label(ctx,'raw documents (~8k tokens each)',X(9),Y(9*8000)-10,'right',RED);
 ctx.strokeStyle=GREEN;ctx.lineWidth=2.6;ctx.beginPath();for(let d=0;d<=12;d++){const y=Y(d*150);d===0?ctx.moveTo(X(d),y):ctx.lineTo(X(d),y);}ctx.stroke();label(ctx,'Reason-in-Documents evidence (~150 tokens each)',X(12),Y(12*150)-10,'right',GREEN);
})();

/* ---- tabs (chapter-scoped) ---- */
document.querySelectorAll('[data-c4tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-c4tab]').forEach(x=>x.classList.remove('on'));document.querySelectorAll('[id^="c4tab-"]').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.getElementById('c4tab-'+b.dataset.c4tab).classList.add('on');}));

/* ---- extrapolation ---- */
(function(){const c=document.getElementById('extrapCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:70,t:24,r:24,b:48};const Hs=document.getElementById('exH'),D=document.getElementById('exD');
 function draw(){const h0=+Hs.value,d=+D.value;document.getElementById('exHO').value=h0.toFixed(1);document.getElementById('exDO').value=d.toFixed(1);ctx.clearRect(0,0,W,H);
  const X=mo=>m.l+(W-m.l-m.r)*mo/60,Y=v=>H-m.b-(H-m.t-m.b)*(Math.log10(v)+1)/4.5;
  [[0.1,'6 min'],[1,'1 h'],[8,'1 day'],[40,'1 week'],[170,'1 month']].forEach(([v,n])=>{ctx.strokeStyle=RULE;ctx.beginPath();ctx.moveTo(m.l,Y(v));ctx.lineTo(W-m.r,Y(v));ctx.stroke();label(ctx,n,m.l-8,Y(v)+4,'right',INK3,MONO);});
  axes(ctx,W,H,m);[0,12,24,36,48,60].forEach(mo=>label(ctx,mo,X(mo),H-m.b+18,'center',INK3,MONO));label(ctx,'months ahead',W-m.r,H-8,'right');label(ctx,'50% horizon (working hours, log)',m.l+4,m.t-8,'left');
  ctx.strokeStyle=PEN;ctx.lineWidth=3;ctx.beginPath();for(let mo=0;mo<=60;mo++){const v=h0*Math.pow(2,mo/d);mo===0?ctx.moveTo(X(mo),Y(v)):ctx.lineTo(X(mo),Y(v));}ctx.stroke();
  const monthAt=d*Math.log2(170/h0);if(monthAt<=60){ctx.fillStyle=HL;ctx.fillRect(X(monthAt)-6,Y(170)-6,12,12);ctx.strokeStyle=INK;ctx.strokeRect(X(monthAt)-6,Y(170)-6,12,12);label(ctx,`month-long tasks in ~${monthAt.toFixed(0)} months`,Math.min(X(monthAt)+10,W-m.r-230),Y(170)-12,'left',INK,MONO);}
  document.getElementById('extrapCap').textContent=`IF the trend continues at a ${d}-month doubling from ${h0} h: ${(h0*Math.pow(2,12/d)).toFixed(1)} h in a year, ${(h0*Math.pow(2,24/d)).toFixed(0)} h in two, ${(h0*Math.pow(2,36/d)).toFixed(0)} h in three. Every one of those is conditional on the benchmark generalising — which lectures 8's other two benchmarks give reasons to doubt.`;}
 [Hs,D].forEach(e=>e.addEventListener('input',draw));draw();
})();

/* ---- logistic horizon ---- */
(function(){const c=document.getElementById('logisticCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:64,t:24,r:24,b:48};const Hh=document.getElementById('lgH'),K=document.getElementById('lgK'),R=document.getElementById('lgR');
 function draw(){const h=+Hh.value,k=+K.value,r=+R.value;document.getElementById('lgHO').value=h;document.getElementById('lgKO').value=k.toFixed(2);document.getElementById('lgRO').value=r.toFixed(2);ctx.clearRect(0,0,W,H);
  const P=t=>1/(1+Math.pow(t/h,k));const X=t=>m.l+(W-m.l-m.r)*(Math.log10(t)+1)/4.5,Y=v=>H-m.b-(H-m.t-m.b)*v;
  ctx.strokeStyle=RULE;[0.25,0.5,0.75,1].forEach(v=>{ctx.beginPath();ctx.moveTo(m.l,Y(v));ctx.lineTo(W-m.r,Y(v));ctx.stroke();label(ctx,(v*100)+'%',m.l-8,Y(v)+4,'right',INK3,MONO);});
  axes(ctx,W,H,m);[[0.1,'6s'],[1,'1m'],[10,'10m'],[60,'1h'],[480,'8h'],[3000,'50h']].forEach(([t,n])=>label(ctx,n,X(t),H-m.b+18,'center',INK3,MONO));label(ctx,'human task duration (log)',W-m.r,H-8,'right');label(ctx,'P(agent succeeds)',m.l+4,m.t-8,'left');
  ctx.strokeStyle=PEN;ctx.lineWidth=3;ctx.beginPath();for(let e=-1;e<=3.5;e+=0.02){const t=Math.pow(10,e);e===-1?ctx.moveTo(X(t),Y(P(t))):ctx.lineTo(X(t),Y(P(t)));}ctx.stroke();
  const mark=(prob,col,n)=>{const t=h*Math.pow(1/prob-1,1/k);ctx.strokeStyle=col;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(X(t),H-m.b);ctx.lineTo(X(t),Y(prob));ctx.lineTo(m.l,Y(prob));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=col;ctx.beginPath();ctx.arc(X(t),Y(prob),6,0,7);ctx.fill();label(ctx,n+': '+fmt(t),X(t)+10,Y(prob)-10,'left',col,MONO);return t;};
  const fmt=t=>t<60?t.toFixed(0)+' min':(t/60).toFixed(1)+' h';
  mark(0.5,GREEN,'50% horizon');const tr=mark(r,RED,(r*100).toFixed(0)+'% horizon');
  document.getElementById('logisticCap').textContent=`Demanding ${(r*100).toFixed(0)}% reliability shrinks the usable horizon from ${fmt(h)} to ${fmt(tr)} — ${(h/tr).toFixed(1)}× shorter. Same model, same curve, different question.`;}
 [Hh,K,R].forEach(e=>e.addEventListener('input',draw));draw();
})();

/* ---- GDPval bars ---- */
(function(){const c=document.getElementById('gdpCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,N=W<760,m={l:N?44:60,t:26,r:N?8:20,b:N?70:56};
 const rows=[['GPT-4o',12.4],['Grok 4',24],['Gemini 2.5 Pro',25],['o4-mini high',28],['o3 high',34],['GPT-5 high',39],['Claude Opus 4.1',47.6]];
 axes(ctx,W,H,m);label(ctx,'wins + ties vs industry professional (%)',m.l+4,m.t-8,'left');const bw=(W-m.l-m.r)/rows.length;const Y=v=>H-m.b-(H-m.t-m.b)*v/60;
 ctx.strokeStyle=INK3;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(m.l,Y(50));ctx.lineTo(W-m.r,Y(50));ctx.stroke();ctx.setLineDash([]);label(ctx,'50% = parity',m.l+6,Y(50)-6,'left',INK3,MONO);
 rows.forEach(([n,v],i)=>{const x=m.l+bw*i+bw*0.15,w=bw*0.7,y=Y(v);ctx.fillStyle=i===rows.length-1?HL:css('--pen-soft');ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.fillRect(x,y,w,H-m.b-y);ctx.strokeRect(x,y,w,H-m.b-y);label(ctx,v+'%',x+w/2,v>44?y+18:y-8,'center',INK,N?'11.5px "JetBrains Mono", monospace':MONO);{const f='600 11.5px "Bricolage Grotesque", sans-serif';__lines(ctx,n,bw*0.98,f).forEach((t,j)=>label(ctx,t,x+w/2,H-m.b+16+j*13,'center',INK,f));}});
})();
};
CHAPTER_INIT.c5=function(){const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const INK=css('--ink'),PEN=css('--pen'),RED=css('--red'),GREEN=css('--green'),RULE=css('--rule'),INK3=css('--ink-3'),HL=css('--hl');
const MONO='13px "JetBrains Mono", monospace', SANS='600 13px "Bricolage Grotesque", sans-serif';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setupCanvas(c){return __setupCanvas(c);}
function axes(ctx,W,H,m){ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(m.l,m.t);ctx.lineTo(m.l,H-m.b);ctx.lineTo(W-m.r,H-m.b);ctx.stroke();}
function label(ctx,txt,x,y,al,col,font){__label(ctx,txt,x,y,al,col||INK,font||SANS);}
let seed=99;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};

/* ---- hero: self-play curriculum ---- */
(function(){const c=document.getElementById('curricCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:60,t:26,r:24,b:44};const st=document.getElementById('curricStatus');
 let t=0,skill=1.5;const tasks=[];seed=5;
 const X=d=>m.l+(W-m.l-m.r)*d/10,Y=v=>H-m.b-(H-m.t-m.b)*v;
 const succ=d=>1/(1+Math.exp(1.6*(d-skill)));
 function frame(){t++;if(t%6===0){/* proposer: sample near frontier */let best=null,bv=-1;for(let i=0;i<8;i++){const d=Math.max(0.2,Math.min(9.8,skill+(rnd()-0.4)*3));const r=succ(d);const rew=r===0?0:1-r;if(rew>bv&&r>0.03){bv=rew;best=d;}}const r=succ(best);const solved=rnd()<r;tasks.push({d:best,solved,age:0});if(tasks.length>26)tasks.shift();
   /* learn: solving frontier tasks shifts skill */ if(r>0.15&&r<0.85)skill+=0.09;}
  if(skill>9.2){skill=1.5;tasks.length=0;}
  ctx.clearRect(0,0,W,H);axes(ctx,W,H,m);label(ctx,'P(solver succeeds)',m.l+4,m.t-8,'left');label(ctx,'task difficulty →',W-m.r,H-8,'right');
  ctx.strokeStyle=RULE;[0.5].forEach(v=>{ctx.beginPath();ctx.moveTo(m.l,Y(v));ctx.lineTo(W-m.r,Y(v));ctx.stroke();});label(ctx,'50%',m.l-8,Y(0.5)+4,'right',INK3,MONO);
  ctx.strokeStyle=PEN;ctx.lineWidth=3;ctx.beginPath();for(let d=0;d<=10;d+=0.1){d===0?ctx.moveTo(X(d),Y(succ(d))):ctx.lineTo(X(d),Y(succ(d)));}ctx.stroke();
  ctx.fillStyle=HL;ctx.fillRect(X(skill-1.2),m.t,X(skill+1.2)-X(skill-1.2),H-m.t-m.b);ctx.globalCompositeOperation='multiply';ctx.globalCompositeOperation='source-over';
  ctx.strokeStyle=PEN;ctx.lineWidth=3;ctx.beginPath();for(let d=0;d<=10;d+=0.1){d===0?ctx.moveTo(X(d),Y(succ(d))):ctx.lineTo(X(d),Y(succ(d)));}ctx.stroke();
  label(ctx,'learnable zone',X(skill),m.t+14,'center',INK,MONO);
  tasks.forEach(k=>{ctx.fillStyle=k.solved?GREEN:RED;ctx.beginPath();ctx.arc(X(k.d),Y(succ(k.d))+(k.solved?-10:10),5,0,7);ctx.fill();});
  st.innerHTML=`Proposer keeps generating tasks in the yellow zone (hard but learnable, reward 1 − r̄). Solver: <b>${tasks.filter(k=>k.solved).length}</b> solved / <b>${tasks.filter(k=>!k.solved).length}</b> failed recently. Each frontier success nudges the curve right — yesterday's hard task is today's easy one. Skill ≈ <b>${skill.toFixed(1)}</b> / 10.`;}
 frame();setInterval(frame,reduce?1200:120);
})();

/* ---- collapse simulation ---- */
(function(){const c=document.getElementById('collapseCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H;const R=document.getElementById('colR');
 const names=['substitution','geometry','algebra trick','symmetry','induction','bound'];const w=[1.25,1.05,1.08,1.0,0.95,1.03];
 function single(rounds){let q=Array(6).fill(1/6);for(let r=0;r<rounds;r++){q=q.map((v,i)=>v*w[i]);const s=q.reduce((a,b)=>a+b,0);q=q.map(v=>v/s);}return q;}
 function multi(rounds){const agents=[[1.25,1.0,1.0,1.0,0.95,1.0],[1.0,1.22,1.0,1.03,0.95,1.0],[1.0,1.0,1.2,1.0,0.95,1.1],[1.0,1.0,1.0,1.22,1.12,1.0]];const qs=agents.map(wa=>{let q=Array(6).fill(1/6);for(let r=0;r<rounds;r++){q=q.map((v,i)=>v*wa[i]);const s=q.reduce((a,b)=>a+b,0);q=q.map(v=>v/s);}return q;});return qs[0].map((_,i)=>qs.reduce((a,q)=>a+q[i],0)/4);}
 const ent=q=>-q.reduce((a,v)=>a+(v>0?v*Math.log2(v):0),0);
 function draw(){const r=+R.value;document.getElementById('colRO').value=r;ctx.clearRect(0,0,W,H);const qs=single(r),qm=multi(r);
  const N=W<780,short=['sub','geo','alg','sym','ind','bnd'];const panel=(q,x0,title,col)=>{label(ctx,N?title.split(',')[0].replace(' (union)',''):title,x0,22);const bw=(W/2-(N?30:70))/6;q.forEach((v,i)=>{const h=(H-118)*v/0.9;const x=x0+bw*i;ctx.fillStyle=col;ctx.strokeStyle=INK;ctx.fillRect(x+4,H-50-h,bw-8,h);ctx.strokeRect(x+4,H-50-h,bw-8,h);label(ctx,N?short[i]:names[i],x+bw/2,H-34,'center',INK3,'600 10px "Bricolage Grotesque", sans-serif');label(ctx,(v*100).toFixed(0)+'%',x+bw/2,H-56-h,'center',INK,N?'10px "JetBrains Mono", monospace':MONO);});label(ctx,N?`entropy ${ent(q).toFixed(2)} bits`:`entropy ${ent(q).toFixed(2)} bits (max 2.58)`,x0,42,'left',INK3,MONO);};
  if(N){const f='10px "JetBrains Mono", monospace';__lines(ctx,'sub substitution · geo geometry · alg algebra trick · sym symmetry · ind induction · bnd bound',W-28,f).forEach((t,j)=>label(ctx,t,14,H-16+j*12,'left',INK3,f));}
  panel(qs,N?14:40,'single agent, self-trained',css('--red-soft'));panel(qm,N?W/2+10:W/2+30,'four specialised agents (union)',css('--green-soft'));
  document.getElementById('collapseCap').textContent=r===0?'Round 0: both start uniform over six strategies.':`After ${r} rounds the single agent has ${(qs[0]*100).toFixed(0)}% of its mass on one strategy; the four-agent union keeps ${qm.filter(v=>v>0.1).length} strategies above 10%.`;}
 R.addEventListener('input',draw);draw();
})();

/* ---- meta-verifier & runtime steppers ---- */
function stepper(traceId,nextId,resetId,logId,logs,resetMsg){const tr=document.getElementById(traceId);if(!tr)return;const rows=[...tr.children];let i=1;
 document.getElementById(nextId).addEventListener('click',()=>{if(i<rows.length){rows[i].classList.add('show');if(logs[i])document.getElementById(logId).textContent=logs[i];i++;}});
 document.getElementById(resetId).addEventListener('click',()=>{rows.forEach((r,j)=>{if(j>0)r.classList.remove('show');});i=1;document.getElementById(logId).textContent=resetMsg;});}
stepper('metaTrace','metaNext','metaReset','metaLog',{2:'Lecture 3\'s warning, one level up: a verifier used as reward is only as good as its reasons.',3:'The audit targets the evidence chain, not the proof.',4:'And the arms race continues: harder proofs need a stronger verifier again.'},'The meta-verifier audits the evaluation, not the proof. That is stronger than a second vote.');
stepper('runTrace','runNext','runReset','runLog',{4:'Trust hierarchy in action: log content sits below user intent and system policy.',7:'High-risk action → approval gate → checkpoint. The agent can wait hours without losing state.',8:'Every step above is a trace entry an engineer can read.'},'The difference between an LLM that knows Spark and a production data-engineering agent.');

/* ---- learnability reward ---- */
(function(){const c=document.getElementById('learnCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:60,t:20,r:24,b:44};const s=document.getElementById('lrn');
 function draw(){const r=+s.value;document.getElementById('lrnO').value=r.toFixed(2);ctx.clearRect(0,0,W,H);const X=v=>m.l+(W-m.l-m.r)*v,Y=v=>H-m.b-(H-m.t-m.b)*v;axes(ctx,W,H,m);label(ctx,'proposer reward',m.l+4,m.t-6,'left');label(ctx,'solver success r̄',W-m.r,H-8,'right');[0,0.5,1].forEach(v=>label(ctx,v,X(v),H-m.b+18,'center',INK3,MONO));
  ctx.strokeStyle=PEN;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(0.01),Y(0.99));ctx.lineTo(X(1),Y(0));ctx.stroke();ctx.fillStyle=RED;ctx.beginPath();ctx.arc(X(0),Y(0),6,0,7);ctx.fill();label(ctx,'r̄ = 0 → reward 0 (unsolvable)',X(0)+12,Y(0)-10,'left',RED,MONO);
  const rew=r===0?0:1-r;ctx.fillStyle=HL;ctx.beginPath();ctx.arc(X(r),Y(rew),7,0,7);ctx.fill();ctx.strokeStyle=INK;ctx.stroke();
  document.getElementById('learnCap').textContent=r===0?'Success 0%: reward 0. Probably impossible or malformed; no learning signal.':r>0.9?`Success ${(r*100).toFixed(0)}%: reward ${rew.toFixed(2)}. Too easy — the proposer is pushed to invent something harder.`:r<0.35?`Success ${(r*100).toFixed(0)}%: reward ${rew.toFixed(2)}. Difficult but learnable — exactly the frontier the proposer is paid to find.`:`Success ${(r*100).toFixed(0)}%: reward ${rew.toFixed(2)}. Mixed outcomes, useful gradient.`;}
 s.addEventListener('input',draw);draw();
})();

/* ---- watt vs joule ---- */
(function(){const box=document.getElementById('wattCards');if(!box)return;const ids=['pA','tA','pB','tB'];
 function draw(){const [pA,tA,pB,tB]=ids.map(i=>+document.getElementById(i).value);document.getElementById('pAO').value=pA;document.getElementById('tAO').value=tA.toFixed(1);document.getElementById('pBO').value=pB;document.getElementById('tBO').value=tB.toFixed(1);
  const eA=pA*tA,eB=pB*tB;box.innerHTML=`<div><b>System A</b>${pA} W × ${tA}s<br><strong>${eA.toLocaleString()} J</strong> per query</div><div><b>System B</b>${pB} W × ${tB}s<br><strong>${eB.toLocaleString()} J</strong> per query</div><div><b>Per watt winner</b>${pA<pB?'A':pB<pA?'B':'tie'} (lower power)</div><div><b>Per joule winner</b>${eA<eB?'A':eB<eA?'B':'tie'} (lower energy)</div>`;
  document.getElementById('wattCap').textContent=(pA<pB)!==(eA<eB)&&pA!==pB&&eA!==eB?'The two metrics disagree: lower instantaneous power, higher total energy. This is why the v5 paper reports per-joule as well as per-watt, and why hardware\'s contribution jumps from 1.7× to 5.9× when latency is counted.':'Here the two metrics agree. Change the times so they don\'t — that is the case the lecture\'s watt-only framing hides.';}
 ids.forEach(i=>document.getElementById(i).addEventListener('input',draw));draw();
})();

/* ---- routing bars ---- */
(function(){const c=document.getElementById('routeCanvas');if(!c)return;const ctx=setupCanvas(c);const W=c._W,H=c._H,m={l:60,t:26,r:20,b:44};
 const rows=[['energy',64.3],['compute',61.8],['cost',59.0]];axes(ctx,W,H,m);label(ctx,'reduction vs cloud-only (%)',m.l+4,m.t-8,'left');const bw=(W-m.l-m.r)/rows.length;
 rows.forEach(([n,v],i)=>{const x=m.l+bw*i+bw*0.2,w=bw*0.6,h=(H-m.t-m.b)*v/80,y=H-m.b-h;ctx.fillStyle=css('--green-soft');ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.fillRect(x,y,w,h);ctx.strokeRect(x,y,w,h);label(ctx,'−'+v+'%',x+w/2,y-8,'center',INK,MONO);label(ctx,n,x+w/2,H-m.b+18,'center');});
})();

/* ---- compaction toggle ---- */
document.querySelectorAll('[data-cmp]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-cmp]').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.getElementById('cmpRaw').style.display=b.dataset.cmp==='raw'?'':'none';document.getElementById('cmpCmp').style.display=b.dataset.cmp==='cmp'?'':'none';}));

/* ---- risk classifier ---- */
(function(){const btns=document.getElementById('riskBtns');if(!btns)return;const out=document.getElementById('riskOut');
 const acts=[['search the web','low','execute automatically'],['read a document','low','execute automatically'],['query the database (read)','low','execute automatically'],['edit a draft','medium','run on a draft copy'],['modify a local file','medium','run in the sandbox'],['create a ticket','medium','execute; log it'],['send an email','high','pause for approval'],['deploy to production','high','pause for approval'],['issue a refund','high','pause for approval'],['delete data','high','pause for approval']];
 btns.innerHTML=acts.map((a,i)=>`<button class="btn ghost" data-i="${i}">${a[0]}</button>`).join('');
 const col={low:GREEN,medium:PEN,high:RED};
 function show(i){const [n,lvl,act]=acts[i];out.innerHTML=`<div><b>action</b>${n}</div><div><b>risk</b><strong style="color:${col[lvl]}">${lvl.toUpperCase()}</strong></div><div><b>runtime does</b>${act}</div><div><b>why</b>${lvl==='low'?'reversible, no external effect':lvl==='medium'?'changes state, but recoverable':'irreversible, external, or financial'}</div>`;}
 btns.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i);});show(0);
})();
};
CHAPTER_INIT.c6=function(){
 const G=[
 ['10@k','c4','#c4-tenk','Solve rate when you may submit only ten of k sampled programs. Measures the selector, not just the generator; every real product is 10@k.'],
 ['A2A (agent-to-agent)','c5','#c5-state','Proposed Part 10: A protocol for agents to discover and delegate to other agents, complementing MCP, which connects agents to tools.'],
 ['Absolute Zero','c5','#c5-curriculum','One model proposes its own tasks and solves them, rewarded for tasks that are hard but learnable. A self-made curriculum with no externally curated task data (the pretrained model and the environment still come from outside).'],
 ['Advantage','c3','#c3-grpo','How much better one sample did than expected. In GRPO, its reward minus the group mean, divided by the group standard deviation.'],
 ['Agent','c1','#c1-agent','A model in a loop that chooses its own next actions, uses tools, observes results and decides when it is done. Contrast with a fixed workflow.'],
 ['Agentic RAG','c4','#c4-searcho1','Retrieval the model triggers itself, mid-reasoning, whenever it notices missing knowledge, instead of one retrieval step up front.'],
 ['Agentic workflow','c1','#c1-patterns','A graph designed by humans with models in its nodes: chaining, routing, parallelisation, orchestrator–workers, evaluator–optimiser.'],
 ['AlphaCode','c4','#c4-alphacode','Sample about a million programs per problem, filter on public tests, cluster by behaviour, submit one per cluster. Brute-force search plus curation.'],
 ['AlphaCode 2','c4','#c4-alphacode2','A Gemini-based successor that reached similar performance with far fewer samples by combining a stronger base model, a family of diverse policies and a learned scorer. Better models and better selection beat brute force.'],
 ['Approval gate','c5','#c5-security','Proposed Part 10: A point where the runtime pauses for a human before an irreversible, external or financial action.'],
 ['Archon','c1','#c1-archon','Searches over whole inference pipelines — ensembling, fusion, ranking, critique, testing — rather than tuning a single prompt or model.'],
 ['Best-of-N','c2','#c2-gap','Generate N answers and return the one a verifier scores highest. With an imperfect verifier, larger N can surface more confident false positives.'],
 ['Breadth vs depth','c1','#c1-spend','Spend compute on many independent attempts (breadth) or on revising one attempt (depth). Easier problems favour depth; the best mix for hard problems is still an open question.'],
 ['Chain of thought','c1','#c1-cot','Letting the model write intermediate steps before the answer. Extra tokens are extra computation, so the answer can change.'],
 ['Clip-Higher','c3','#c3-dapo','DAPO change that raises the upper clip bound so low-probability exploratory tokens can grow, preventing entropy collapse.'],
 ['Compute-optimal allocation','c1','#c1-spend','Estimating problem difficulty first, then choosing how much and what kind of test-time compute to spend on it.'],
 ['Constitutional AI','c2','#c2-cai','Feedback from written principles: the model critiques and revises against a constitution, and AI preferences (RLAIF) replace human labels for harmlessness.'],
 ['Context window','c5','#c5-memory','Proposed Part 10: What the model can see right now. It is not memory: anything not written somewhere durable is gone when the context resets.'],
 ['Coverage','c1','#c1-passk','The fraction of problems solved by at least one of k attempts (pass@k with an oracle). Latent capability, not delivered accuracy.'],
 ['Curriculum','c5','#c5-curriculum','The sequence of tasks a learner trains on. Self-improvement stalls when tasks become all too easy or all impossible.'],
 ['DAPO','c3','#c3-dapo','A set of fixes that makes GRPO-style RL stable at scale: Clip-Higher, dynamic sampling, token-level loss and overlong-response shaping.'],
 ['DeepScholar-Bench','c4','#c4-deepscholar','Evaluates research synthesis — written related-work sections — on knowledge synthesis, retrieval quality and whether claims are verifiable.'],
 ['DeepSeekMath-V2','c5','#c5-verifier','Trains a proof verifier and a meta-verifier that audits the verifier\'s analysis, so cleaner reward signals train a stronger prover.'],
 ['Diversity collapse','c5','#c5-diversity','Repeated self-training concentrates probability on a few successful strategies, shrinking exploration even while accuracy rises.'],
 ['Dynamic sampling','c3','#c3-dapo','Dropping prompts whose sampled group is all correct or all wrong, since they give zero advantage and waste compute.'],
 ['Execution feedback','c2','#c2-rlef','Signal from actually running something: tests, compilers, interpreters. Objective and scalable, but only a partial check, since passing tests is not the same as being correct.'],
 ['Flywheel','c1','#c1-flywheel','Generate → verify → keep successes → train on them → generate better. Works fastest where a real verifier exists.'],
 ['GDPval','c4','#c4-gdpval','Real professional deliverables across many occupations, graded by experts against a professional\'s own work. Asks whether output is useful.'],
 ['Generation–verification gap','c1','#c1-gap','The distance between what a model can generate (coverage) and what you can reliably select. Closing it is the engineering problem.'],
 ['Goodhart\'s law','c5','#c5-slow','When a measure becomes a target it stops measuring. Strong RL optimisers find what a learned reward model loves but reality does not.'],
 ['GRPO','c3','#c3-grpo','Group Relative Policy Optimisation: sample a group per prompt, normalise rewards within the group, update with no critic network.'],
 ['Idempotency','c5','#c5-state','Proposed Part 10: An action that can be safely retried because repeating it has no extra effect — needed before any agent retry of an external call.'],
 ['Intelligence per watt','c5','#c5-watt','Capability divided by power. With energy = power × time, a faster, hungrier system can still use fewer joules per task.'],
 ['LATS','c3','#c3-lats','Language Agent Tree Search: Monte Carlo tree search over reason-act-observe trajectories, with written reflections on why each attempt worked or failed.'],
 ['Learnability reward','c5','#c5-curriculum','1 − r̄ for a proposed task, zero if never solved. Pushes the proposer toward the frontier of what the solver can learn.'],
 ['LLM judge','c1','#c1-gap','A model asked whether an answer is good. An opinion that can be confidently wrong and gamed by search — unlike an executable verifier.'],
 ['Majority vote','c1','#c1-gap','Return the most common answer. Plateaus because it can only recover problems where the right answer is also the most frequent.'],
 ['Math-Shepherd','c2','#c2-shepherd','Labels each reasoning step automatically by rolling out from it and checking how often it reaches the right answer. Process labels without humans.'],
 ['MCP (Model Context Protocol)','c5','#c5-state','Proposed Part 10: A standard interface for connecting agents to tools and data sources.'],
 ['Memory: episodic, semantic, procedural','c5','#c5-memory','Proposed Part 10: What happened, what is true, and how to do things. Each needs different storage, retrieval and forgetting.'],
 ['Meta-verifier','c5','#c5-verifier','A checker that audits the verifier\'s reasoning rather than the answer, catching scores that are right for hallucinated reasons.'],
 ['METR time horizon','c4','#c4-metr','The human task duration at which an agent succeeds 50% of the time. Grew with a doubling time of about seven months in the lecture\'s fit.'],
 ['Multi-agent fine-tuning','c5','#c5-diversity','Several agents from one base, each fine-tuned on its own debate data so they specialise; generators and critics keep reasoning diverse across rounds.'],
 ['Observability','c5','#c5-observe','Proposed Part 10: Tracing every model call, tool call and decision so a failure can be attributed to a step. The basis for agent SLOs.'],
 ['ORM (outcome reward model)','c2','#c2-orm','A verifier that scores only the final answer. Cheap to label, but rewards right answers reached by wrong reasoning.'],
 ['pass@1 vs pass@k','c1','#c1-passk','pass@1: did the answer you returned succeed? pass@k: did any of k attempts succeed? Training turns latent pass@k into pass@1.'],
 ['PRM (process reward model)','c2','#c2-prm','A verifier that scores every reasoning step, so it can locate the first error and guide search step by step.'],
 ['Prompt injection','c5','#c5-security','Proposed Part 10: Instructions hidden in content the agent reads. The runtime must treat retrieved content as data, never as instruction.'],
 ['ReAct','c2','#c2-react','Interleave reasoning with actions and observations, so the environment can interrupt a wrong chain of thought.'],
 ['Reason-in-Documents','c4','#c4-searcho1','Search-o1\'s step that condenses retrieved documents into only the evidence relevant to the current reasoning before injecting it.'],
 ['Reasoning model','c1','#c1-reason','A model trained, usually with RL on verifiable tasks, to think at length before answering. Spending more thinking on harder problems is the next step the course builds toward.'],
 ['Reliability (50% vs 80%)','c4','#c4-reliability','Requiring 80% rather than 50% success shrinks the usable time horizon several-fold. Most real work needs the stricter number.'],
 ['Repeated sampling','c1','#c1-passk','Drawing many independent answers to one problem. Coverage keeps rising across orders of magnitude of samples, as long as the samples stay diverse.'],
 ['RLAIF','c2','#c2-cai','Reinforcement learning from AI feedback: preference labels come from a model guided by principles instead of humans.'],
 ['RLEF','c2','#c2-rlef','RL from execution feedback: train a code model over multiple turns to read test results and actually use them to repair its program.'],
 ['Scaling laws','c1','#c1-scale','Loss falls as a power law in parameters, data and compute — a straight line on log–log axes that made training budgets predictable.'],
 ['Search-o1','c4','#c4-searcho1','A reasoning model that issues searches mid-thought when uncertain, with Reason-in-Documents to keep retrieved noise out.'],
 ['Self-consistency','c3','#c3-lats','How often independent samples agree. Used as a majority-vote selector, and in LATS as part of each state\'s value estimate.'],
 ['SLO (for agents)','c5','#c5-observe','Proposed Part 10: A service-level objective for an agent: task success, tool-error rate, unsafe-action rate, human-escalation rate, latency and cost.'],
 ['SPRINT','c3','#c3-sprint','Trains a model to plan which reasoning steps are independent, so a runtime can run them in parallel stages and cut sequential tokens.'],
 ['STaR','c3','#c3-star','Self-Taught Reasoner: keep rationales that reach correct answers, rationalise failures given the answer, fine-tune, repeat.'],
 ['SWiRL','c3','#c3-swirl','Step-Wise RL: break synthetic multi-step trajectories into per-action examples, filter with a judge, and optimise each next action.'],
 ['Test-time compute','c1','#c1-ttc','Compute spent on one problem at inference — longer thinking, more samples, search, verification. A scaling axis separate from training.'],
 ['UCT','c3','#c3-uct','Upper Confidence bound for Trees: pick the child with best value plus an exploration bonus that favours rarely visited nodes.'],
 ['Verifier','c2','#c2-uses','Anything that checks an answer: tests, proof checkers, reward models, judges. Used to rerank, to guide search, or as a training reward.'],
 ['WEAVER','c2','#c2-weaver','Combines many weak verifiers by estimating each one\'s accuracy without labels, then distils the ensemble into a small fast verifier.']
 ];
 const names={c1:'Lectures 1–2',c2:'Lectures 3–4',c3:'Lectures 5–6',c4:'Lectures 7–8',c5:'Lecture 9 + Part 10'};
 const dl=document.getElementById('gloss'),q=document.getElementById('glossQ'),seg=document.getElementById('glossCh'),cnt=document.getElementById('glossN'),empty=document.getElementById('glossEmpty');
 const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 G.sort((a,b)=>a[0].localeCompare(b[0],'en',{sensitivity:'base'}));
 dl.innerHTML=G.map(g=>`<div class="g" data-ch="${g[1]}" data-s="${esc((g[0]+' '+g[3]).toLowerCase())}"><dt>${esc(g[0])} <span class="gch">${names[g[1]]}</span></dt><dd>${esc(g[3])} <a href="${__href(g[2])}" aria-label="Read about ${esc(g[0])}">read →</a></dd></div>`).join('');
 let ch='all';const items=[...dl.children];
 function apply(){const t=q.value.trim().toLowerCase();let n=0;items.forEach(el=>{const ok=(ch==='all'||el.dataset.ch===ch)&&(!t||el.dataset.s.includes(t));el.hidden=!ok;if(ok)n++;});cnt.textContent=n+' of '+items.length+' terms';empty.hidden=n>0;}
 q.addEventListener('input',apply);
 seg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ch=b.dataset.g;seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));apply();});
 apply();
};
(function(){
const inited={};let io=null;
function chapterOf(hash){const m=/^#(c\d+)/.exec(hash||'');return m&&document.getElementById(m[1])?m[1]:__PAGE;}
function activate(ch){
  document.querySelectorAll('.chapter').forEach(a=>a.classList.toggle('on',a.id===ch));
  document.querySelectorAll('.toc').forEach(t=>t.classList.toggle('on',t.dataset.for===ch));
  document.querySelectorAll('#chapters a').forEach(a=>a.classList.toggle('on',a.dataset.ch===ch));
  {const a=document.querySelector('#chapters a[data-ch="'+ch+'"]');const ul=document.getElementById('chapters');if(a&&innerWidth<=980)ul.scrollLeft=a.parentElement.offsetLeft-ul.offsetLeft-16;}
  if(!inited[ch]){inited[ch]=true;try{if(CHAPTER_INIT[ch])CHAPTER_INIT[ch]();}catch(e){console.error(e);}}
  const links=[...document.querySelectorAll('.toc[data-for="'+ch+'"] a')];const secs=links.map(a=>document.querySelector(a.getAttribute('href')));
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.remove('active'));const i=secs.indexOf(e.target);if(i>-1){links[i].classList.add('active');const rail=document.querySelector('.rail');if(innerWidth>980){const lt=links[i].offsetTop,lb=lt+links[i].offsetHeight;if(lt<rail.scrollTop+40)rail.scrollTop=lt-40;else if(lb>rail.scrollTop+rail.clientHeight-40)rail.scrollTop=lb-rail.clientHeight+40;}}}});},{rootMargin:'-20% 0px -70% 0px'});
  secs.forEach(s=>s&&io.observe(s));
}
function route(){const h=location.hash;const ch=chapterOf(h);const was=document.querySelector('.chapter.on');activate(ch);
  const target=h&&document.querySelector(h);
  if(target&&!/-top$/.test(h))target.scrollIntoView();else if(!was||was.id!==ch)window.scrollTo(0,0);}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h.length<2)return;e.preventDefault();
  const ch=chapterOf(h);const was=document.querySelector('.chapter.on');activate(ch);
  try{history.replaceState(null,'',h);}catch(x){}
  const t=document.querySelector(h);if(t&&!/-top$/.test(h))t.scrollIntoView();else window.scrollTo(0,0);});

/* ---- audit additions: self-check marks, keys, a11y, print ---- */
const store={get(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const marks=store.get('cs329a-marks')||{};
const qs=[...document.querySelectorAll('section[id$="-quiz"] details')];
const score=document.getElementById('qscore');
function paintScore(){let g=0,r=0;Object.values(marks).forEach(m=>{if(m==='got')g++;else if(m==='review')r++;});
  if(!g&&!r){score.hidden=true;return;}score.hidden=false;const n=40;
  score.innerHTML=`Check yourself: <b>${g}</b> of ${n} got · <b>${r}</b> to review<div class="bar"><i style="width:${g/n*100}%"></i><i class="r" style="width:${r/n*100}%"></i></div>`;}
qs.forEach((d,i)=>{const id=d.closest('section').id+'-'+i;d.dataset.q=id;
  const row=document.createElement('div');row.className='qmark';
  row.innerHTML='<span>How did you do?</span><button type="button" data-m="got">Got it</button><button type="button" data-m="review">Review later</button>';
  d.appendChild(row);
  const sync=()=>{const m=marks[id];d.classList.toggle('m-got',m==='got');d.classList.toggle('m-review',m==='review');row.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.m===m);b.setAttribute('aria-pressed',b.dataset.m===m);});};
  row.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;marks[id]=marks[id]===b.dataset.m?undefined:b.dataset.m;if(!marks[id])delete marks[id];store.set('cs329a-marks',marks);sync();paintScore();});
  sync();});
paintScore();

const order=['c0','c1','c2','c3','c4','c5','c6'];
function go(h){const mm=/^#(c\d+)/.exec(h);if(mm&&!document.getElementById(mm[1])){location.href=__href(h);return;}const ch=chapterOf(h);activate(ch);try{history.replaceState(null,'',h);}catch(x){}const t=document.querySelector(h);if(t&&!/-top$/.test(h))t.scrollIntoView();else window.scrollTo(0,0);}
document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const tg=e.target;if(tg.closest&&tg.closest('input,textarea,select,[contenteditable]'))return;
  const cur=(document.querySelector('.chapter.on')||{}).id||'c1';const i=order.indexOf(cur);
  if(e.key===']'&&i<order.length-1){e.preventDefault();go('#'+order[i+1]+'-top');}
  else if(e.key==='['&&i>0){e.preventDefault();go('#'+order[i-1]+'-top');}
  else if(e.key==='g'){e.preventDefault();go('#c6-top');}
  else if(e.key==='/'){e.preventDefault();go('#c6-glossary');setTimeout(()=>{const q=document.getElementById('glossQ');q&&q.focus({preventScroll:true});},60);}
});

document.querySelectorAll('canvas').forEach(c=>{if(c.getAttribute('aria-label'))return;const f=c.closest('figure');const cap=f&&f.querySelector('figcaption');
  let txt=cap?cap.textContent:'';if(!txt){const sec=c.closest('section');const h=sec&&(sec.querySelector('h3')||sec.querySelector('h2'));txt='Interactive chart: '+(h?h.textContent:'');}
  c.setAttribute('role','img');c.setAttribute('aria-label',txt.replace(/\s+/g,' ').trim().slice(0,240));});
document.querySelectorAll('input[type=range]').forEach(r=>{if(r.getAttribute('aria-label')||r.closest('label'))return;const p=r.previousElementSibling;if(p&&p.textContent.trim())r.setAttribute('aria-label',p.textContent.trim());});

let opened=[];
addEventListener('beforeprint',()=>{order.forEach(ch=>{if(!inited[ch]){inited[ch]=true;try{if(CHAPTER_INIT[ch])CHAPTER_INIT[ch]();}catch(e){}}});opened=[...document.querySelectorAll('details:not([open])')];opened.forEach(d=>d.open=true);});
addEventListener('afterprint',()=>{opened.forEach(d=>d.open=false);opened=[];});
document.querySelectorAll('.loop-wrap > svg').forEach(sv=>{const d=document.createElement('div');d.className='svgscroll';sv.parentNode.insertBefore(d,sv);d.appendChild(sv);const h=document.createElement('div');h.className='swipe';h.textContent='Swipe to see the whole diagram →';d.after(h);});
document.querySelectorAll('.ctl label').forEach(l=>{if(!l.querySelector('input[type=range]'))return;l.classList.add('rng');const t=[...l.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());t.forEach(n=>{const sp=document.createElement('span');sp.className='lt';sp.textContent=n.textContent.trim();l.replaceChild(sp,n);});});
/* ---- header: sections menu, current section, progress, back to top, reading time ---- */
(function(){
  ['c1','c2','c3','c4','c5'].forEach(ch=>{const a=document.getElementById(ch);if(!a)return;const words=(a.innerText||a.textContent).split(/\s+/).length;const figs=a.querySelectorAll('canvas,.loop-wrap,.trace,.steps').length;const secs=a.querySelectorAll('section:not(.hero)').length;
    const mins=Math.round(words/230+figs*0.8);const hero=a.querySelector('.hero');const sub=hero&&hero.querySelector('.sub');if(!sub)return;
    const m=document.createElement('div');m.className='readmeta';m.innerHTML=`<span>about ${mins} min</span><span>${secs} sections</span><span>${figs} interactive figures</span>`;sub.after(m);});
  document.querySelectorAll('main table').forEach(t=>{const rows=[...t.rows];if(!rows.length)return;const head=rows[0];if(!head.querySelector('th'))return;head.classList.add('hdr');const labels=[...head.cells].map(c=>c.textContent.trim());
    rows.slice(1).forEach(r=>[...r.cells].forEach((c,i)=>{if(labels[i])c.setAttribute('data-label',labels[i]);}));t.classList.add('cards');});
  const bar=document.getElementById('topbar');if(!bar)return;
  const sheet=document.createElement('div');sheet.className='msheet';sheet.id='msheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-label','Chapters');
  sheet.innerHTML='<div class="in"><div class="hd"><b>Chapters</b><button type="button">Close</button></div><div class="chs"></div></div>';
  document.body.appendChild(sheet);
  const top=document.createElement('button');top.className='totop';top.type='button';top.setAttribute('aria-label','Back to top');top.textContent='↑';document.body.appendChild(top);
  top.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  const btn=bar.querySelector('.tb-btn');
  const open=()=>{sheet.querySelector('.chs').innerHTML=[...document.querySelectorAll('#chapters > li > a')].map(a=>a.outerHTML).join('');
    sheet.classList.add('open');document.body.classList.add('menu-open');btn.setAttribute('aria-expanded','true');sheet.querySelector('.hd button').focus();};
  const close=restore=>{sheet.classList.remove('open');document.body.classList.remove('menu-open');btn.setAttribute('aria-expanded','false');if(restore)btn.focus();};
  btn.addEventListener('click',()=>sheet.classList.contains('open')?close(true):open());sheet.querySelector('.hd button').addEventListener('click',()=>close(true));
  sheet.addEventListener('click',e=>{if(e.target===sheet)close(true);else if(e.target.closest('a'))setTimeout(()=>close(false),0);});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet.classList.contains('open'))close(true);});
  const pbar=bar.querySelector('.tb-prog');let ticking=false;
  function upd(){ticking=false;
    const d=document.documentElement;pbar.style.width=(d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight)*100)+'%';top.classList.toggle('show',d.scrollTop>1200);}
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(upd);}},{passive:true});addEventListener('resize',upd);
  document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))setTimeout(upd,60);});upd();
})();

route();
const prog=document.getElementById('prog');addEventListener('scroll',()=>{const d=document.documentElement;prog.style.width=(d.scrollTop/(d.scrollHeight-d.clientHeight)*100)+'%';},{passive:true});
})();

/* ===== site additions: lecture player, section links, print ===== */
(function(){
  // an old-style link such as /#c3-lats on the home page goes to the right page
  if(__PAGE==='c0'){const m=/^#(c[1-6])/.exec(location.hash);if(m)location.replace(__href(location.hash));}
  const toSec=t=>{const p=t.split(':').map(Number);return p.length===3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1];};
  // Stanford blocks embedded playback, so every timestamp opens the lecture on YouTube at that moment
  const esc=s=>s.replace(/[&<>]/g,c=>c==='&'?'&amp;':c==='<'?'&lt;':'&gt;');
  const ytUrl=(n,t)=>{const id=__VIDEOS[n];if(!id)return '';return 'https://www.youtube.com/watch?v='+id+(t?'&t='+t+'s':'');};
  document.querySelectorAll('.ts').forEach(el=>{const txt=el.textContent.replace(/\u00a0/g,' ');const re=/Lecture\s+(\d+)\s*·\s*/g;const marks=[...txt.matchAll(re)];if(!marks.length)return;
    let html='',cursor=0;
    marks.forEach((m,i)=>{html+=esc(txt.slice(cursor,m.index));const n=+m[1];const start=m.index+m[0].length;const end=i+1<marks.length?marks[i+1].index:txt.length;const body=txt.slice(start,end);cursor=end;
      const linked=body.split(',').map(seg=>{const tm=seg.match(/~?(\d{1,2}:\d{2}(?::\d{2})?)/);if(!tm||!__VIDEOS[n])return esc(seg);const t=toSec(tm[1]);const at=seg.indexOf(tm[1]);const url=ytUrl(n,t);
        return esc(seg.slice(0,at))+'<a class="tsplay" href="'+url+'" target="_blank" rel="noopener noreferrer">▶ '+tm[1]+'</a>'+esc(seg.slice(at+tm[1].length));}).join(',');
      html+='Lecture '+n+' · '+linked;});
    html+=esc(txt.slice(cursor));el.innerHTML=html;});
  document.querySelectorAll('button.tsplay').forEach(b=>{const a=document.createElement('a');a.className=b.className;a.href=ytUrl(b.dataset.v,+b.dataset.t||0);a.target='_blank';a.rel='noopener noreferrer';a.textContent=b.textContent;const lab=b.getAttribute('aria-label');if(lab)a.setAttribute('aria-label',lab);b.replaceWith(a);});
  document.querySelectorAll('.vlist li').forEach(li=>{const link=li.querySelector('a.tsplay');const label=li.querySelector('span');if(!link)return;const id=(link.href.match(/[?&]v=([^&]+)/)||[])[1]||'';
    const card=document.createElement('a');card.className='vcard';card.href=link.href;card.target='_blank';card.rel='noopener noreferrer';
    const thumb=document.createElement('span');thumb.className='vthumb';const img=document.createElement('img');img.alt='';img.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';thumb.appendChild(img);
    const meta=document.createElement('span');meta.className='vmeta';const title=document.createElement('b');title.textContent=link.textContent.replace(/^▶\s*/,'');const sub=document.createElement('span');sub.textContent=label?label.textContent:'';
    meta.appendChild(title);meta.appendChild(sub);card.appendChild(thumb);card.appendChild(meta);li.replaceChildren(card);});
  // copy a link to any section
  const toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');document.body.appendChild(toast);let tt;
  const say=t=>{toast.textContent=t;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),1600);};
  document.querySelectorAll('main section[id]:not(.hero) > h2').forEach(h=>{const id=h.parentElement.id;const b=document.createElement('button');b.type='button';b.className='hlink';b.textContent='#';b.setAttribute('aria-label','Copy a link to this section');
    b.addEventListener('click',()=>{const url=location.origin+location.pathname+'#'+id;try{history.replaceState(null,'','#'+id);}catch(x){}
      const done=()=>say('Link copied');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(done,()=>say(url));else say(url);});h.appendChild(b);});
  document.querySelectorAll('.printbtn').forEach(b=>b.addEventListener('click',()=>window.print()));
  // arriving from another page with #section: land on it once the layout has settled
  const land=()=>{const h=location.hash;if(!h||h.length<2)return;let t=null;try{t=document.querySelector(h);}catch(x){}if(t&&!/-top$/.test(h))t.scrollIntoView({behavior:'instant',block:'start'});};
  if(document.readyState==='complete')setTimeout(land,0);else addEventListener('load',()=>setTimeout(land,0));
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(land,50));
})();
