/* AI link click-through and AI arrival: the initialization lines now sit over a calm, slowly drifting starfield
   (crisp stars, a faint red and blue glow, a rare shooting star). It starts the moment the link is clicked. */
(()=>{
const stl=document.createElement('style');stl.textContent=`
#dive,#dreamov,html.dv #imp,#imp:has(.ct){background:#05030a!important}
#imp .ct,#dive .ct{text-shadow:0 0 14px #05030a,0 0 4px #05030a}
.bsk{position:absolute;inset:0;overflow:hidden;z-index:0;opacity:0;transition:opacity .5s ease;background:radial-gradient(ellipse 60% 50% at 18% 82%,rgba(120,28,40,.38),transparent 70%),radial-gradient(ellipse 55% 50% at 84% 18%,rgba(30,50,140,.34),transparent 70%),#05030a}
.bsk.on{opacity:1}
.bsk canvas{position:absolute;inset:0;width:100%;height:100%;display:block}`;
document.head.appendChild(stl);
function stars(host,isOn){
 const d=document.createElement('div');d.className='bsk';const cv=document.createElement('canvas');d.appendChild(cv);host.insertBefore(d,host.firstChild);
 const x=cv.getContext('2d');let W=0,H=0,dpr=1,mx=0,my=0,tx=0,ty=0;
 const fit=()=>{dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr};fit();addEventListener('resize',fit);
 addEventListener('mousemove',e=>{tx=e.clientX/W-.5;ty=e.clientY/H-.5},{passive:true});
 const N=520,S=[];for(let i=0;i<N;i++){const z=Math.random();S.push({x:Math.random(),y:Math.random(),z,s:.6+z*1.6,tw:Math.random()*6.28,c:Math.random()<.16?[255,170,180]:Math.random()<.4?[150,190,255]:[236,242,255]})}
 let shoot=null,nextShoot=3,T=0,last=performance.now(),run=false;
 function frame(now){if(!run)return;requestAnimationFrame(frame);const dt=Math.min(.1,(now-last)/1000);last=now;T+=dt;mx+=(tx-mx)*.04;my+=(ty-my)*.04;
  x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
  for(const s of S){const sp=(.004+s.z*.012),px=((s.x+T*sp*.6-mx*s.z*.05)%1+1)%1,py=((s.y+T*sp*.12-my*s.z*.05)%1+1)%1,a=(.35+.65*s.z)*(.6+.4*Math.sin(T*(1+s.z*2)+s.tw));x.fillStyle='rgba('+s.c[0]+','+s.c[1]+','+s.c[2]+','+a.toFixed(2)+')';x.fillRect(px*W-s.s/2,py*H-s.s/2,s.s,s.s);if(s.z>.9){x.fillStyle='rgba('+s.c[0]+','+s.c[1]+','+s.c[2]+','+(a*.5).toFixed(2)+')';x.fillRect(px*W-4,py*H-.4,8,.8);x.fillRect(px*W-.4,py*H-4,.8,8)}}
  if(!shoot&&T>nextShoot){shoot={x:Math.random()*.6*W+.1*W,y:Math.random()*.4*H,l:0};nextShoot=T+6+Math.random()*7}
  if(shoot){shoot.l+=dt*1.4;const k=shoot.l,hx=shoot.x+k*W*.35,hy=shoot.y+k*H*.18;const g=x.createLinearGradient(hx,hy,hx-W*.12,hy-H*.06);g.addColorStop(0,'rgba(255,255,255,'+Math.max(0,.9-k*.9)+')');g.addColorStop(1,'rgba(255,255,255,0)');x.strokeStyle=g;x.lineWidth=1.4;x.beginPath();x.moveTo(hx,hy);x.lineTo(hx-W*.12,hy-H*.06);x.stroke();if(k>1)shoot=null}
  x.globalCompositeOperation='source-over'}
 let was=false;const tick=()=>{if(!document.body.contains(host)){clearInterval(iv);run=false;return}const on=isOn();d.classList.toggle('on',on);if(on&&!was){run=true;last=performance.now();requestAnimationFrame(frame)}if(!on)run=false;was=on};
 const iv=setInterval(tick,100);tick();
}
const B=document.getElementById('boot');
const I=document.getElementById('imp');if(I&&B===null)stars(I,()=>document.documentElement.classList.contains('dv'));
const D=document.getElementById('dive');if(D)stars(D,()=>D.classList.contains('on'));
})();
