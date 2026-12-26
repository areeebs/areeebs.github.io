/* Light finishing touches: a soft bloom on the particle scenes, a cursor glow, and a scroll line. */
(()=>{const c=document.getElementById('c');if(!c)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
{const bar=document.createElement('div');bar.setAttribute('aria-hidden','true');bar.style.cssText='position:fixed;left:0;top:0;height:2px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#ff5446,#ffb0a0,#9fc4ff);z-index:60;pointer-events:none;will-change:transform';document.body.appendChild(bar);
 const upd=()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'};addEventListener('scroll',upd,{passive:true});upd();
 const gl=document.createElement('div');gl.setAttribute('aria-hidden','true');gl.style.cssText='position:fixed;left:0;top:0;width:480px;height:480px;margin:-240px 0 0 -240px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,90,70,.12),rgba(255,90,70,.035) 42%,transparent 70%);opacity:0;transition:opacity .8s;z-index:2;will-change:transform';document.body.appendChild(gl);
 let tx=-999,ty=-999,gx=-999,gy=-999,mv=0;addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;gl.style.opacity=1;mv=1},{passive:true});document.addEventListener('mouseleave',()=>{gl.style.opacity=0});
 (function m(){requestAnimationFrame(m);if(!mv&&Math.abs(tx-gx)<.5&&Math.abs(ty-gy)<.5)return;gx+=(tx-gx)*.14;gy+=(ty-gy)*.14;gl.style.transform='translate3d('+gx+'px,'+gy+'px,0)';if(Math.abs(tx-gx)<.5&&Math.abs(ty-gy)<.5)mv=0})()}
const bl=document.createElement('canvas');bl.id='bloom';bl.setAttribute('aria-hidden','true');
bl.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen;opacity:.7';
c.after(bl);const g=bl.getContext('2d');let w=1,h=1;
const fit=()=>{w=bl.width=Math.ceil(innerWidth/10);h=bl.height=Math.ceil(innerHeight/10)};fit();addEventListener('resize',fit);
let n=0,last=-1,boost=0;
(function f(){requestAnimationFrame(f);if(document.hidden||++n%3)return;
 const s=typeof scene==='number'?scene:0;if(s!==last){if(last>=0)boost=1;last=s}
 boost*=.9;g.clearRect(0,0,w,h);g.drawImage(c,0,0,w,h);bl.style.opacity=(.7+.25*boost).toFixed(2)})();
})();
