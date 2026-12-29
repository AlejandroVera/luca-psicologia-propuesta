document.documentElement.innerHTML='<head></head><body style="margin:0;background:#333"></body>';
window.__load=async(p,w=390,h=760)=>{document.body.innerHTML='';const t=await (await fetch(p+'?m='+Date.now(),{credentials:'omit',cache:'no-store'})).text();const f=document.createElement('iframe');f.id='mf';f.style.cssText=`width:${w}px;height:${h}px;border:0;background:#fff;display:block`;f.srcdoc=t.replace('<head>','<head><base href="https://lucapsicologia.com'+p+'">');document.body.appendChild(f);await new Promise(r=>{f.onload=r;setTimeout(r,12000)});const d=f.contentDocument;d.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');await new Promise(r=>setTimeout(r,1200));return d};
window.__aud=(d,W)=>{const w=d.defaultView,o={};const add=(k,v)=>{(o[k]=o[k]||[]);if(o[k].length<8&&!o[k].includes(v))o[k].push(v)};
const nm=e=>e.tagName.toLowerCase()+(e.className&&e.className.baseVal===undefined?'.'+String(e.className).trim().split(/\s+/).slice(-1)[0]:'')+':'+(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,35);
const vw=d.documentElement.clientWidth;if(d.documentElement.scrollWidth>vw+1)add('OVERFLOW',d.documentElement.scrollWidth+'>'+vw);
const fixed=e=>{for(let x=e;x&&x!==d.body;x=x.parentElement){if(w.getComputedStyle(x).position==='fixed')return true}return false};
const clip=e=>{for(let x=e.parentElement;x&&x!==d.body;x=x.parentElement){if(w.getComputedStyle(x).overflowX!=='visible')return true}return false};
const leaves=[];
for(const e of d.body.querySelectorAll('*')){if(e.closest('svg')&&e.tagName!=='svg')continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const c=w.getComputedStyle(e);if(c.visibility==='hidden'||c.opacity==='0')continue;
if(e.closest('.cky-consent-container,#cmplz-cookiebanner-container,.joinchat,#wpadminbar,.ti-widget'))continue;if(e.closest('nav,header,[class*=menu],[class*=mnav],[class*=drawer],#mnav'))continue;
if((r.right>vw+2||r.left<-2)&&!clip(e)&&!fixed(e))add('fuera',nm(e)+' '+Math.round(r.left)+'..'+Math.round(r.right));
const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);
if(own){const fs=parseFloat(c.fontSize);if(fs<12)add('letra',fs+' '+nm(e));
if(e.scrollWidth>e.clientWidth+2&&c.overflowX!=='visible'&&c.display!=='inline')add('cortado',nm(e));
if(r.width<110&&r.height>150)add('estrecho',nm(e)+' '+Math.round(r.width)+'x'+Math.round(r.height));
if(!fixed(e)){const g=d.createRange();for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim().length>1){g.selectNodeContents(n);for(const q of g.getClientRects()){if(q.width>2){leaves.push([e,q]);if(q.right>vw-6||q.left<6)add('pegado',nm(e)+' '+Math.round(q.left)+'..'+Math.round(q.right))}}}}}
if(e.tagName==='IMG'){if(!e.naturalWidth)add('imgrota',e.src.slice(-60));else if(c.objectFit==='fill'&&Math.abs((r.width/r.height)/(e.naturalWidth/e.naturalHeight)-1)>.06)add('deformada',e.src.split('/').pop()+' '+Math.round(r.width)+'x'+Math.round(r.height));if(!e.hasAttribute('alt'))add('sinalt',e.src.split('/').pop())}
if((e.tagName==='A'||e.tagName==='BUTTON')&&W<700&&c.display!=='inline'&&r.height<30)add('toque',nm(e)+' '+Math.round(r.height));
}
for(let i=0;i<leaves.length;i++)for(let j=i+1;j<Math.min(leaves.length,i+400);j++){const a=leaves[i],b=leaves[j];if(a[0]===b[0]||a[0].contains(b[0])||b[0].contains(a[0]))continue;const x=Math.min(a[1].right,b[1].right)-Math.max(a[1].left,b[1].left),y=Math.min(a[1].bottom,b[1].bottom)-Math.max(a[1].top,b[1].top);if(x>4&&y>6)add('solape',nm(a[0])+' || '+nm(b[0]))}
const h1=d.querySelectorAll('h1').length;if(h1!==1)add('h1',h1+'');
// huecos verticales grandes sin contenido
const ys=[];d.querySelectorAll('p,h1,h2,h3,h4,li,img,a,span,input,textarea,iframe,summary,button').forEach(e=>{if(e.closest('nav,header'))return;const r=e.getBoundingClientRect();if(r.width&&r.height&&!fixed(e))ys.push([r.top,r.bottom])});ys.sort((a,b)=>a[0]-b[0]);let m=0;for(const [t,b] of ys){if(m&&t-m>190)add('hueco',Math.round(m)+'-'+Math.round(t));m=Math.max(m,b)}
o.alto=d.documentElement.scrollHeight;return o};
window.__run=async(P,Ws)=>{window.__res={};window.__links=window.__links||{};for(const W of Ws)for(const p of P){try{const d=await __load(p,W);__res[W+' '+p]=__aud(d,W);d.querySelectorAll('a[href]').forEach(a=>{const h=a.href;(__links[h]=__links[h]||new Set()).add(p)})}catch(e){__res[W+' '+p]={ERR:String(e)}}}window.__done=true};
