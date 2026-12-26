/* Celestial sky behind the page: nebula and Milky Way are drawn once; only the stars move (30 fps). */
(()=>{
const first=document.getElementById('c');if(!first)return;
const cv=document.createElement('canvas');cv.id='sky';cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block';
first.parentNode.insertBefore(cv,first);
const g=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,R=Math.random,TAU=6.2832;
let W=0,H=0,NEB=null;
const ST=[];for(let i=0;i<150;i++){const l=i%3;ST.push({x:R(),y:R(),l,r:.7+R()*(.6+l*.5),p:R()*TAU,s:.5+R()*1.6,w:R()<.14,c:R()<.08})}
function glow(n,x,y,r,c,a){const q=n.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.5,'rgba('+c+','+a*.35+')');q.addColorStop(1,'rgba('+c+',0)');n.fillStyle=q;n.fillRect(x-r,y-r,r*2,r*2)}
function build(){NEB=document.createElement('canvas');NEB.width=W;NEB.height=H;const n=NEB.getContext('2d'),M=Math.max(W,H);
 for(const b of [[.14,.12,.62,'255,50,45',.2],[.9,.86,.56,'135,40,175',.14],[.74,.16,.46,'70,100,235',.11],[.38,.92,.5,'205,40,75',.13]])glow(n,b[0]*W,b[1]*H,b[2]*M,b[3],b[4]);
 n.save();n.translate(W*.5,H*.5);n.rotate(-.5);const L=M*.9;
 for(let i=0;i<4;i++){const q=n.createLinearGradient(0,-H*.22,0,H*.22);q.addColorStop(0,'rgba(255,90,70,0)');q.addColorStop(.5,'rgba(255,110,90,'+(.05-i*.008)+')');q.addColorStop(1,'rgba(90,110,240,0)');n.fillStyle=q;n.fillRect(-L,-H*.2+i*H*.02,L*2,H*.4-i*H*.04)}
 for(let i=0;i<900;i++){n.fillStyle='rgba(255,'+(200+R()*50|0)+','+(190+R()*60|0)+','+(.1+R()*.45)+')';n.fillRect((R()*2-1)*L,(R()+R()+R()-1.5)*H*.16,.8+R()*1.1,.8+R()*1.1)}
 n.restore()}
const fit=()=>{W=innerWidth;H=innerHeight;cv.width=W;cv.height=H;build();draw(0)};
let sh=null,shT=3;
function draw(T){const pxv=(typeof px==='number'?px:0),sy=scrollY||0;g.clearRect(0,0,W,H);g.drawImage(NEB,0,0);
 for(const s of ST){const k=.012+.022*s.l,x=((s.x*W-pxv*W*k)%W+W)%W,y=((s.y*H-sy*(.015+.03*s.l))%H+H)%H,tw=.35+.65*(.5+.5*Math.sin(T*s.s+s.p));g.fillStyle=s.c?'rgba(160,190,255,'+(tw*.8).toFixed(2)+')':(s.w?'rgba(255,205,190,'+tw.toFixed(2)+')':'rgba(255,255,255,'+(tw*.9).toFixed(2)+')');g.fillRect(x,y,s.r,s.r)}
 if(!RM){if(!sh&&T>shT){const sp=700+R()*400;sh={x:W*(.35+R()*.6),y:H*R()*.4,vx:-sp,vy:sp*.42,a:0};shT=T+6+R()*9}
  if(sh){sh.x+=sh.vx*.033;sh.y+=sh.vy*.033;sh.a+=.033;const f=Math.max(0,1-sh.a/1.1),q=g.createLinearGradient(sh.x,sh.y,sh.x-sh.vx*.12,sh.y-sh.vy*.12);q.addColorStop(0,'rgba(255,235,225,'+.9*f+')');q.addColorStop(1,'rgba(255,90,70,0)');g.strokeStyle=q;g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(sh.x,sh.y);g.lineTo(sh.x-sh.vx*.12,sh.y-sh.vy*.12);g.stroke();if(sh.a>1.1)sh=null}}}
addEventListener('resize',()=>{clearTimeout(fit.t);fit.t=setTimeout(fit,150)});
fit();if(RM)return;
let last=0;(function f(now){requestAnimationFrame(f);if(document.hidden||now-last<32)return;last=now;draw(now/1000)})(0);
})();
